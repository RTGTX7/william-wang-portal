export type LinkItem = {
  id: string;
  name: string;
  desc: string;
  url: string;
  cat: string;
  tags?: string[];
  fav?: boolean;
};

export const CATEGORIES = [
  "My Websites",
  "AI & LLM",
  "Development",
  "Research",
  "Infrastructure",
  "Productivity",
] as const;

export const DEFAULT_LINKS: LinkItem[] = [
  { id: "anime", name: "anime.bbmi.me", desc: "Personal portal & blog", url: "https://anime.bbmi.me", cat: "My Websites", tags: ["portal"], fav: true },
  { id: "bangumi", name: "bangumi.bbmi.me", desc: "Anime tracking board", url: "https://bangumi.bbmi.me", cat: "My Websites", tags: ["alist"], fav: true },
  { id: "llm", name: "llm.bbmi.me", desc: "Radiance LLM public endpoint", url: "https://llm.bbmi.me/radiance/v1", cat: "AI & LLM", tags: ["api"], fav: true },
  { id: "mulandance", name: "mulandance.ca", desc: "Dance studio site", url: "https://mulandance.ca", cat: "My Websites", tags: [] },
  { id: "github", name: "github.com/RTGTX7", desc: "Code repositories", url: "https://github.com/RTGTX7", cat: "Development", tags: ["code"], fav: true },
  { id: "nas", name: "NAS · 192.168.2.24", desc: "Synology — files, alist, tunnel", url: "http://192.168.2.24:5000", cat: "Infrastructure", tags: ["homelab"], fav: true },
  { id: "pmdash", name: "pm-dashboard", desc: "Multi-asset market terminal", url: "http://localhost:8765", cat: "Productivity", tags: ["local"] },
  { id: "leak", name: "leak-check", desc: "厘查 API service", url: "https://api.garinasset.com/leak-check", cat: "Development", tags: ["api"] },
  { id: "itsc", name: "ITSC 2027", desc: "Paper submission target", url: "https://2027.itsc.ieee-itss.org", cat: "Research", tags: ["paper"] },
];
