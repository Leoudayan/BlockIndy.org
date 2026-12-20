import { HomeContent } from "@/components/landing/home";
import { LocaleShell } from "@/components/layout/locale-shell";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("ta");

export default function Page() {
	return (
		<LocaleShell locale="ta">
			<HomeContent locale="ta" />
		</LocaleShell>
	);
}
