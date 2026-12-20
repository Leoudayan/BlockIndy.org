import { NextIntlClientProvider } from "next-intl";
import { BackToTop } from "@/components/layout/back-to-top";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { PriceTicker } from "@/components/layout/price-ticker";
import { SiteFooter } from "@/components/layout/site-footer";
import { SkipLink } from "@/components/layout/skip-link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LOCALE_HOME, type Locale, STATIC_PROVIDER } from "@/i18n/config";
import { MESSAGES } from "@/i18n/messages";

export function LocaleShell({
	locale,
	children,
}: {
	locale: Locale;
	children: React.ReactNode;
}) {
	const m = MESSAGES[locale];
	// Only what client components read; the rest of the messages stays on the server.
	const clientMessages = {
		layout: m.layout,
		screenshots: m.screenshots,
		legal: m.legal,
		ticker: m.ticker,
	};
	const other: Locale = locale === "en" ? "ta" : "en";

	return (
		<NextIntlClientProvider
			{...STATIC_PROVIDER}
			now={new Date()}
			locale={locale}
			messages={clientMessages}
		>
			<div lang={locale}>
				<SkipLink locale={locale} />
				<PriceTicker />
				<div className="relative mx-auto max-w-[1440px]">
					<div className="absolute right-5 top-5 z-10 flex items-center gap-2 md:right-8 md:top-6">
						<LanguageSwitch to={other} href={LOCALE_HOME[other]} />
						<ThemeToggle />
					</div>
					{children}
					<SiteFooter home={LOCALE_HOME[locale]} locale={locale} />
				</div>
				<BackToTop />
			</div>
		</NextIntlClientProvider>
	);
}
