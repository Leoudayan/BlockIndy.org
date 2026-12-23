import { FiCheck } from "react-icons/fi";
import type { Tier } from "@/lib/content";

export function TierCard({ tier }: { tier: Tier }) {
	return (
		<div
			className={`flex flex-col rounded-card border p-6 ${
				tier.highlighted
					? "on-brand border-transparent shadow-[0_18px_40px_-18px_rgb(10_98_86/0.55)]"
					: "border-line bg-surface"
			}`}
		>
			<div className="mb-6">
				<div className="mb-4 flex items-center justify-between gap-3">
					<h3 className="text-sm font-medium text-ink">{tier.name}</h3>
					{tier.badge && (
						<span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--tile-orange-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--tile-orange-fg)]">
							{tier.badge}
						</span>
					)}
				</div>
				<div className="mb-3 flex items-baseline gap-1">
					<span className="text-4xl font-medium tracking-tight text-ink tabular-nums">
						{tier.price}
					</span>
					{tier.period && (
						<span className="text-sm text-ink-3">{tier.period}</span>
					)}
				</div>
				<p className="text-sm leading-relaxed text-ink-2">{tier.description}</p>
			</div>

			<ul className="mb-8 flex-1 space-y-3">
				{tier.features.map((feature) => (
					<li key={feature} className="flex items-center gap-2.5 text-sm">
						<FiCheck
							className={`h-4 w-4 shrink-0 ${tier.highlighted ? "text-[#ffc58f]" : "text-[var(--tile-green-fg)]"}`}
							strokeWidth={1.5}
							aria-hidden
						/>
						<span className="text-ink-2">{feature}</span>
					</li>
				))}
			</ul>

			<a
				href={tier.ctaHref}
				className={`flex h-11 w-full items-center justify-center text-sm font-medium ${
					tier.highlighted ? "btn-accent" : "control"
				}`}
			>
				{tier.cta}
			</a>
		</div>
	);
}
