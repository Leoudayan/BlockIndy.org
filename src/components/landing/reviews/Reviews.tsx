import { getTranslations } from "next-intl/server";
import { RatingStars } from "@/components/ui/rating-stars";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/i18n/config";
import { getReviews } from "@/lib/content";
import { ReviewCard } from "./ReviewCard";

export async function Reviews({ locale }: { locale: Locale }) {
	const [t, items] = await Promise.all([
		getTranslations({ locale, namespace: "reviews" }),
		getReviews(locale),
	]);
	const [featured, ...rest] = items;
	if (!featured) return null;

	return (
		<Section id="reviews" title={t("title")}>
			{featured && (
				<figure className="mb-10 border-b border-line pb-10">
					<span
						aria-hidden
						className="mb-2 block font-serif text-7xl leading-none text-[var(--orange)]"
					>
						“
					</span>
					<blockquote className="mb-6 max-w-2xl text-2xl leading-snug tracking-tight text-ink md:text-3xl">
						{featured.text}
					</blockquote>
					<figcaption className="flex items-center gap-3 text-sm">
						<span className="font-medium text-ink">{featured.author}</span>
						{featured.rating !== undefined && (
							<RatingStars rating={featured.rating} locale={locale} />
						)}
					</figcaption>
				</figure>
			)}

			<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
				{rest.map((review) => (
					<ReviewCard key={review.author} review={review} locale={locale} />
				))}
			</div>
		</Section>
	);
}
