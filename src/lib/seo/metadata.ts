import "server-only";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
	DEFAULT_LOCALE,
	LOCALE_HOME,
	type Locale,
	OPEN_GRAPH_LOCALES,
} from "@/i18n/config";
import { type AppInfo, getAppInfo } from "@/lib/app";
import { SITE, STORE } from "@/lib/config/site";

const languageAlternates = (locale: Locale): Metadata["alternates"] => ({
	canonical: LOCALE_HOME[locale],
	languages: {
		"x-default": LOCALE_HOME[DEFAULT_LOCALE],
		...LOCALE_HOME,
	},
});

// A plain file, named on every page: a page's openGraph replaces its parent's,
// image included, so an inherited image would vanish on /ta/.
const shareImage = (app: AppInfo) => ({
	url: "/og.png",
	width: 1200,
	height: 630,
	type: "image/png",
	alt: `${app.name}: ${app.tagline}`,
});

const baseOpenGraph = (
	locale: keyof typeof OPEN_GRAPH_LOCALES,
	app: AppInfo,
) => ({
	type: "website" as const,
	locale: OPEN_GRAPH_LOCALES[locale],
	siteName: app.name,
	images: [shareImage(app)],
});

async function applyTitleTemplate(app: AppInfo, title: string, locale: Locale) {
	const seo = await getTranslations({ locale, namespace: "seo" });
	return seo("titleTemplate", { site: app.name }).replace("%s", title);
}

// A page's openGraph replaces the layout's whole object instead of merging into it,
// so every page states the shared fields again through here.
async function socialMetadata(
	title: string,
	description: string,
	path: string,
	locale: Locale,
) {
	const app = await getAppInfo(locale);
	return {
		openGraph: {
			...baseOpenGraph(locale, app),
			title,
			description,
			url: path,
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [shareImage(app)],
		},
	} satisfies Metadata;
}

export async function rootMetadata(locale: Locale): Promise<Metadata> {
	const [app, seo] = await Promise.all([
		getAppInfo(locale),
		getTranslations({ locale, namespace: "seo" }),
	]);

	return {
		metadataBase: new URL(SITE.url),
		title: {
			default: seo("title", { site: app.name, tagline: app.tagline }),
			template: seo("titleTemplate", { site: app.name }),
		},
		description: app.description,
		applicationName: app.name,
		category: SITE.category,
		robots: {
			index: true,
			follow: true,
			googleBot: { "max-image-preview": "large", "max-snippet": -1 },
		},
		appleWebApp: { capable: true, title: app.name, statusBarStyle: "default" },
		// A placeholder ID would show some other app's banner in iOS Safari.
		itunes: STORE.fetchRealData
			? { appId: String(STORE.appStoreAppId) }
			: undefined,
		// iOS turns numbers in the copy into phone links of its own.
		formatDetection: { telephone: false, email: false, address: false },
		openGraph: baseOpenGraph(locale, app),
		twitter: { card: "summary_large_image", images: [shareImage(app)] },
	};
}

async function homeMetadata(locale: Locale): Promise<Metadata> {
	const [app, seo] = await Promise.all([
		getAppInfo(locale),
		getTranslations({ locale, namespace: "seo" }),
	]);
	const title = seo("title", { site: app.name, tagline: app.tagline });
	const path = LOCALE_HOME[locale];
	return {
		title: { absolute: title },
		description: app.description,
		alternates: languageAlternates(locale),
		...(await socialMetadata(title, app.description, path, locale)),
	};
}

// The root layout has no language, so each page brings the shared fields as well.
export async function pageMetadata(locale: Locale): Promise<Metadata> {
	return { ...(await rootMetadata(locale)), ...(await homeMetadata(locale)) };
}

export async function notFoundMetadata(): Promise<Metadata> {
	const locale = DEFAULT_LOCALE;
	const root = await rootMetadata(locale);
	const [app, seo] = await Promise.all([
		getAppInfo(locale),
		getTranslations({ locale, namespace: "seo" }),
	]);
	return {
		...root,
		title: {
			absolute: await applyTitleTemplate(app, seo("notFound.title"), locale),
		},
		description: seo("notFound.description"),
	};
}
