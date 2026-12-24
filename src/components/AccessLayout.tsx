interface AccessLayoutProps {
	title: string;
	subtitle: string;
	children: React.ReactNode;
}

export default function AccessLayout({
	title,
	subtitle,
	children,
}: AccessLayoutProps) {
	return (
		<div className="card mx-auto w-full max-w-[440px] p-6 md:p-8">
			<h1 className="text-title-sm">{title}</h1>
			<p className="mb-6 mt-1 text-muted">{subtitle}</p>
			{children}
		</div>
	);
}
