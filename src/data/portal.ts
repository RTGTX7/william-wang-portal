export const PROFILE = {
  name: "William Wang",
  roles: "Researcher · Engineer · AI Enthusiast",
  intro:
    "Exploring the intersection of Artificial Intelligence, Machine Learning, and Intelligent Systems.",
  github: "https://github.com/RTGTX7",
};

export const PROJECTS = [
  { name: "william-wang-site", desc: "Three-column personal dashboard (Next.js)", state: "v1.2 shipped", url: "https://github.com/RTGTX7/william-wang-site" },
  { name: "william-wang-portal", desc: "Fuwari-based Astro personal portal", state: "in development", url: "" },
  { name: "pm-dashboard", desc: "Multi-asset market terminal v3.0.2", state: "live", url: "http://localhost:8765" },
  { name: "H3 film pipeline", desc: "THE LAST HUMAN — AI film shots", state: "in production", url: "" },
];

export const RESEARCH = [
  { label: "Extra sim experiments", when: "Oct 2026", done: true },
  { label: "Thesis restructure", when: "Oct 2026", done: true },
  { label: "ITSC 2027 submission", when: "Dec 2026", done: false },
  { label: "Supervisor revision", when: "Jan 2027", done: false },
  { label: "Defence", when: "Feb–Mar 2027", done: false },
];

export const SYSTEM = [
  { name: "NAS · Synology", url: "http://192.168.2.24:5000", state: "online" },
  { name: "Radiance LLM", url: "https://llm.bbmi.me/radiance/v1", state: "online" },
  { name: "Cloudflare Tunnel", url: "", state: "online" },
  { name: "leak-check API", url: "https://api.garinasset.com/leak-check", state: "online" },
];

export function hueOf(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
  return h;
}
