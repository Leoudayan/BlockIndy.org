import { NextIntlClientProvider } from "next-intl";
import { BackToTop } from "@/components/layout/back-to-top";
import { PriceTicker } from "@/components/layout/price-ticker";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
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
				<SiteHeader locale={locale} />
				<div className="relative mx-auto max-w-[1440px]">
					{children}
					<SiteFooter home={LOCALE_HOME[locale]} locale={locale} />
				</div>
				<BackToTop />
			</div>
		</NextIntlClientProvider>
	);
}
