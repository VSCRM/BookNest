import {useState, useEffect} from "react";
import {useLocale} from "../i18n/LocaleContext";
import {GENRES_BY_LOCALE} from "../mock/bookData";
import {filterByGenre} from "../pages/HomePage/homeHelpers";
import type {Book} from "../schemas";

/**
 * Genre-chip state shared by the Home and Search pages.
 * Resets to the localized "All" label whenever the language changes.
 */
export function useGenreFilter(books: Book[]): {
	activeGenre: string;
	setActiveGenre: (genre: string) => void;
	filtered: Book[];
} {
	const {locale, t} = useLocale();
	const allLabel = GENRES_BY_LOCALE[locale][0] ?? t.home.allGenres;
	const [activeGenre, setActiveGenre] = useState<string>(allLabel);

	useEffect(() => {
		setActiveGenre(allLabel);
	}, [allLabel]);

	return {
		activeGenre,
		setActiveGenre,
		filtered: filterByGenre(books, activeGenre, locale),
	};
}
