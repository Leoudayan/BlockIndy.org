import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/i18n/config";
import { getFeatures } from "@/lib/content";
import { FeatureItem } from "./FeatureItem";

export async function Features({ locale }: { locale: Locale }) {
	const [t, items] = await Promise.all([
		getTranslations({ locale, namespace: "features" }),
		getFeatures(locale),
	]);
	if (!items.length) return null;

	return (
		<Section id="features" title={t("title")}>
			<div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
				{items.map((feature, i) => (
					<FeatureItem key={feature.title} feature={feature} index={i} />
				))}
			</div>
		</Section>
	);
}
