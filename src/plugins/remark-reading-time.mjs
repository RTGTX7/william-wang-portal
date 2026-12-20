// biome-ignore lint/suspicious/noShadowRestrictedNames: <toString from mdast-util-to-string>
import { toString } from "mdast-util-to-string";
import getReadingTime from "reading-time";

export function remarkReadingTime() {
	return (tree, { data }) => {
		const textOnPage = toString(tree);
		const readingTime = getReadingTime(textOnPage);
		// CJK-aware count: Chinese characters count as one "word" each,
		// Latin words as one each; zh-heavy text uses a CJK reading speed.
		const cjk = (textOnPage.match(/[㐀-䶿一-鿿]/g) || []).length;
		const latin = (textOnPage.match(/[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*/g) || []).length;
		const words = cjk + latin;
		const zhHeavy = cjk > 0 && cjk >= latin * 0.5;
		data.astro.frontmatter.minutes = zhHeavy
			? Math.max(1, Math.ceil(words / 400))
			: Math.max(1, Math.round(readingTime.minutes));
		data.astro.frontmatter.words = words;
	};
}
