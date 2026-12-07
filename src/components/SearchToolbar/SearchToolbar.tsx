import type {ReactNode} from "react";
import styles from "./SearchToolbar.module.css";

interface SearchToolbarProps {
	/** Main search field (takes all remaining width). */
	search: ReactNode;
	/** Fixed-size controls on the right: date / author, sort button. */
	controls: ReactNode;
	/** Genre chips — centred under the search field, same width as it. */
	genres?: ReactNode;
	/** "Clear filters" button — row 2, right edge (under the sort button). */
	clear?: ReactNode;
}

export function SearchToolbar({
	search,
	controls,
	genres,
	clear,
}: SearchToolbarProps): React.ReactElement {
	return (
		<div className={styles.root}>
			<div className={styles.search}>{search}</div>
			<div className={styles.controls}>{controls}</div>
			<div className={styles.genres}>{genres}</div>
			<div className={styles.clearCell}>{clear}</div>
		</div>
	);
}

/** Clear button that always reserves its space (no layout jump on appear). */
export function ClearSlot({
	visible,
	onClick,
	children,
}: {
	visible: boolean;
	onClick: () => void;
	children: ReactNode;
}): React.ReactElement {
	return (
		<span
			className={`${styles.slot} ${visible ? "" : styles.slotHidden}`}
			aria-hidden={!visible}
		>
			<button
				type="button"
				className={styles.clearBtn}
				onClick={onClick}
				tabIndex={visible ? 0 : -1}
			>
				{children}
			</button>
		</span>
	);
}
