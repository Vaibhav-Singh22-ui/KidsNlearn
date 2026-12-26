"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

type ChimeKind = "success" | "gentle";

type UseReadAloudReturn = {
  isSupported: boolean;
  hasMatchingVoice: boolean;
  isMuted: boolean;
  isSpeaking: boolean;
  toggleMute: () => void;
  speak: (text: string) => boolean;
  playChime: (kind: ChimeKind) => void;
  stop: () => void;
};

const emptySubscribe = () => () => {};

function getSpeechSupportedSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

function getSpeechSupportedServerSnapshot(): boolean {
  return false;
}

function cancelSpeechSilently(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech synthesis cancellation quirks.
  }
}

function pickVoice(
  voices: SpeechSynthesisVoice[],
  locale: string
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  const preferred =
    locale === "hi"
      ? ["hi-in", "hi"]
      : ["en-in", "en-gb", "en-us", "en"];

  for (const tag of preferred) {
    const exact = voices.find((v) => v.lang.toLowerCase() === tag);
    if (exact) return exact;
    const prefix = voices.find(
      (v) =>
        v.lang.toLowerCase().startsWith(`${tag}-`) ||
        v.lang.toLowerCase() === tag
    );
    if (prefix) return prefix;
  }
  return null;
}

/**
 * Lightweight browser speech-synthesis + gentle Web Audio chime hook.
 * Never requests microphone access, avoids overlapping speech, and stops
 * cleanly on unmount, visibility loss, or language changes.
 */
export function useReadAloud(locale: string): UseReadAloudReturn {
  const isSupported = useSyncExternalStore(
    emptySubscribe,
    getSpeechSupportedSnapshot,
    getSpeechSupportedServerSnapshot
  );

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const stop = useCallback(() => {
    cancelSpeechSilently();
    setIsSpeaking(false);
  }, []);

  // Subscribe to browser voice list and visibility loss (only updates state in callbacks).
  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      try {
        setVoices(window.speechSynthesis.getVoices());
      } catch {
        setVoices([]);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelSpeechSilently();
        setIsSpeaking(false);
      }
    };

    const initId = window.setTimeout(loadVoices, 0);
    window.speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearTimeout(initId);
      window.speechSynthesis.removeEventListener?.("voiceschanged", loadVoices);
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelSpeechSilently();
    };
  }, [isSupported]);

  // Cancel any active speech cleanly when locale changes or unmounts.
  useEffect(() => {
    return () => {
      cancelSpeechSilently();
    };
  }, [locale]);

  // Cleanup Web Audio context on unmount.
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  const hasMatchingVoice = pickVoice(voices, locale) !== null;

  const speak = useCallback(
    (text: string): boolean => {
      if (
        !isSupported ||
        isMuted ||
        !text.trim() ||
        typeof window === "undefined"
      ) {
        return false;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = locale === "hi" ? "hi-IN" : "en-IN";
        const matched = pickVoice(voices, locale);
        if (matched) {
          utterance.voice = matched;
        }
        utterance.rate = 0.88;
        utterance.pitch = 1.06;
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        return true;
      } catch {
        setIsSpeaking(false);
        return false;
      }
    },
    [isMuted, isSupported, locale, voices]
  );

  const playChime = useCallback(
    (kind: ChimeKind) => {
      if (isMuted || typeof window === "undefined") return;
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return;

      try {
        const ctx = audioCtxRef.current ?? new AudioCtor();
        audioCtxRef.current = ctx;
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }

        const now = ctx.currentTime;
        const notes =
          kind === "success"
            ? [
                { freq: 523.25, start: 0, dur: 0.14 }, // C5
                { freq: 659.25, start: 0.11, dur: 0.18 }, // E5
                { freq: 783.99, start: 0.22, dur: 0.26 }, // G5
              ]
            : [{ freq: 392.0, start: 0, dur: 0.16 }]; // Soft G4

        for (const note of notes) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(note.freq, now + note.start);
          gain.gain.setValueAtTime(0.0001, now + note.start);
          gain.gain.exponentialRampToValueAtTime(0.11, now + note.start + 0.02);
          gain.gain.exponentialRampToValueAtTime(
            0.0001,
            now + note.start + note.dur
          );
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + note.start);
          osc.stop(now + note.start + note.dur + 0.02);
        }
      } catch {
        // Ignore audio playback errors on restricted devices.
      }
    },
    [isMuted]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) stop();
      return next;
    });
  }, [stop]);

  return {
    isSupported,
    hasMatchingVoice,
    isMuted,
    isSpeaking,
    toggleMute,
    speak,
    playChime,
    stop,
  };
}
