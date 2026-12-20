import type { Feature } from "@/lib/content";
import { getIcon } from "@/utils/icons";

const TILES = [
	"bg-[var(--tile-green-bg)] text-[var(--tile-green-fg)]",
	"bg-[var(--tile-orange-bg)] text-[var(--tile-orange-fg)]",
];

export function FeatureItem({
	feature,
	index,
}: {
	feature: Feature;
	index: number;
}) {
	const Icon = getIcon(feature.icon);
	return (
		<div className="flex gap-4 border-t border-line py-6 first:border-t-0 md:[&:nth-child(2)]:border-t-0">
			<span
				className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-control ${TILES[index % 2]}`}
			>
				<Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
			</span>
			<div>
				<h3 className="mb-2 text-base font-medium text-ink">{feature.title}</h3>
				<p className="text-[15px] leading-relaxed text-ink-2">
					{feature.description}
				</p>
			</div>
		</div>
	);
}
