export function formatDateToYYYYMMDD(date: Date): string {
	return date.toISOString().substring(0, 10);
}

/** Locale-aware date: en => "June 9, 2026", zh => "2026年6月9日". */
export function formatDate(date: Date, lang: "en" | "zh" = "en"): string {
	if (lang === "zh") {
		return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
	}
	return date.toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});
}
