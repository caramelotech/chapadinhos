import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import SideMenu from "@/components/SideMenu";
import ThemeToggle from "@/components/ThemeToggle";

export default function Layout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<div className="md:flex">
			<a
				href="#conteudo"
				className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-skip"
			>
				Pular para o conteúdo
			</a>
			<SideMenu />
			<div className="flex min-h-dvh min-w-0 flex-1 flex-col px-4 pb-24 md:px-8 md:pb-0 lg:px-12">
				<header className="flex h-14 items-center justify-between md:hidden">
					<Logo href="/dashboard" />
					<ThemeToggle />
				</header>
				<main
					id="conteudo"
					tabIndex={-1}
					className="mx-auto w-full max-w-5xl flex-1 py-4 outline-none md:py-8"
				>
					{children}
				</main>
				<div className="mx-auto w-full max-w-5xl">
					<Footer />
				</div>
			</div>
			<BottomNav />
		</div>
	);
}
