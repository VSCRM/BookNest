import type {ReactNode} from "react";

interface PageStateProps {
	children: ReactNode;
	/** Extra ARIA role, e.g. "status" for loading or "alert" for errors. */
	role?: "status" | "alert";
	"aria-live"?: "polite" | "assertive";
}

/**
 * Centres a loading spinner or an error block in the middle of the page
 * content area. Every loading/error state uses this one box, so they all
 * appear at exactly the same level.
 */
export function PageState({
	children,
	role,
	"aria-live": ariaLive,
}: PageStateProps): React.ReactElement {
	return (
		<div className="page-state" role={role} aria-live={ariaLive}>
			{children}
		</div>
	);
}
