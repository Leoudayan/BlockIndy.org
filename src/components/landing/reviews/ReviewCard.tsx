import { RatingStars } from "@/components/ui/rating-stars";
import type { Locale } from "@/i18n/config";
import type { Review } from "@/lib/content";

export function ReviewCard({
	review,
	locale,
}: {
	review: Review;
	locale: Locale;
}) {
	return (
		<figure className="card flex flex-col border-l-4 border-l-[#80e6c3] p-5">
			{review.rating !== undefined && (
				<div className="mb-4">
					<RatingStars rating={review.rating} locale={locale} />
				</div>
			)}
			<blockquote className="mb-6 flex-1 text-[15px] leading-relaxed text-ink-2">
				{review.text}
			</blockquote>
			<figcaption className="text-sm font-medium text-ink">
				{review.author}
			</figcaption>
		</figure>
	);
}
