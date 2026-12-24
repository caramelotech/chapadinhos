import { House, Trophy, User } from "lucide-react";

export const NAV_ITEMS = [
	{ href: "/dashboard", label: "Início", Icon: House },
	{ href: "/challenges", label: "Desafios", Icon: Trophy },
	{ href: "/profile", label: "Perfil", Icon: User },
];

export const isActive = (pathname: string, href: string) =>
	pathname === href || pathname.startsWith(`${href}/`);
