export type MemoryHome = {
  era: string;
  name: string;
  tile: string;
  icon: "fire" | "cave" | "book" | "photo" | "phone" | "ai";
  beats: [string, string, string, string];
};

export const memoryHomes: MemoryHome[] = [
  {
    era: "Long ago",
    name: "Your head",
    tile: "#C9C7C2",
    icon: "fire",
    beats: [
      "A birthday, told around the fire.",
      "It keeps the story, while someone tells it.",
      "It loses whatever no one retells.",
      "Over time, memory lives in your voice.",
    ],
  },
  {
    era: "40,000 years ago",
    name: "A cave wall",
    tile: "#C9C7C2",
    icon: "cave",
    beats: [
      "The day, painted on stone.",
      "It keeps a picture that outlives its painter.",
      "It loses what the picture meant.",
      "Over time, memory leaves the body.",
    ],
  },
  {
    era: "5,000 years ago",
    name: "A book",
    tile: "#DCE3E0",
    icon: "book",
    beats: [
      "The day, written down.",
      "It keeps the exact words.",
      "It loses the voice and the moment.",
      "Over time, you stop needing to remember.",
    ],
  },
  {
    era: "190 years ago",
    name: "A photograph",
    tile: "#DCE3E0",
    icon: "photo",
    beats: [
      "One moment, frozen.",
      "It keeps a single instant of light.",
      "It loses everything outside the frame.",
      "Over time, you remember the photo, not the day.",
    ],
  },
  {
    era: "Today",
    name: "A phone",
    tile: "#C9C7C2",
    icon: "phone",
    beats: [
      "Hundreds of photos from one afternoon.",
      "It keeps everything, automatically.",
      "It loses what you never scroll back to.",
      "Over time, an app picks which days come back.",
    ],
  },
  {
    era: "Now",
    name: "An AI",
    tile: "#DCE3E0",
    icon: "ai",
    beats: [
      "A machine that remembers you.",
      "It keeps what you say, do and search.",
      "It loses maybe nothing. Can it forget?",
      "Over time, you may trust it more than yourself.",
    ],
  },
];
