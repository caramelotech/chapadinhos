import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { ReactQueryProvider } from "@/lib/query-client";

const plexSans = IBM_Plex_Sans({
	subsets: ["latin"],
	weight: ["400", "600", "700"],
	variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
	subsets: ["latin"],
	weight: ["400", "500"],
	variable: "--font-plex-mono",
});

// Roda antes da primeira pintura para a página não piscar no tema errado
const THEME_SCRIPT = `try{var t=localStorage.getItem("ct-tema");if(t==="claro"||t==="escuro")document.documentElement.dataset.tema=t}catch{}`;

export const metadata: Metadata = {
	title: "Chapadinhos",
	description: "Desafios de atividade física entre amigos",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="pt-BR"
			data-projeto="chapadinhos"
			suppressHydrationWarning
			className={`${plexSans.variable} ${plexMono.variable}`}
		>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: texto fixo, sem dado externo */}
				<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
			</head>
			<body>
				<ReactQueryProvider>{children}</ReactQueryProvider>
			</body>
		</html>
	);
}
