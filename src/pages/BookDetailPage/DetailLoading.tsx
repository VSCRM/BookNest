import {PageState} from "../../components/ui/PageState";
import {Spinner} from "../../components/ui/Spinner";
import {useLocale} from "../../i18n/LocaleContext";
import {BookLayout} from "../../components/BookLayout/BookLayout";

export function DetailLoading(): React.ReactElement {
	const {t} = useLocale();
	return (
		<BookLayout>
			<PageState role="status">
				<Spinner size={36} label={t.detail.loading} />
			</PageState>
		</BookLayout>
	);
}
