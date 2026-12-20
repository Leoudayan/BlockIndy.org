import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";

export async function SkipLink({ locale }: { locale: Locale }) {
	const t = await getTranslations({ locale, namespace: "layout" });
	return (
		<a
			href="#main"
			className="control sr-only fixed left-4 top-4 z-50 px-4 py-2 text-sm focus:not-sr-only"
		>
			{t("skipLink")}
		</a>
	);
}
