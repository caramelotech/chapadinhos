"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
	const root = document.documentElement;
	const isDark = root.dataset.tema
		? root.dataset.tema === "escuro"
		: matchMedia("(prefers-color-scheme: dark)").matches;
	root.dataset.tema = isDark ? "claro" : "escuro";
	try {
		localStorage.setItem("ct-tema", root.dataset.tema);
	} catch {
		// Sem localStorage a troca vale só até recarregar a página
	}
}

export default function ThemeToggle() {
	return (
		<button
			type="button"
			onClick={toggleTheme}
			className="btn-icon"
			aria-label="Trocar entre tema claro e escuro"
			title="Trocar tema"
		>
			<Moon size={20} className="dark:hidden" aria-hidden="true" />
			<Sun size={20} className="hidden dark:block" aria-hidden="true" />
		</button>
	);
}
