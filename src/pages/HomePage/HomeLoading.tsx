import {PageState} from "../../components/ui/PageState";
import {Spinner} from "../../components/ui/Spinner";
import {useLocale} from "../../i18n/LocaleContext";

export function HomeLoading(): React.ReactElement {
	const {t} = useLocale();
	return (
		<PageState role="status" aria-live="polite">
			<Spinner size={36} label={t.home.loading} />
		</PageState>
	);
}
