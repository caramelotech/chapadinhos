"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RegisterButton from "./RegisterButton";
import { NAV_ITEMS, isActive } from "./navItems";

export default function BottomNav() {
	const pathname = usePathname();

	return (
		<nav
			aria-label="Principal"
			className="fixed inset-x-0 bottom-0 z-nav flex items-center border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] pr-4 md:hidden"
		>
			{NAV_ITEMS.map(({ href, label, Icon }) => {
				const active = isActive(pathname, href);
				return (
					<Link
						key={href}
						href={href}
						aria-current={active ? "page" : undefined}
						className={clsx(
							"flex h-16 flex-1 flex-col items-center justify-center gap-1 text-xs transition-colors",
							active ? "font-semibold text-link" : "text-muted"
						)}
					>
						<Icon size={22} aria-hidden="true" />
						{label}
					</Link>
				);
			})}
			<RegisterButton compact />
		</nav>
	);
}
