export const LOCALES = ["en", "ta"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const isLocale = (value: unknown): value is Locale =>
	LOCALES.includes(value as Locale);

export const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
	en: "en_US",
	ta: "ta_IN",
};

// English stays at the root, where the site has always been.
export const LOCALE_HOME: Record<Locale, string> = { en: "/", ta: "/ta/" };

// Saved when someone picks a language, so a Tamil phone that chose English stays on English.
export const LANGUAGE_KEY = "lang";

// Given to every NextIntlClientProvider: left out, the provider reads them from the
// request, which a static build doesn't have.
export const STATIC_PROVIDER = { formats: {}, timeZone: "UTC" } as const;
