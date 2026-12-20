import { getFormatter, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { SITE } from "@/lib/config/site";

interface SpecLineProps {
	version?: string;
	minimumOS?: string;
	releaseDate?: string;
	locale: Locale;
}

export async function SpecLine({
	version,
	minimumOS,
	releaseDate,
	locale,
}: SpecLineProps) {
	const [t, format] = await Promise.all([
		getTranslations({ locale, namespace: "hero.spec" }),
		getFormatter({ locale }),
	]);

	const parts = [
		version && t("version", { version }),
		minimumOS && t("os", { os: minimumOS }),
		SITE.minimumAndroid && t("android", { android: SITE.minimumAndroid }),
		releaseDate &&
			t("updated", {
				date: format.dateTime(new Date(releaseDate), {
					year: "numeric",
					month: "short",
					day: "numeric",
				}),
			}),
	].filter(Boolean);

	if (!parts.length) return null;
	return <p className="meta">{parts.join(" · ")}</p>;
}
