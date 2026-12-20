import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/i18n/config";
import { getFaqEntries } from "@/lib/content";
import { FaqItem } from "./FaqItem";

export async function Faq({ locale }: { locale: Locale }) {
	const [t, items] = await Promise.all([
		getTranslations({ locale, namespace: "faq" }),
		getFaqEntries(locale),
	]);
	if (!items.length) return null;

	return (
		<Section id="faq" title={t("title")}>
			<div className="divide-y divide-line border-y border-line">
				{items.map((item) => (
					<FaqItem key={item.question} item={item} />
				))}
			</div>
		</Section>
	);
}
