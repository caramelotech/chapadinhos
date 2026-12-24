"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import RegisterButton from "./RegisterButton";
import ThemeToggle from "./ThemeToggle";
import { NAV_ITEMS, isActive } from "./navItems";

const SideMenu = () => {
	const pathname = usePathname();

	return (
		<div className="sticky top-0 hidden h-dvh w-sidebar flex-shrink-0 flex-col gap-6 overflow-y-auto border-r border-line p-4 md:flex">
			<div className="px-3">
				<Logo href="/dashboard" />
			</div>
			<RegisterButton />
			<nav aria-label="Principal" className="flex flex-col gap-1">
				{NAV_ITEMS.map(({ href, label, Icon }) => {
					const active = isActive(pathname, href);
					return (
						<Link
							key={href}
							href={href}
							aria-current={active ? "page" : undefined}
							className={clsx(
								"flex min-h-11 items-center gap-3 rounded-md px-3 transition-colors",
								active
									? "bg-accent-soft font-semibold text-link"
									: "text-muted hover:bg-surface-hover hover:text-ink"
							)}
						>
							<Icon size={20} aria-hidden="true" />
							{label}
						</Link>
					);
				})}
			</nav>
			<div className="mt-auto">
				<ThemeToggle />
			</div>
		</div>
	);
};

export default SideMenu;
