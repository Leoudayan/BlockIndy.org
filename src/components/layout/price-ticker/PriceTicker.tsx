"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

// prices.json is written every 15 minutes by a GitHub job (deploy/fetch-prices.mjs):
// WazirX and CoinDCX don't let other websites read their prices from a browser.
interface Coin {
	symbol: string;
	name: string;
	inr: number;
	exchange: string;
	change24h: number | null;
}
interface Prices {
	updated: string;
	coins: Coin[];
}

const REFRESH_MS = 5 * 60 * 1000;
// Older than this and the strip hides rather than show stale prices.
const MAX_AGE_MS = 6 * 60 * 60 * 1000;
const SECONDS_PER_COIN = 4;

const formatInr = (n: number) => {
	const digits = n < 1 ? 6 : n < 100 ? 2 : 0;
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		minimumFractionDigits: n < 1 ? 2 : digits,
		maximumFractionDigits: digits,
	}).format(n);
};

function Change({ value }: { value: number | null }) {
	if (value === null) return null;
	const up = value > 0;
	const down = value < 0;
	return (
		<span
			className={`tabular-nums ${up ? "text-[#9ef0cf]" : down ? "text-[#ffc6bd]" : "text-ink-3"}`}
		>
			{up ? "▲" : down ? "▼" : "•"} {Math.abs(value).toFixed(2)}%
		</span>
	);
}

export function PriceTicker() {
	const t = useTranslations("ticker");
	const locale = useLocale();
	const [prices, setPrices] = useState<Prices | null | "failed">(null);

	useEffect(() => {
		let stop = false;
		const load = async () => {
			try {
				const res = await fetch("/prices.json", { cache: "no-cache" });
				if (!res.ok) throw new Error(String(res.status));
				const data = (await res.json()) as Prices;
				const fresh =
					Date.now() - new Date(data.updated).getTime() < MAX_AGE_MS;
				if (!stop) setPrices(fresh && data.coins.length ? data : "failed");
			} catch {
				// A failed refresh keeps the prices already shown.
				if (!stop) setPrices((p) => (p && p !== "failed" ? p : "failed"));
			}
		};
		load();
		const id = setInterval(load, REFRESH_MS);
		return () => {
			stop = true;
			clearInterval(id);
		};
	}, []);

	if (prices === "failed") return null;

	const time =
		prices &&
		new Intl.DateTimeFormat(locale === "ta" ? "ta-IN" : "en-IN", {
			hour: "2-digit",
			minute: "2-digit",
			timeZone: "Asia/Kolkata",
		}).format(new Date(prices.updated));
	const caption = time
		? `${t("label")} · ${t("updated", { time })}`
		: t("label");

	const list = (copy: number) => (
		<ul className="flex items-center" aria-hidden={copy > 0 || undefined}>
			<li className="shrink-0 pr-9 text-xs text-ink-2 md:hidden">{caption}</li>
			{prices?.coins.map((c) => (
				<li
					key={c.symbol}
					title={`${c.name}: ${t("exchange", { exchange: c.exchange })}`}
					className="flex shrink-0 items-baseline gap-2 pr-9"
				>
					<span className="font-semibold">{c.symbol}</span>
					<span className="tabular-nums">{formatInr(c.inr)}</span>
					<Change value={c.change24h} />
				</li>
			))}
		</ul>
	);

	return (
		<section
			aria-label={t("label")}
			className="on-brand price-ticker relative z-20 text-sm"
		>
			<div className="mx-auto flex h-10 max-w-[1440px] items-center">
				<p className="hidden shrink-0 border-r border-line px-5 text-xs text-ink-2 md:block md:px-8">
					{caption}
				</p>
				<div className="ticker-window relative h-full min-w-0 flex-1 overflow-hidden">
					{prices && (
						<div
							className="ticker-track flex h-full w-max items-center pl-5 md:pl-8"
							style={
								{
									"--ticker-duration": `${prices.coins.length * SECONDS_PER_COIN}s`,
								} as React.CSSProperties
							}
						>
							{/* The second copy makes the loop seamless; screen readers get the list once. */}
							{list(0)}
							{list(1)}
						</div>
					)}
				</div>
			</div>
		</section>
	);
}
