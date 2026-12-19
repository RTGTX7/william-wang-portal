#!/usr/bin/env node
/* william-wang-blog MCP — manage the Fuwari blog (posts + site config) over stdio. */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTS = path.join(ROOT, "src", "content", "posts");
const CONFIG = path.join(ROOT, "src", "config.ts");

/* ---------- helpers ---------- */

const text = (t) => ({ content: [{ type: "text", text: t }] });
const slugify = (s) =>
	s.toLowerCase().trim().replace(/[^a-z0-9一-鿿]+/g, "-").replace(/^-+|-+$/g, "");

function postFiles() {
	const out = [];
	const walk = (dir, rel) => {
		for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
			const full = path.join(dir, e.name);
			const r = rel ? rel + "/" + e.name : e.name;
			if (e.isDirectory()) walk(full, r);
			else if (e.name.endsWith(".md")) {
				const slug = e.name === "index.md" ? rel : r.replace(/\.md$/, "");
				out.push({ slug, file: full });
			}
		}
	};
	walk(POSTS, "");
	return out;
}

function parseFront(raw) {
	const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
	if (!m) return { meta: {}, body: raw };
	const meta = {};
	for (const line of m[1].split(/\r?\n/)) {
		const kv = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
		if (!kv) continue;
		const [, k, v0] = kv;
		const v = v0.trim();
		if (v.startsWith("[") && v.endsWith("]"))
			meta[k] = v.slice(1, -1).split(",").map((x) => x.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
		else if (v === "true") meta[k] = true;
		else if (v === "false") meta[k] = false;
		else meta[k] = v.replace(/^["']|["']$/g, "");
	}
	return { meta, body: m[2] };
}

function serializeFront(meta, body) {
	const lines = ["---"];
	for (const k of ["title", "published", "description", "tags", "draft", "image"]) {
		if (meta[k] === undefined || meta[k] === "") continue;
		lines.push(k === "tags" && Array.isArray(meta[k]) ? `tags: [${meta[k].join(", ")}]` : `${k}: ${meta[k]}`);
	}
	lines.push("---", "", body.trimStart());
	return lines.join("\n");
}

function readConfig() {
	const src = fs.readFileSync(CONFIG, "utf8");
	const grab = (re) => (src.match(re) || [, ""])[1];
	const navBlock = src.split("export const navBarConfig")[1]?.split("export const profileConfig")[0] ?? "";
	const navLinks = [...navBlock.matchAll(/name:\s*"([^"]+)"[\s\S]*?url:\s*"([^"]+)"(?:[\s\S]*?external:\s*true)?/g)].map((m) => ({
		name: m[1],
		url: m[2],
	}));
	return {
		title: grab(/export const siteConfig[\s\S]*?title:\s*"([^"]+)"/),
		subtitle: grab(/export const siteConfig[\s\S]*?subtitle:\s*"([^"]+)"/),
		lang: grab(/export const siteConfig[\s\S]*?lang:\s*"([^"]+)"/),
		hue: grab(/export const siteConfig[\s\S]*?hue:\s*(\d+)/),
		profileName: grab(/export const profileConfig[\s\S]*?name:\s*"([^"]+)"/),
		bio: grab(/export const profileConfig[\s\S]*?bio:\s*"([^"]+)"/),
		avatar: grab(/export const profileConfig[\s\S]*?avatar:\s*"([^"]+)"/),
		navLinks,
	};
}

function patchConfig(pairs) {
	let src = fs.readFileSync(CONFIG, "utf8");
	for (const [re, val] of pairs) src = src.replace(re, val);
	fs.writeFileSync(CONFIG, src);
}

/* ---------- server ---------- */

const server = new McpServer({ name: "william-wang-blog", version: "1.0.0" });

server.tool(
	"posts_list",
	"List all blog posts (slug, title, date, tags, draft).",
	{},
	async () => {
		const rows = postFiles().map(({ slug, file }) => {
			const { meta } = parseFront(fs.readFileSync(file, "utf8"));
			return { slug, title: meta.title ?? slug, date: meta.published ?? "", tags: meta.tags ?? [], draft: meta.draft ?? false };
		});
		rows.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
		return text(JSON.stringify(rows, null, 2));
	},
);

server.tool(
	"posts_get",
	"Read one post: frontmatter + markdown body.",
	{ slug: z.string() },
	async ({ slug }) => {
		const hit = postFiles().find((p) => p.slug === slug);
		if (!hit) return text(`not found: ${slug}`);
		const { meta, body } = parseFront(fs.readFileSync(hit.file, "utf8"));
		return text(JSON.stringify({ slug, file: path.relative(ROOT, hit.file), meta, body }, null, 2));
	},
);

