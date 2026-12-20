import I18nKey from "./i18nKey";
import type { Lang } from "./locale";
import { t } from "./translation";

/** Stable category identifiers -> localized display names. Slugs never change. */
const CATEGORY_MAP: Record<string, { en: string; zh: string }> = {
	code: { en: "Code", zh: "代码" },
	health: { en: "Health", zh: "健康" },
	anime: { en: "Anime", zh: "动漫" },
	astro: { en: "Astronomy", zh: "天文" },
	uncategorized: { en: "Uncategorized", zh: "未分类" },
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
};

export function tagDisplay(tag: string, lang: Lang): string {
	const key = tag.trim().toLowerCase();
	const entry = TAG_MAP[key];
	return entry ? entry[lang] : tag.trim();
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
	About: I18nKey.about,
	关于: I18nKey.about,
};

export function navLabel(name: string, lang: Lang): string {
	const key = NAV_LABEL_KEY[name];
	return key ? t(lang, key) : name;
}