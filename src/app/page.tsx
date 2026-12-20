import { HomeContent } from "@/components/landing/home";
import { LocaleShell } from "@/components/layout/locale-shell";
import { LANGUAGE_KEY } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("en");

export default function Page() {
	return (
		<LocaleShell locale="en">
			{/* A phone set to Tamil opens the Tamil page, unless someone picked English. */}
			<script
				dangerouslySetInnerHTML={{
					__html: `try{var l=localStorage.getItem("${LANGUAGE_KEY}");if(l==="ta"||(!l&&/^ta\\b/i.test(navigator.language)))location.replace("/ta/"+location.hash)}catch(e){}`,
				}}
			/>
			<HomeContent locale="en" />
		</LocaleShell>
	);
}
