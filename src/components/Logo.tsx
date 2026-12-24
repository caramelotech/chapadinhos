import Link from "next/link";
import LogoMark from "./LogoMark";

const Logo = ({ href = "/" }: { href?: string }) => {
	return (
		<Link
			href={href}
			className="inline-flex min-h-11 items-center gap-2.5 text-lg font-bold tracking-tight"
		>
			<LogoMark className="w-9 text-link" />
			Chapadinhos
		</Link>
	);
};

export default Logo;
