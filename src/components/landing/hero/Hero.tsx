import { getFormatter, getTranslations } from "next-intl/server";
import { RatingStars } from "@/components/ui/rating-stars";
import { SafeImage } from "@/components/ui/safe-image";
import { StoreButtons } from "@/components/ui/store-buttons";
import type { Locale } from "@/i18n/config";
import type { AppInfo } from "@/lib/app";
import { HeroArt } from "./HeroArt";
import { HeroSkyline } from "./HeroSkyline";
import { SpecLine } from "./SpecLine";

const staggerStyle = (i: number) => ({ "--i": i }) as React.CSSProperties;

interface HeroProps {
	app: AppInfo;
	screenshot?: string;
	/** A second screen, tilted behind the first. */
	backScreenshot?: string;
	locale: Locale;
}

export async function Hero({
	app,
	screenshot,
	backScreenshot,
	locale,
}: HeroProps) {
	const [t, format] = await Promise.all([
		getTranslations({ locale, namespace: "hero" }),
		getFormatter({ locale }),
	]);

	const facts = t.raw("facts") as { value: string; label: string }[];

	return (
		<section
			aria-labelledby="hero-title"
			className="relative isolate grid min-h-[calc(100svh-6.5rem)] grid-cols-1 items-center overflow-x-clip gap-12 pb-0 pt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:py-0 xl:gap-24"
		>
			<div className="relative z-10 flex min-w-0 flex-col items-start lg:py-10">
				<p
					style={staggerStyle(1)}
					className="rise mb-5 inline-flex items-center gap-2 rounded-full bg-[var(--tile-orange-bg)] px-3 py-1 text-sm font-medium text-[var(--tile-orange-fg)]"
				>
					<span
						aria-hidden
						className="h-0 w-0 border-x-[5px] border-b-[8px] border-x-transparent border-b-[var(--orange)]"
					/>
					{t("eyebrow")}
				</p>

				{app.rating.count > 0 && (
					<div
						style={staggerStyle(1)}
						className="rise mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-2"
					>
						<RatingStars rating={app.rating.score} locale={locale} />
						<span className="tabular-nums">
							{t("rating", {
								score: app.rating.score,
								count: format.number(app.rating.count, {
									notation: "compact",
									maximumFractionDigits: 1,
								}),
							})}
						</span>
						<span className="text-ink-3">
							{t("age", { age: app.ageRating })}
						</span>
					</div>
				)}

				<h1
					id="hero-title"
					style={staggerStyle(2)}
					className="rise hero-title mb-6 pb-1 text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[3.5rem] xl:text-[4rem]"
				>
					{t("headline.lead")}{" "}
					<span className="brand-text block pb-1">{t("headline.accent")}</span>
				</h1>

				<p
					style={staggerStyle(3)}
					className="rise hero-lede mb-8 max-w-lg text-lg leading-relaxed text-ink-2 xl:max-w-xl xl:text-xl"
				>
					{app.description}
				</p>

				<ul
					style={staggerStyle(3)}
					className="rise hero-facts mb-8 grid w-full max-w-lg grid-cols-3 gap-2 sm:gap-3"
				>
					{facts.map((fact) => (
						<li
							key={fact.label}
							className="rounded-card border border-line bg-surface px-3 py-2.5 sm:px-4"
						>
							<span className="block text-2xl font-semibold tabular-nums text-[var(--tile-green-fg)] sm:text-3xl">
								{fact.value}
							</span>
							<span className="mt-1 block text-xs leading-snug text-ink-2 sm:text-sm">
								{fact.label}
							</span>
						</li>
					))}
				</ul>

				<div style={staggerStyle(4)} className="rise mb-10">
					<StoreButtons storeLinks={app.storeLinks} locale={locale} />
				</div>

				<div style={staggerStyle(5)} className="rise">
					<SpecLine
						version={app.version}
						minimumOS={app.minimumOS}
						releaseDate={app.releaseDate}
						locale={locale}
					/>
				</div>
			</div>

			{screenshot && (
				<div
					style={staggerStyle(3)}
					className="rise flex justify-center self-stretch lg:items-end lg:justify-end"
				>
					<div className="relative isolate sm:mr-36 lg:mr-36 xl:mr-44">
						<HeroArt />
						{backScreenshot && (
							<div
								aria-hidden
								className="absolute -right-28 -top-4 w-[78%] rotate-[8deg] rounded-[2.5rem] border border-line bg-ink p-2 shadow-2xl shadow-black/20 max-sm:hidden xl:-right-32"
							>
								<div className="aspect-[9/16] overflow-hidden rounded-[2rem]">
									<SafeImage
										src={backScreenshot}
										alt=""
										width={540}
										height={1170}
										loading="lazy"
										className="w-full object-cover object-top"
									/>
								</div>
							</div>
						)}
						<div className="relative w-64 rounded-t-[2.75rem] border border-b-0 border-line bg-ink p-2 pb-0 shadow-2xl shadow-black/25 sm:w-72 xl:w-80">
							<div className="aspect-[9/14] overflow-hidden rounded-t-[2.25rem]">
								<SafeImage
									src={screenshot}
									alt={t("screenshotAlt", { name: app.name })}
									width={540}
									height={1170}
									fetchPriority="high"
									className="aspect-[9/19.5] w-full object-cover object-top"
								/>
							</div>
						</div>
					</div>
				</div>
			)}
			<HeroSkyline />
		</section>
	);
}
