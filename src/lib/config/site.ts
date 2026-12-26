// A static build has no request to read the origin from: it comes from SITE_URL,
// or from the variables Vercel and Netlify set on their builds.
function resolveSiteUrl() {
	const env = process.env;
	const url =
		env.SITE_URL ||
		(env.VERCEL_PROJECT_PRODUCTION_URL &&
			`https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
		(env.NETLIFY && env.URL) ||
		"https://blockindy.org";
	return url.replace(/\/+$/, "");
}

export interface SocialLink {
	url: string;
	icon: string;
	label: string;
}

// Facts about the app. Everything people read lives in `messages/<locale>/`.
export const SITE = {
	url: resolveSiteUrl(),
	supportEmail: "blockindy@gmail.com",
	logo: "/logo.png",
	// The same picture, light enough for the header and the footer.
	logoSmall: "/icon-192.png",
	// schema.org applicationCategory, and the manifest's own list of categories.
	category: "FinanceApplication",
	manifestCategories: ["finance", "education"],
	operatingSystem: "iOS, Android",
	// An empty Google link hides its button.
	storeLinks: {
		// Empty until 2.0 is live on the App Store; until then its button says "Coming soon".
		apple: "",
		google:
			"https://play.google.com/store/apps/details?id=cryptotamil.blockindy",
	},
	// The app is free to download; paid plans are in-app, so the structured data says price 0.
	currency: "INR",
	// A count of 0 hides the rating everywhere, structured data included.
	rating: { score: 0, count: 0 },
	ageRating: "18+",
	version: "2.0.0",
	minimumOS: "15.0",
	minimumAndroid: "7.0",
	releaseDate: "2026-12-19",
	// An empty list hides the "Follow us" column.
	social: [
		{
			url: "https://www.youtube.com/@CryptoTamil",
			icon: "RiYoutubeFill",
			label: "YouTube",
		},
		{
			url: "https://t.me/CryptoTamil",
			icon: "RiTelegram2Fill",
			label: "Telegram",
		},
		{
			url: "https://www.instagram.com/BlockIndy",
			icon: "RiInstagramFill",
			label: "Instagram",
		},
		{
			url: "https://www.facebook.com/BlockIndy",
			icon: "RiFacebookFill",
			label: "Facebook",
		},
		{
			url: "https://www.twitter.com/Block_Indy",
			icon: "RiTwitterXFill",
			label: "X (Twitter)",
		},
	] satisfies SocialLink[],
	// The first one is the hero, the rest fill the gallery. 9:19.5 portrait.
	screenshots: [
		"/assets/screenshots/home.webp",
		"/assets/screenshots/compare.webp",
		"/assets/screenshots/prices.webp",
		"/assets/screenshots/portfolio.webp",
		"/assets/screenshots/guide.webp",
		"/assets/screenshots/exchanges.webp",
		"/assets/screenshots/wallets.webp",
		"/assets/screenshots/taxreport.webp",
	],
};

export const STORE = {
	/** Replaces the site config with live App Store data at build time. */
	fetchRealData: false,
	/** Numeric App Store ID, without the "id" prefix. */
	appStoreAppId: 0,
} as const;
