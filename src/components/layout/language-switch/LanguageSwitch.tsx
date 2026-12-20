"use client";

import { useTranslations } from "next-intl";
import { LANGUAGE_KEY, type Locale } from "@/i18n/config";

export function LanguageSwitch({ to, href }: { to: Locale; href: string }) {
	const t = useTranslations("layout.language");
	return (
		<a
			href={href}
			hrefLang={to}
			lang={to}
			aria-label={t("switchLabel")}
			onClick={() => {
				try {
					localStorage.setItem(LANGUAGE_KEY, to);
				} catch {}
			}}
			className="control inline-flex h-10 items-center px-3 text-sm font-medium"
		>
			{t("switchTo")}
		</a>
	);
}
