import "server-only";
import { getTranslations } from "next-intl/server";
import { cache } from "react";
import type { Locale } from "@/i18n/config";
import { SITE } from "@/lib/config/site";
import { fetchStoreInfo } from "./store";

export interface AppInfo {
	name: string;
	tagline: string;
	description: string;
	logo: string;
	storeLinks: { apple: string; google: string };
	rating: { score: number; count: number };
	ageRating: string;
	version?: string;
	minimumOS?: string;
	releaseDate?: string;
	screenshots: string[];
}

// Store data, when enabled, overrides the site config and the messages.
// Every caller names the language: the static build has no request to read it from.
export const getAppInfo = cache(async (locale: Locale): Promise<AppInfo> => {
	const [site, store] = await Promise.all([
		getTranslations({ locale, namespace: "site" }),
		fetchStoreInfo(),
	]);

	return {
		name: store.name ?? site("name"),
		tagline: site("tagline"),
		description: store.description ?? site("description"),
		logo: store.logo ?? SITE.logo,
		storeLinks: store.storeLinks ?? SITE.storeLinks,
		rating: store.rating ?? SITE.rating,
		ageRating: store.ageRating ?? SITE.ageRating,
		version: store.version ?? SITE.version,
		minimumOS: store.minimumOS ?? SITE.minimumOS,
		releaseDate: store.releaseDate ?? SITE.releaseDate,
		screenshots: SITE.screenshots,
	};
});
