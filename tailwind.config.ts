import type { Config } from "tailwindcss";

// Cores, tamanhos e cantos fora desta lista não existem de propósito:
// os valores saem de tokens.css, familia.css e do bloco :root de globals.css.
const config: Config = {
	content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
	// Mesma regra do tokens.css: escolha da pessoa (data-tema) ou tema do sistema
	darkMode: [
		"variant",
		[
			'@media (prefers-color-scheme: dark) { &:is(:root:not([data-tema="claro"]) *) }',
			'&:is([data-tema="escuro"] *)',
		],
	],
	theme: {
		colors: {
			transparent: "transparent",
			current: "currentColor",
			bg: "var(--ct-fundo)",
			surface: "var(--ct-superficie)",
			"surface-hover": "var(--ui-superficie-hover)",
			ink: "var(--ct-texto)",
			muted: "var(--ct-texto-suave)",
			line: "var(--ct-linha)",
			field: "var(--ct-borda-campo)",
			link: "var(--ct-link)",
			accent: "var(--ct-acao)",
			"accent-hover": "var(--ui-acao-hover)",
			"accent-soft": "var(--ct-destaque-suave)",
			"on-accent": "var(--ct-sobre-acao)",
			danger: "var(--ct-erro)",
			"danger-soft": "var(--ui-erro-suave)",
		},
		fontFamily: {
			sans: "var(--ct-fonte)",
			mono: "var(--ct-fonte-mono)",
		},
		fontSize: {
			xs: ["0.8125rem", "1.4"],
			sm: ["var(--ct-texto-p)", "1.5"],
			base: ["var(--ct-texto-m)", "1.6"],
			lg: ["var(--ct-texto-g)", "1.3"],
			"title-sm": ["var(--ct-titulo-p)", "1.25"],
			title: ["var(--ct-titulo-m)", "1.15"],
			"title-lg": ["var(--ct-titulo-g)", "1.1"],
		},
		borderRadius: {
			none: "0",
			sm: "var(--ct-raio-p)",
			md: "var(--ct-raio-m)",
			lg: "var(--ct-raio-g)",
			full: "9999px",
		},
		boxShadow: { overlay: "var(--ui-sombra)" },
		zIndex: { nav: "10", skip: "20" },
		extend: {
			transitionDuration: { DEFAULT: "var(--ui-duracao)" },
			width: { sidebar: "var(--ui-menu)" },
		},
	},
	plugins: [],
};
export default config;
