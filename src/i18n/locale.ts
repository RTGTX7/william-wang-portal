/** Per-route locale resolution. The URL is the single source of truth. */
export type Lang = "en" | "zh";

/** Resolve the locale from a pathname: /zh/... or /posts/typecho/zh/... => zh. */
export function langFromPath(pathname: string): Lang {
	const p = pathname.replace(/\/+$/, "") || "/";
	if (p === "/zh" || p.startsWith("/zh/")) return "zh";
	if (/^\/posts\/typecho\/zh\//.test(p + "/")) return "zh";
	return "en";
}

/** Resolve the locale from a content slug (zh posts live under typecho/zh/). */
export function langFromSlug(slug: string): Lang {
	return slug.split("/").includes("zh") ? "zh" : "en";
}