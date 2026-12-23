import { getTranslations } from "next-intl/server";
import { FaYoutube } from "react-icons/fa";
import { SafeImage } from "@/components/ui/safe-image";
import type { Locale } from "@/i18n/config";
import { SITE } from "@/lib/config/site";

const YOUTUBE = SITE.social.find((s) => s.label === "YouTube")?.url;

export async function Learn({
	locale,
	screenshot,
}: {
	locale: Locale;
	screenshot?: string;
}) {
	const t = await getTranslations({ locale, namespace: "learn" });
	const lessons = t.raw("lessons") as string[];

	return (
		<section
			id="learn"
			aria-labelledby="learn-title"
			className="scroll-mt-20 py-8 md:py-12"
		>
			<div className="relative isolate grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#e4fbf3,#b2f1da)] px-6 pt-10 md:px-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:pt-0 dark:bg-[linear-gradient(135deg,#13211e,#0f2f29)]">
				<div className="lg:py-14">
					<span
						aria-hidden
						className="mb-5 block h-1.5 w-12 rounded-full bg-[linear-gradient(90deg,var(--orange),#ffb15c)]"
					/>
					<h2
						id="learn-title"
						className="mb-4 text-3xl font-medium tracking-tight text-ink md:text-4xl"
					>
						{t("title")}
					</h2>
					<p className="mb-6 max-w-xl text-[15px] leading-relaxed text-ink-2 md:text-base">
						{t("body")}
					</p>
					<ol className="mb-8 grid gap-2 sm:grid-cols-2">
						{lessons.map((lesson, i) => (
							<li
								key={lesson}
								className="flex items-center gap-3 rounded-control bg-surface/80 px-3 py-2.5 text-sm text-ink"
							>
								<span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--tile-green-fg)] text-xs font-semibold text-[var(--bg)] tabular-nums">
									{i + 1}
								</span>
								{lesson}
							</li>
						))}
					</ol>
					{YOUTUBE && (
						<a
							href={YOUTUBE}
							target="_blank"
							rel="noopener noreferrer"
							className="control inline-flex min-h-11 items-center gap-2.5 px-4 py-2 text-sm font-medium"
						>
							<FaYoutube
								className="h-5 w-5 shrink-0 text-[#e62117]"
								aria-hidden
							/>
							{t("youtube")}
						</a>
					)}
				</div>
				{screenshot && (
					<div className="flex justify-center self-end">
						<div className="w-60 rounded-t-[2.5rem] border border-b-0 border-line bg-ink p-2 pb-0 shadow-2xl shadow-black/20 md:w-64 lg:mt-14">
							<div className="aspect-[9/13] overflow-hidden rounded-t-[2rem]">
								<SafeImage
									src={screenshot}
									alt={t("screenshotAlt")}
									width={540}
									height={1170}
									loading="lazy"
									className="w-full object-cover object-top"
								/>
							</div>
						</div>
					</div>
				)}
			</div>
		</section>
	);
}
