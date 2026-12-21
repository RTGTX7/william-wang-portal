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
	const segs = p.split("/").filter(Boolean);
	if (segs[0] === "posts" && segs.length >= 3) {
		const cat = segs[1];
		const rest = segs.slice(2);
		if (rest[0] === "zh") {
			return target === "en"
				? `/posts/${cat}/${rest.slice(1).join("/")}/${qs}`
				: p + qs;
		}
		return target === "zh"
			? `/posts/${cat}/zh/${rest.join("/")}/${qs}`
			: p + qs;
	}
	const isZh = p === "/zh" || p.startsWith("/zh/");
	if (target === "zh") {
		const base = isZh ? p : "/zh" + p;
		return (base === "/zh" ? "/zh/" : base.endsWith("/") ? base : base + "/") + qs;
	}
	const base = isZh ? (p === "/zh" ? "/" : p.slice(3)) : p;
	return (base === "/" ? "/" : base.endsWith("/") ? base : base + "/") + qs;
}