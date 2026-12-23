import { getTranslations } from "next-intl/server";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import type { Locale } from "@/i18n/config";

interface StoreButtonsProps {
	storeLinks: { apple: string; google: string };
	compact?: boolean;
	locale: Locale;
}

const STORES = [
	{ key: "appStore", link: "apple", Icon: FaApple },
	{ key: "googlePlay", link: "google", Icon: FaGooglePlay },
] as const;

export async function StoreButtons({
	storeLinks,
	compact = false,
	locale,
}: StoreButtonsProps) {
	const t = await getTranslations({ locale, namespace: "common.stores" });
	const stores = STORES.filter(({ link }) => storeLinks[link]);
	if (!stores.length) return null;

	const size = compact ? "h-10 px-3.5" : "h-12 px-5";
	const label = compact ? "text-xs" : "text-sm";

	return (
		<div className="flex flex-col gap-3 xs:flex-row">
			{stores.map(({ key, link, Icon }, i) => {
				// The first store shown gets the accent, so a lone Google Play button is not plain.
				const primary = i === 0;
				return (
					<a
						key={key}
						href={storeLinks[link]}
						target="_blank"
						rel="noopener noreferrer"
						className={`flex items-center gap-3 ${size} ${primary ? "btn-accent" : "control"}`}
					>
						<Icon
							className={`h-5 w-5 shrink-0 ${primary ? "" : "text-ink-2"}`}
						/>
						<span className="text-left">
							<span
								className={`block text-[11px] leading-tight ${primary ? "opacity-70" : "text-ink-3"}`}
							>
								{t(`${key}.eyebrow`)}
							</span>
							<span className={`block font-medium leading-tight ${label}`}>
								{t(`${key}.name`)}
							</span>
						</span>
					</a>
				);
			})}
			{/* Not out yet: greyed text, with no link to press. */}
			{!storeLinks.apple && (
				<div
					className={`flex items-center gap-3 ${size} rounded-control border border-line text-ink-3`}
				>
					<FaApple className="h-5 w-5 shrink-0" />
					<span className="text-left">
						<span className="block text-[11px] leading-tight">
							{t("appStore.soon")}
						</span>
						<span className={`block font-medium leading-tight ${label}`}>
							{t("appStore.name")}
						</span>
					</span>
				</div>
			)}
		</div>
	);
}
