// Collects rupee prices from WazirX and CoinDCX for the price strip and writes prices.json.
// Runs in GitHub Actions every 15 minutes (deploy/pages.yml); the exchanges don't let
// a web page read their prices from a visitor's browser.
// Usage: node deploy/fetch-prices.mjs <output file>
import { writeFile } from "node:fs/promises";

// The app's coin list (lib/data/prices.dart), first 15 without USDC.
const COINS = [
	["BTC", "Bitcoin"],
	["ETH", "Ethereum"],
	["USDT", "Tether"],
	["BNB", "BNB"],
	["SOL", "Solana"],
	["XRP", "XRP"],
	["ADA", "Cardano"],
	["DOGE", "Dogecoin"],
	["TRX", "Tron"],
	["AVAX", "Avalanche"],
	["SHIB", "Shiba Inu"],
	["DOT", "Polkadot"],
	["LINK", "Chainlink"],
	["POL", "Polygon"],
	["LTC", "Litecoin"],
];
// Same rule as the app: two prices more than 10 % apart give no "best" price.
const MAX_GAP = 0.1;
const MIN_COINS = 8;

const getJson = async (url) => {
	const res = await fetch(url, {
		headers: { "User-Agent": "BlockIndy price strip (blockindy.org)" },
		signal: AbortSignal.timeout(20_000),
	});
	if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
	return res.json();
};

const num = (v) => {
	const n = Number(v);
	return Number.isFinite(n) && n > 0 ? n : undefined;
};

async function wazirx() {
	const data = await getJson("https://api.wazirx.com/api/v2/tickers");
	const out = {};
	for (const [sym] of COINS) {
		const t = data[`${sym.toLowerCase()}inr`];
		if (!t) continue;
		const ask = num(t.sell);
		const last = num(t.last);
		const open = num(t.open);
		out[sym] = {
			ask,
			change: last && open ? ((last - open) / open) * 100 : undefined,
		};
	}
	return out;
}

async function coindcx() {
	const data = await getJson("https://api.coindcx.com/exchange/ticker");
	const out = {};
	for (const t of data) {
		if (!t.market?.endsWith("INR")) continue;
		const sym = t.market.slice(0, -3);
		const change = Number(t.change_24_hour);
		out[sym] = {
			ask: num(t.ask),
			change: Number.isFinite(change) ? change : undefined,
		};
	}
	return out;
}

const [wz, dcx] = await Promise.allSettled([wazirx(), coindcx()]);
for (const [name, r] of [
	["WazirX", wz],
	["CoinDCX", dcx],
]) {
	if (r.status === "rejected") console.error(`${name} failed: ${r.reason}`);
}
const books = [
	["WazirX", wz.status === "fulfilled" ? wz.value : {}],
	["CoinDCX", dcx.status === "fulfilled" ? dcx.value : {}],
];

const coins = [];
for (const [symbol, name] of COINS) {
	const offers = books
		.map(([exchange, book]) => ({ exchange, ...book[symbol] }))
		.filter((o) => o.ask);
	if (!offers.length) continue;
	const asks = offers.map((o) => o.ask);
	if (Math.max(...asks) / Math.min(...asks) - 1 > MAX_GAP) continue;
	const best = offers.reduce((a, b) => (b.ask < a.ask ? b : a));
	// CoinDCX trades far more, so its 24-hour change is the steadier one.
	const change =
		books[1][1][symbol]?.change ?? books[0][1][symbol]?.change ?? null;
	coins.push({
		symbol,
		name,
		inr: best.ask,
		exchange: best.exchange,
		change24h: change === null ? null : Math.round(change * 100) / 100,
	});
}

if (coins.length < MIN_COINS) {
	console.error(`Only ${coins.length} coins priced; keeping the old file.`);
	process.exit(1);
}

const file = process.argv[2] ?? "prices.json";
await writeFile(
	file,
	`${JSON.stringify({ updated: new Date().toISOString(), coins })}\n`,
);
console.log(`${file}: ${coins.length} coins`);
