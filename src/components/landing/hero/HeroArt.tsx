// The logo's pieces behind the phone: green disc, mint ring slices, orange coin and price-up triangle.
export function HeroArt() {
	return (
		<svg
			aria-hidden
			viewBox="0 0 600 600"
			className="pointer-events-none absolute left-1/2 top-[-14%] -z-10 w-[185%] max-w-none -translate-x-1/2"
		>
			<defs>
				<linearGradient id="hero-disc" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor="var(--brand-1)" />
					<stop offset="1" stopColor="var(--brand-2)" />
				</linearGradient>
			</defs>
			<circle cx="300" cy="300" r="228" fill="url(#hero-disc)" />
			<g fill="none" strokeWidth="24" strokeLinecap="round">
				<path d="M504 129 A266 266 0 0 1 504 471" stroke="#e4fbf3" />
				<path d="M453 518 A266 266 0 0 1 112 488" stroke="#b2f1da" />
				<path d="M70 433 A266 266 0 0 1 55 196" stroke="#80e6c3" />
				<path d="M175 65 A266 266 0 0 1 471 96" stroke="#b2f1da" />
			</g>
			<circle cx="102" cy="122" r="32" fill="#f5821f" />
			<path d="M102 104 L119 134 L85 134 Z" fill="#ffffff" />
		</svg>
	);
}
