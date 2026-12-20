import type { MetadataRoute } from "next";
import { LOCALE_HOME } from "@/i18n/config";
import { LEGAL_LINKS } from "@/lib/config/nav";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();
	return [
		...Object.values(LOCALE_HOME).map((path) => ({
			url: absoluteUrl(path),
			lastModified: now,
			changeFrequency: "monthly" as const,
			priority: 1,
			alternates: {
				languages: Object.fromEntries(
					Object.entries(LOCALE_HOME).map(([l, p]) => [l, absoluteUrl(p)]),
				),
			},
		})),
		...LEGAL_LINKS.map(({ href }) => ({
			url: absoluteUrl(href),
			lastModified: now,
			changeFrequency: "yearly" as const,
			priority: 0.3,
		})),
	];
}
