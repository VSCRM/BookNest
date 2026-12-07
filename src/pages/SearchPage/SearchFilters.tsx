import {X} from "lucide-react";
import type {ReactNode} from "react";
import {useLocale} from "../../i18n/LocaleContext";
import {SearchToolbar, ClearSlot} from "../../components/SearchToolbar/SearchToolbar";
import toolbar from "../../components/SearchToolbar/SearchToolbar.module.css";
import styles from "./SearchPage.module.css";

interface SearchFiltersProps {
	query: string;
	setQuery: (value: string) => void;
	author: string;
	setAuthor: (value: string) => void;
	clearFilters: () => void;
	/** Sort button — sits right next to the author field. */
	sort: ReactNode;
	/** Genre chips — centred under the search field. */
	genres: ReactNode;
}

export function SearchFilters({
	query,
	setQuery,
	author,
	setAuthor,
	clearFilters,
	sort,
	genres,
}: SearchFiltersProps): React.ReactElement {
	const {t} = useLocale();
	const hasFilters = Boolean(query.trim() || author.trim());

	return (
		<SearchToolbar
			search={
				<div className={styles.inputWrapper}>
					<span className={styles.searchIcon} aria-hidden="true">
						🔍
					</span>
					<input
						type="text"
						className={styles.inputText}
						placeholder={t.search.inputPlaceholder}
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						aria-label={t.search.inputLabel}
						maxLength={200}
						autoComplete="off"
					/>
				</div>
			}
			controls={
				<>
					<input
						type="text"
						className={`${toolbar.field} ${toolbar.fixedField}`}
						placeholder="Автор…"
						value={author}
						onChange={(e) => setAuthor(e.target.value)}
						aria-label={t.search.authorLabel}
						maxLength={200}
						autoComplete="off"
					/>
					{sort}
				</>
			}
			genres={genres}
			clear={
				<ClearSlot visible={hasFilters} onClick={clearFilters}>
					<X size={14} aria-hidden="true" /> {t.search.resetFilters}
				</ClearSlot>
			}
		/>
	);
}
