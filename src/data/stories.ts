export type StoryPageId = "p1" | "p2" | "p3";

export type StoryPageData = {
  id: StoryPageId;
  imageSrc: string;
};

export const SAMPLE_STORY_PAGES: StoryPageData[] = [
  { id: "p1", imageSrc: "/images/story-scene-1.jpg" },
  { id: "p2", imageSrc: "/images/story-scene-2.jpg" },
  { id: "p3", imageSrc: "/images/story-scene-3.jpg" },
];
