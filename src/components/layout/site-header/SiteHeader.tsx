import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { FaGooglePlay } from "react-icons/fa";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SafeImage } from "@/components/ui/safe-image";
import { LOCALE_HOME, type Locale } from "@/i18n/config";
import { HEADER_NAV_IDS, NAV_LINKS } from "@/lib/config/nav";
import { SITE } from "@/lib/config/site";

export async function SiteHeader({ locale }: { locale: Locale }) {
	const t = await getTranslations({ locale, namespace: "layout" });
	const home = LOCALE_HOME[locale];
	const other: Locale = locale === "en" ? "ta" : "en";
	const links = NAV_LINKS.filter(({ id }) =>
		(HEADER_NAV_IDS as readonly string[]).includes(id),
	);

	return (
		<header className="sticky top-0 z-30 border-b border-line bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md">
			<div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-5 md:px-8">
				<Link
					href={home}
					aria-label={t("header.home")}
					className="flex shrink-0 items-center gap-2.5"
				>
					<SafeImage
						src={SITE.logoSmall}
						alt=""
						width={36}
						height={36}
						className="h-9 w-9 rounded-[0.6rem] object-cover"
					/>
					<span className="text-xl font-semibold tracking-tight text-ink">
						Block<span className="text-[var(--tile-green-fg)]">Indy</span>
					</span>
				</Link>

				<nav aria-label={t("header.nav")} className="hidden lg:block">
					<ul className="flex items-center gap-1">
						{links.map(({ id, href }) => (
							<li key={id}>
								<a
									href={href.replace(/^\//, home)}
									className="rounded-control px-3 py-2 text-[15px] text-ink-2 transition-colors hover:bg-sunken hover:text-ink"
								>
									{t(`nav.${id}`)}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<div className="ml-auto flex items-center gap-2">
					<LanguageSwitch to={other} href={LOCALE_HOME[other]} />
					<ThemeToggle />
					{SITE.storeLinks.google && (
						<a
							href={SITE.storeLinks.google}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-accent ml-1 hidden h-10 items-center gap-2 px-4 text-sm font-medium sm:inline-flex"
						>
							<FaGooglePlay className="h-4 w-4" aria-hidden />
							{t("header.getApp")}
						</a>
					)}
				</div>
			</div>
		</header>
	);
}
