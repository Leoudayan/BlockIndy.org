// Hash links start with "/" so they also work from the legal pages.
export const NAV_LINKS = [
	{ id: "features", href: "/#features" },
	{ id: "learn", href: "/#learn" },
	{ id: "screenshots", href: "/#screenshots" },
	{ id: "pricing", href: "/#pricing" },
	{ id: "reviews", href: "/#reviews" },
	{ id: "faq", href: "/#faq" },
] as const;

// The top bar keeps to four; the footer lists them all.
export const HEADER_NAV_IDS = ["features", "learn", "pricing", "faq"] as const;

export const LEGAL_PATHS = {
	privacy: "/privacy.html",
	terms: "/terms.html",
	support: "/support.html",
} as const;

export type LegalSlug = keyof typeof LEGAL_PATHS;

export const LEGAL_LINKS = (Object.keys(LEGAL_PATHS) as LegalSlug[]).map(
	(id) => ({ id, href: LEGAL_PATHS[id] }),
);
