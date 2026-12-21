import I18nKey from "./i18nKey";
import type { Lang } from "./locale";
import { t } from "./translation";

/** Stable category identifiers -> localized display names. Slugs never change. */
const CATEGORY_MAP: Record<string, { en: string; zh: string }> = {
	code: { en: "Code", zh: "代码" },
	academic: { en: "Academics", zh: "学术" },
	health: { en: "Health", zh: "健康" },
	anime: { en: "Anime", zh: "动漫" },
	astro: { en: "Astronomy", zh: "天文" },
	uncategorized: { en: "Uncategorized", zh: "未分类" },
	moments: { en: "Moments", zh: "朋友圈" },
	tech: { en: "Tech", zh: "技术" },
	travel: { en: "Travel", zh: "旅行" },
};

/** Resolve a raw frontmatter category string ("代码-Code") to a stable slug. */
export function categorySlug(raw: string): string {
	const parts = raw.split(/[-–—/]/).map((s) => s.trim().toLowerCase()).filter(Boolean);
	for (const part of parts) {
		if (CATEGORY_MAP[part]) return part;
	}
	const direct = raw.trim().toLowerCase();
	return CATEGORY_MAP[direct] ? direct : direct;
}

export function categoryDisplay(raw: string | null, lang: Lang): string {
	if (!raw || raw.trim() === "") return t(lang, I18nKey.uncategorized);
	const slug = categorySlug(raw);
	const entry = CATEGORY_MAP[slug];
	return entry ? entry[lang] : raw.trim();
}

/** Stable tag identifiers -> localized display names (proper names pass through). */
const TAG_MAP: Record<string, { en: string; zh: string }> = {
	ppo: { en: "PPO", zh: "PPO" },
	rl: { en: "RL", zh: "RL" },
	cuda: { en: "CUDA", zh: "CUDA" },
	pytorch: { en: "PyTorch", zh: "PyTorch" },
	astro: { en: "Astro", zh: "Astro" },
	music: { en: "Music", zh: "音乐" },
	音乐: { en: "Music", zh: "音乐" },
	作业: { en: "Homework", zh: "作业" },
	动漫: { en: "Anime", zh: "动漫" },
	后期: { en: "Post-production", zh: "后期" },
	天文: { en: "Astronomy", zh: "天文" },
	技术: { en: "Tech", zh: "技术" },
	来自深渊: { en: "Made in Abyss", zh: "来自深渊" },
	计划: { en: "Plans", zh: "计划" },
	moments: { en: "Moments", zh: "朋友圈" },
	travel: { en: "Travel", zh: "旅行" },
	aurora: { en: "Aurora", zh: "极光" },
	telescope: { en: "Telescope", zh: "望远镜" },
	ai: { en: "AI", zh: "AI" },
};

export function tagDisplay(tag: string, lang: Lang): string {
	const key = tag.trim().toLowerCase();
	const entry = TAG_MAP[key];
	return entry ? entry[lang] : tag.trim();
}

/** Collapse tags that share a display name in the given language (e.g. music + 音乐 -> one chip). */
export function dedupeTagsByDisplay(tags: string[], lang: Lang): string[] {
	const seen = new Set<string>();
	const out: string[] = [];
	for (const tag of tags) {
		const d = tagDisplay(tag, lang).toLowerCase();
		if (seen.has(d)) continue;
		seen.add(d);
		out.push(tag);
	}
	return out;
}

/** Nav link display names (config holds raw names; here they become locale keys). */
const NAV_LABEL_KEY: Record<string, I18nKey> = {
	番剧: I18nKey.navAnime,
	"番剧 Anime": I18nKey.navAnime,
	Anime: I18nKey.navAnime,
	漫画: I18nKey.navManga,
	"漫画 Manga": I18nKey.navManga,
	Manga: I18nKey.navManga,
	小说: I18nKey.navNovel,
	"小说 Novel": I18nKey.navNovel,
	Novel: I18nKey.navNovel,
	Novels: I18nKey.navNovel,
	归档: I18nKey.navFileStorage,
	"归档 Archive": I18nKey.navFileStorage,
	Archive: I18nKey.navFileStorage,
	"File Storage": I18nKey.navFileStorage,
	文件库: I18nKey.navFileStorage,
	文章归档: I18nKey.navBlogArchive,
	"Blog Archive": I18nKey.navBlogArchive,
	About: I18nKey.about,
	关于: I18nKey.about,
};

export function navLabel(name: string, lang: Lang): string {
	const key = NAV_LABEL_KEY[name];
	return key ? t(lang, key) : name;
}