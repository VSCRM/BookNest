/**
 * Search + date + sort toolbar with centred genre chips for the home page.
 * Layout lives in the shared SearchToolbar so Home and Search look the same.
 */
import {X} from "lucide-react";
import type {ReactNode} from "react";
import {useLocale} from "../../i18n/LocaleContext";
import {SearchToolbar, ClearSlot} from "../../components/SearchToolbar/SearchToolbar";
import styles from "../../components/SearchToolbar/SearchToolbar.module.css";

interface HomeSearchBarProps {
	query: string;
	date: string;
	onQueryChange: (v: string) => void;
	onDateChange: (v: string) => void;
	onClear: () => void;
	/** Sort button — sits right next to the date field. */
	sort: ReactNode;
	/** Genre chips — centred under the search field. */
	genres: ReactNode;
}

export function HomeSearchBar({
	query,
	date,
	onQueryChange,
	onDateChange,
	onClear,
	sort,
	genres,
}: HomeSearchBarProps): React.ReactElement {
	const {t} = useLocale();

	return (
		<SearchToolbar
			search={
				<input
					type="search"
					className={styles.field}
					placeholder={t.home.searchPlaceholder}
					value={query}
					onChange={(e) => onQueryChange(e.target.value)}
					aria-label={t.home.searchLabel}
				/>
			}
			controls={
				<>
					<input
						type="date"
						className={`${styles.field} ${styles.fixedField}`}
						value={date}
						onChange={(e) => onDateChange(e.target.value)}
						aria-label={t.home.dateLabel}
					/>
					{sort}
				</>
			}
			genres={genres}
			clear={
				<ClearSlot visible={Boolean(query || date)} onClick={onClear}>
					<X size={14} aria-hidden="true" /> {t.home.clearFilters}
				</ClearSlot>
			}
		/>
	);
}
