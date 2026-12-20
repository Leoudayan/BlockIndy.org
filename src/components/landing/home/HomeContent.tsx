import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { Pricing } from "@/components/landing/pricing";
import { Reviews } from "@/components/landing/reviews";
import { Screenshots } from "@/components/landing/screenshots";
import { JsonLd } from "@/components/seo/json-ld";
import type { Locale } from "@/i18n/config";
import { getAppInfo } from "@/lib/app";
import { getFaqEntries } from "@/lib/content";
import {
	faqPageJsonLd,
	softwareApplicationJsonLd,
	websiteJsonLd,
} from "@/lib/seo";

export async function HomeContent({ locale }: { locale: Locale }) {
	const [app, faq] = await Promise.all([
		getAppInfo(locale),
		getFaqEntries(locale),
	]);
	const [heroScreenshot, ...gallery] = app.screenshots;

	return (
		<main id="main" className="px-5 md:px-8">
			<JsonLd data={websiteJsonLd(app)} />
			<JsonLd data={softwareApplicationJsonLd(app)} />
			<JsonLd data={faqPageJsonLd(faq)} />
			<Hero app={app} screenshot={heroScreenshot} locale={locale} />
			{gallery.length > 0 && <Screenshots images={gallery} />}
			<Features locale={locale} />
			<Pricing locale={locale} />
			<Reviews locale={locale} />
			<Faq locale={locale} />
		</main>
	);
}