server.tool(
	"posts_save",
	"Create or update a post. Omit slug to derive from title. Writes src/content/posts/<slug>.md (or <slug>/index.md when a directory already exists).",
	{
		slug: z.string().optional(),
		title: z.string(),
		content: z.string(),
		date: z.string().optional(),
		description: z.string().optional(),
		tags: z.array(z.string()).optional(),
		draft: z.boolean().optional(),
	},
	async ({ slug, title, content, date, description, tags, draft }) => {
		const s = slug || slugify(title);
		const file = fs.existsSync(path.join(POSTS, s)) && fs.statSync(path.join(POSTS, s)).isDirectory()
			? path.join(POSTS, s, "index.md")
			: path.join(POSTS, s + ".md");
		const prev = fs.existsSync(file) ? parseFront(fs.readFileSync(file, "utf8")).meta : {};
		const meta = {
			title,
			published: date ?? prev.published ?? new Date().toISOString().slice(0, 10),
			description: description ?? prev.description ?? "",
			tags: tags ?? prev.tags ?? [],
			draft: draft ?? prev.draft ?? false,
		};
		fs.writeFileSync(file, serializeFront(meta, content));
		return text(`saved ${path.relative(ROOT, file)}`);
	},
);

server.tool(
	"posts_delete",
	"Delete a post by slug (file or directory).",
	{ slug: z.string() },
	async ({ slug }) => {
		const hit = postFiles().find((p) => p.slug === slug);
		if (!hit) return text(`not found: ${slug}`);
		const target = path.join(POSTS, slug);
		fs.rmSync(fs.existsSync(target) && fs.statSync(target).isDirectory() ? target : hit.file, { recursive: true });
		return text(`deleted ${slug}`);
	},
);

server.tool(
	"site_get",
	"Read site + profile + navbar config (title, subtitle, lang, hue, name, bio, avatar, nav links).",
	{},
	async () => text(JSON.stringify(readConfig(), null, 2)),
);

server.tool(
	"site_set",
	"Update site/profile config fields in src/config.ts. Any subset of: title, subtitle, lang, hue, name, bio, avatar.",
	{
		title: z.string().optional(),
		subtitle: z.string().optional(),
		lang: z.string().optional(),
		hue: z.number().int().min(0).max(360).optional(),
		name: z.string().optional(),
		bio: z.string().optional(),
		avatar: z.string().optional(),
	},
	async (a) => {
		const pairs = [];
		if (a.title !== undefined) pairs.push([/(export const siteConfig[\s\S]*?title:\s*)"[^"]*"/, `$1"${a.title}"`]);
		if (a.subtitle !== undefined) pairs.push([/(export const siteConfig[\s\S]*?subtitle:\s*)"[^"]*"/, `$1"${a.subtitle}"`]);
		if (a.lang !== undefined) pairs.push([/(export const siteConfig[\s\S]*?lang:\s*)"[^"]*"/, `$1"${a.lang}"`]);
		if (a.hue !== undefined) pairs.push([/(export const siteConfig[\s\S]*?hue:\s*)\d+/, `$1${a.hue}`]);
		if (a.name !== undefined) pairs.push([/(export const profileConfig[\s\S]*?name:\s*)"[^"]*"/, `$1"${a.name}"`]);
		if (a.bio !== undefined) pairs.push([/(export const profileConfig[\s\S]*?bio:\s*)"[^"]*"/, `$1"${a.bio}"`]);
		if (a.avatar !== undefined) pairs.push([/(export const profileConfig[\s\S]*?avatar:\s*)"[^"]*"/, `$1"${a.avatar}"`]);
		patchConfig(pairs);
		return text(`site_set ok: ${pairs.map(([r]) => r).length} field(s)`);
	},
);

server.tool(
	"site_nav_set",
	"Replace navbar links. Pass JSON array: [{name,url,external?}].",
	{ links: z.string() },
	async ({ links }) => {
		const arr = JSON.parse(links);
		const body = arr
			.map((l) => `\t\t{\n\t\t\tname: ${JSON.stringify(l.name)},\n\t\t\turl: ${JSON.stringify(l.url)}${l.external ? ",\n\t\t\texternal: true" : ""},\n\t\t},`)
			.join("\n");
		const src = fs.readFileSync(CONFIG, "utf8");
		const [head, tail] = src.split("export const navBarConfig");
		const newNav =
			`export const navBarConfig: NavBarConfig = {\n\tlinks: [\n${body}\n\t],\n};\n\n` + tail.split("export const profileConfig")[1]
				? undefined
				: undefined;
		// rebuild: head + new nav + profile onward
		const navEnd = src.indexOf("export const profileConfig");
		const out = src.slice(0, src.indexOf("export const navBarConfig")) +
			`export const navBarConfig: NavBarConfig = {\n\tlinks: [\n${body}\n\t],\n};\n\n` +
			src.slice(navEnd);
		fs.writeFileSync(CONFIG, out);
		return text(`nav links set: ${arr.length}`);
	},
);

server.tool(
	"site_build",
	"Run `pnpm run build` in the repo root; returns the tail of the output.",
	{},
	async () => {
		const r = spawnSync("pnpm", ["run", "build"], { cwd: ROOT, shell: true, encoding: "utf8", timeout: 300000 });
		const out = ((r.stdout || "") + (r.stderr || "")).trim().split(/\r?\n/);
		return text(`exit ${r.status}\n` + out.slice(-8).join("\n"));
	},
);

await server.connect(new StdioServerTransport());