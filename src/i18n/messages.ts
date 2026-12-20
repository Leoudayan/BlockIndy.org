import common from "../../messages/en/common.json";
import faq from "../../messages/en/faq.json";
import features from "../../messages/en/features.json";
import hero from "../../messages/en/hero.json";
import layout from "../../messages/en/layout.json";
import learn from "../../messages/en/learn.json";
import legal from "../../messages/en/legal.json";
import pricing from "../../messages/en/pricing.json";
import reviews from "../../messages/en/reviews.json";
import screenshots from "../../messages/en/screenshots.json";
import seo from "../../messages/en/seo.json";
import site from "../../messages/en/site.json";
import ticker from "../../messages/en/ticker.json";
import commonTa from "../../messages/ta/common.json";
import faqTa from "../../messages/ta/faq.json";
import featuresTa from "../../messages/ta/features.json";
import heroTa from "../../messages/ta/hero.json";
import layoutTa from "../../messages/ta/layout.json";
import learnTa from "../../messages/ta/learn.json";
import legalTa from "../../messages/ta/legal.json";
import pricingTa from "../../messages/ta/pricing.json";
import reviewsTa from "../../messages/ta/reviews.json";
import screenshotsTa from "../../messages/ta/screenshots.json";
import seoTa from "../../messages/ta/seo.json";
import siteTa from "../../messages/ta/site.json";
import tickerTa from "../../messages/ta/ticker.json";
import type { Locale } from "./config";

// One folder per language, one file per namespace.
export const messages = {
	common,
	faq,
	features,
	hero,
	layout,
	learn,
	legal,
	pricing,
	reviews,
	screenshots,
	seo,
	site,
	ticker,
};

export type Messages = typeof messages;

const messagesTa: Messages = {
	common: commonTa,
	faq: faqTa,
	features: featuresTa,
	hero: heroTa,
	layout: layoutTa,
	learn: learnTa,
	legal: legalTa,
	pricing: pricingTa,
	reviews: reviewsTa,
	screenshots: screenshotsTa,
	seo: seoTa,
	site: siteTa,
	ticker: tickerTa,
};

export const MESSAGES: Record<Locale, Messages> = {
	en: messages,
	ta: messagesTa,
};
