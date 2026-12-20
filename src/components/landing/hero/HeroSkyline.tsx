// A faint skyline along the hero's foot: a Tamil temple gopuram, India Gate and the
// Qutub Minar among low buildings. Decoration only.
const TIERS = [
	[0, 0],
	[6, 16],
	[12, 30],
	[17, 43],
	[21, 54],
	[24, 63],
] as const;

export function HeroSkyline() {
	return (
		<svg
			aria-hidden
			viewBox="0 0 1200 150"
			preserveAspectRatio="xMidYMax slice"
			className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-28 w-full text-[var(--brand-1)] opacity-[0.13] sm:h-36 lg:h-auto dark:text-[#6ee0b8] dark:opacity-[0.08]"
			fill="currentColor"
		>
			{/* Low buildings */}
			<path d="M0 150V120h40v-8h30v38zM230 150v-26h34v-10h26v36zM330 150v-18h40v-14h22v32zM640 150v-22h30v-12h40v34zM760 150v-30h24v-8h30v38zM840 150v-16h50v16zM1050 150v-24h36v-12h28v36zM1130 150v-20h70v20z" />
			{/* Gopuram */}
			{TIERS.map(([inset, rise], i) => {
				const next = TIERS[i + 1] ?? [27, 71];
				return (
					<path
						key={rise}
						d={`M${80 + inset} ${140 - rise}H${220 - inset}L${220 - next[0]} ${138 - next[1]}H${80 + next[0]}Z`}
					/>
				);
			})}
			<rect x="76" y="140" width="148" height="10" />
			<rect x="104" y="58" width="92" height="12" rx="6" />
			<path d="M120 58v-8a4 4 0 0 1 8 0v8zM146 58v-10a4 4 0 0 1 8 0v10zM172 58v-8a4 4 0 0 1 8 0v8z" />
			{/* India Gate */}
			<path
				fillRule="evenodd"
				d="M500 150V78h100v72zM536 150v-38a14 14 0 0 1 28 0v38z"
			/>
			<rect x="492" y="70" width="116" height="8" />
			<rect x="508" y="56" width="84" height="14" />
			<rect x="532" y="46" width="36" height="10" rx="3" />
			{/* Qutub Minar */}
			<path d="M958 150l8-108h28l8 108z" />
			<rect x="950" y="118" width="60" height="4" rx="2" />
			<rect x="956" y="88" width="48" height="4" rx="2" />
			<rect x="961" y="62" width="38" height="4" rx="2" />
			<path d="M968 42l3-14h18l3 14zM975 28v-10h10v10zM978 18l2-8 2 8z" />
			<rect x="0" y="146" width="1200" height="4" />
		</svg>
	);
}
