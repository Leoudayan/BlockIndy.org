import { getFormatter, getTranslations } from "next-intl/server";
import { RatingStars } from "@/components/ui/rating-stars";
import { SafeImage } from "@/components/ui/safe-image";
import { StoreButtons } from "@/components/ui/store-buttons";
import type { Locale } from "@/i18n/config";
import type { AppInfo } from "@/lib/app";
import { HeroArt } from "./HeroArt";
import { SpecLine } from "./SpecLine";

const staggerStyle = (i: number) => ({ "--i": i }) as React.CSSProperties;

interface HeroProps {
	app: AppInfo;
	screenshot?: string;
	locale: Locale;
}

export async function Hero({ app, screenshot, locale }: HeroProps) {
	const [t, format] = await Promise.all([
		getTranslations({ locale, namespace: "hero" }),
		getFormatter({ locale }),
	]);

	return (
		<section
			aria-labelledby="hero-title"
			className="grid min-h-svh items-center overflow-x-clip gap-12 pb-0 pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:py-0 xl:gap-24"
		>
			<div className="flex flex-col items-start lg:py-24">
				<SafeImage
					src={app.logo}
					alt={t("iconAlt", { name: app.name })}
					width={56}
					height={56}
					fetchPriority="high"
					style={staggerStyle(0)}
					className="rise mb-8 h-14 w-14 rounded-card border border-line object-cover"
				/>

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
					className="rise brand-text mb-6 pb-1 text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl xl:text-8xl"
				>
					{app.name}
				</h1>

				<p
					style={staggerStyle(3)}
					className="rise mb-8 max-w-lg text-lg leading-relaxed text-ink-2 xl:max-w-xl xl:text-xl"
				>
					{app.description}
				</p>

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
					<div className="relative isolate">
						<HeroArt />
						<div className="relative w-64 rounded-t-[2.75rem] border border-b-0 border-line bg-ink p-2 pb-0 sm:w-72 lg:w-80 xl:w-96">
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
		</section>
	);
}
