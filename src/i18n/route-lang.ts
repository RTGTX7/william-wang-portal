import type { Lang } from "./locale";

/**
 * Route-to-translation mapping: given the current path (+query), return the
 * localized counterpart path. Preserves page context, pagination and search
 * queries; posts swap the zh/ segment, everything else toggles the /zh prefix.
 */
export function langHref(pathWithQuery: string, target: Lang): string {
	const [rawPath, query] = pathWithQuery.split("?");
	const qs = query ? "?" + query : "";
	const p = (rawPath.replace(/\/+$/, "") || "/") ;
	const post = p.match(/^\/posts\/typecho\/(zh\/)?(.+)$/);
	if (post) {
		return target === "zh"
			? `/posts/typecho/zh/${post[2]}/${qs}`
			: `/posts/typecho/${post[2]}/${qs}`;
	}
	const isZh = p === "/zh" || p.startsWith("/zh/");
	if (target === "zh") {
		const base = isZh ? p : "/zh" + p;
		return (base === "/zh" ? "/zh/" : base.endsWith("/") ? base : base + "/") + qs;
	}
	const base = isZh ? (p === "/zh" ? "/" : p.slice(3)) : p;
	return (base === "/" ? "/" : base.endsWith("/") ? base : base + "/") + qs;
}