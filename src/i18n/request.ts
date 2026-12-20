import { getRequestConfig } from "next-intl/server";
import { DEFAULT_LOCALE, isLocale } from "./config";
import { MESSAGES } from "./messages";

// Every page and route sets its language with setRequestLocale before reading text,
// so the static build never has to look at a request.
// UTC keeps dates identical between the static build and the browser.
export default getRequestConfig(async ({ requestLocale }) => {
	const requested = await requestLocale;
	const locale = isLocale(requested) ? requested : DEFAULT_LOCALE;
	return { locale, messages: MESSAGES[locale], timeZone: "UTC" };
});
