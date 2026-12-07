import {useBook} from "../../hooks/useBook";
import {useSearch} from "../../hooks/useSearch";
import {useSort} from "../../hooks/useSort";
import {useLocale} from "../../i18n/LocaleContext";
import {GenreFilter} from "./GenreFilter";
import {SortControl} from "../../components/SortControl/SortControl";
import {HomeGrid} from "./HomeGrid";
import {HomeLoading} from "./HomeLoading";
import {HomeError} from "./HomeError";
import {HomeSearchBar} from "./HomeSearchBar";
import {HomeResultCount} from "./HomeResultCount";
import {useGenreFilter} from "../../hooks/useGenreFilter";

export function HomePage(): React.ReactElement {
	const {books, genres, loading, error, refetch} = useBook();
	const {results, query, setQuery, date, setDate, clearFilters} = useSearch(books);
	const {t} = useLocale();
	const {activeGenre, setActiveGenre, filtered} = useGenreFilter(results);
	const {sorted, order, toggleOrder} = useSort(filtered, "publishedYear");

	if (loading) {
		return (
			<main aria-busy="true" aria-label={t.home.heading}>
				<HomeLoading />
			</main>
		);
	}
	if (error) {
		return (
			<main aria-label={t.home.heading}>
				<HomeError message={error} onRetry={refetch} />
			</main>
		);
	}

	return (
		<main aria-label={t.home.heading}>
			<h1 style={{textTransform: "uppercase", marginBottom: 24}}>
				{t.home.heading}
			</h1>

			<HomeSearchBar
				query={query}
				date={date}
				onQueryChange={setQuery}
				onDateChange={setDate}
				onClear={clearFilters}
				sort={<SortControl order={order} onToggle={toggleOrder} />}
				genres={
					<GenreFilter
						genres={genres}
						active={activeGenre}
						onChange={setActiveGenre}
					/>
				}
			/>

			<HomeResultCount count={sorted.length} />

			{sorted.length === 0 ? (
				<p
					role="status"
					style={{
						textAlign: "center",
						padding: 40,
						color: "var(--color-gray)",
					}}
				>
					{t.home.empty}
				</p>
			) : (
				<HomeGrid books={sorted} />
			)}
		</main>
	);
}
