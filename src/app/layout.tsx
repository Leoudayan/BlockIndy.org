import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Viewport } from "next";
import { Noto_Sans_Tamil } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { DEFAULT_LOCALE, STATIC_PROVIDER } from "@/i18n/config";
import { MESSAGES } from "@/i18n/messages";
import { COLORS } from "@/lib/brand/colors";
import { THEME_SCRIPT } from "@/utils/theme";
import "./globals.css";

// Geist has no Tamil letters; the browser takes them from this font and fetches it
// only for pages that show Tamil.
const notoTamil = Noto_Sans_Tamil({
	subsets: ["tamil"],
	weight: ["400", "500", "600"],
	variable: "--font-tamil",
	preload: false,
});

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
	colorScheme: "light dark",
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: COLORS.bg },
		{ media: "(prefers-color-scheme: dark)", color: COLORS.bgDark },
	],
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const en = MESSAGES[DEFAULT_LOCALE];
	// The Tamil page's <html lang> is set after the build (scripts/postbuild.mjs).
	return (
		<html
			lang={DEFAULT_LOCALE}
			className={`${GeistSans.variable} ${GeistMono.variable} ${notoTamil.variable}`}
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
			</head>
			<body>
				{/* English for the error pages; each page wraps itself in its own language. */}
				<NextIntlClientProvider
					{...STATIC_PROVIDER}
					now={new Date()}
					locale={DEFAULT_LOCALE}
					messages={{ layout: en.layout }}
				>
					{children}
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
