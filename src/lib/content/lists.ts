import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { fillPlaceholders } from "./placeholders";

export interface Feature {
	title: string;
	description: string;
	icon: string;
}

export interface Tier {
	name: string;
	price: string;
	period?: string;
	description: string;
	features: string[];
	cta: string;
	ctaHref: string;
	highlighted?: boolean;
	badge?: string;
}

export interface Review {
	author: string;
	rating?: number;
	text: string;
}

export interface FaqEntry {
	question: string;
	answer: string;
}

// Lists are read raw: a message with several fields is data, not a sentence to format.
async function getMessageList<T>(
	namespace: "features" | "pricing" | "reviews" | "faq",
	locale: Locale,
) {
	const items = (await getTranslations({ locale, namespace })).raw("items");
	if (!Array.isArray(items)) {
		throw new TypeError(`messages "${namespace}.items" must be an array`);
	}
	return fillPlaceholders(items as T[], locale);
}

export const getFeatures = (locale: Locale) =>
	getMessageList<Feature>("features", locale);
export const getPricingTiers = (locale: Locale) =>
	getMessageList<Tier>("pricing", locale);
export const getReviews = (locale: Locale) =>
	getMessageList<Review>("reviews", locale);
export const getFaqEntries = (locale: Locale) =>
	getMessageList<FaqEntry>("faq", locale);
