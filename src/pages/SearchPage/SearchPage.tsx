/**
 * Full-text search page.
 *
 * `useSearch` uses `useTransition` internally, so `isPending` is true while
 * React is computing the filtered result.  We pass it to SearchResults to
 * show a subtle opacity change during filtering.
 */
import {useBook} from "../../hooks/useBook";
import {useSearch} from "../../hooks/useSearch";
import {useSort} from "../../hooks/useSort";
import {useGenreFilter} from "../../hooks/useGenreFilter";
import {GenreFilter} from "../HomePage/GenreFilter";
import {SearchFilters} from "./SearchFilters";
import {SearchResults} from "./SearchResults";
import {SortControl} from "../../components/SortControl/SortControl";

export function SearchPage(): React.ReactElement {
	const {books, genres} = useBook();
	const {results, query, setQuery, author, setAuthor, clearFilters, isPending} =
		useSearch(books);
	// Sort by publishedYear — Book has no `date` field, so calling
	// useSort(results) with the default field name was a no-op (every
	// item compared equal). Matches the field HomePage sorts by.
	const {activeGenre, setActiveGenre, filtered} = useGenreFilter(results);
	const {sorted, order, toggleOrder} = useSort(filtered, "publishedYear");

	return (
		<>
			<SearchFilters
				query={query}
				setQuery={setQuery}
				author={author}
				setAuthor={setAuthor}
				clearFilters={clearFilters}
				sort={<SortControl order={order} onToggle={toggleOrder} />}
				genres={
					<GenreFilter
						genres={genres}
						active={activeGenre}
						onChange={setActiveGenre}
					/>
				}
			/>
			<SearchResults
				results={sorted}
				totalBooks={books.length}
				isPending={isPending}
			/>
		</>
	);
}
