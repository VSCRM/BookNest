/**
 * Main navigation bar.
 *
 * Route set: Home · Search · Cart · Orders · Profile
 * Login / Register are NOT shown here — they are accessible via the
 * auth redirect on /profile and the LoginFormFooter links.
 */
import {useState} from "react";
import {NavLink} from "react-router";
import {ShoppingCart, ShieldCheck, Menu, X} from "lucide-react";
import {useLocale} from "../../i18n/LocaleContext";
import {useCart} from "../../hooks/useCart";
import {useAuth} from "../../hooks/useAuth";
import styles from "./Header.module.css";

export function Navigation(): React.ReactElement {
	const {t} = useLocale();
	const {cart} = useCart();
	const {user} = useAuth();
	// Burger menu state — only used on narrow screens (CSS hides the toggle on desktop).
	const [open, setOpen] = useState(false);

	// `size` picks a fixed width, so the nav never shifts when the language changes.
	const makeCls =
		(size: "std" | "wide" | "icon" = "std") =>
		({isActive}: {isActive: boolean}): string => {
			const sizeClass =
				size === "wide"
					? styles.navLinkWide
					: size === "icon"
						? styles.navLinkIcon
						: "";
			const parts = [
				styles.navLink,
				sizeClass,
				isActive ? styles.navLinkActive : "",
			];
			return parts.filter(Boolean).join(" ");
		};
	const cls = makeCls();

	return (
		<nav
			className={styles.nav ?? ""}
			aria-label={t.nav.mainNav ?? ""}
			onKeyDown={(e) => {
				if (e.key === "Escape") setOpen(false);
			}}
		>
			<button
				type="button"
				className={styles.navToggle}
				aria-expanded={open}
				aria-controls="main-nav-list"
				onClick={() => setOpen((v) => !v)}
			>
				{open ? (
					<X size={20} aria-hidden="true" />
				) : (
					<Menu size={20} aria-hidden="true" />
				)}
				{open ? t.nav.closeMenu : t.nav.menu}
			</button>
			<div
				id="main-nav-list"
				className={`${styles.navList} ${open ? styles.navListOpen : ""}`}
				onClick={() => setOpen(false)}
			>
				<NavLink to="/" end className={cls}>
					{t.nav.home}
				</NavLink>
				<NavLink to="/search" className={cls}>
					{t.nav.search}
				</NavLink>
				<NavLink
					to="/cart"
					className={makeCls("icon")}
					aria-label={t.cart.heading}
				>
					<span className={styles.cartLinkContent}>
						<ShoppingCart size={16} aria-hidden="true" />
						<span className={styles.navLabelMobile}>{t.cart.heading}</span>
						{cart && cart.totalItems > 0 && (
							<span className={styles.cartBadge}>{cart.totalItems}</span>
						)}
					</span>
				</NavLink>
				{user && (
					<NavLink to="/orders" className={makeCls("wide")}>
						{t.orders.heading}
					</NavLink>
				)}
				<NavLink to="/profile" className={cls}>
					{t.nav.profile}
				</NavLink>
				{user?.role === "admin" && (
					<NavLink to="/admin/books" className={makeCls("wide")}>
						<span className={styles.cartLinkContent}>
							<ShieldCheck size={16} aria-hidden="true" />
							{t.admin.navLink}
						</span>
					</NavLink>
				)}
			</div>
		</nav>
	);
}
