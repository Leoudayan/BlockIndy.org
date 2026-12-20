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
		<div className="flex gap-4 rounded-card border border-line bg-surface p-5 transition-shadow hover:shadow-lg hover:shadow-[rgb(10_98_86/0.08)] md:p-6">
			<span
				className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${TILES[index % 2]}`}
			>
				<Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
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
