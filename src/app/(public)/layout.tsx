import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";

export default function Layout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-4 md:px-8">
			<header className="flex h-16 items-center justify-between">
				<Logo />
				<ThemeToggle />
			</header>
			<main className="flex flex-1 flex-col justify-center py-8">
				{children}
			</main>
			<Footer />
		</div>
	);
}
