export const site = {
  name: "SEE CULTURE",
  credit: "SEE CULTURE by Sarah Kim",
  email: "sarahkim1001@gmail.com",
  socials: [
    { label: "Instagram", href: "https://instagram.com/see_culture" },
    { label: "YouTube", href: "https://youtube.com/@see_culture" },
    { label: "TikTok", href: "https://tiktok.com/@see.culture" },
  ],
};

export const auditSections = [
  { key: "store", label: "STORE", gloss: "what it keeps, and in what material" },
  { key: "transmit", label: "TRANSMIT", gloss: "how memory moves through it, and to whom" },
  { key: "forget", label: "FORGET", gloss: "what it discards, hides or lets decay" },
  { key: "act", label: "ACT", gloss: "what it makes people do or stop doing; where its agency is" },
  { key: "evolve", label: "EVOLVE", gloss: "what habit, body or mind it trains over time" },
] as const;

export function padNumber(value: string | number) {
  return String(value).padStart(2, "0");
}
