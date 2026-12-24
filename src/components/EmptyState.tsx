interface EmptyStateProps {
	title: string;
	text: string;
	children?: React.ReactNode;
}

export default function EmptyState({ title, text, children }: EmptyStateProps) {
	return (
		<div className="card flex flex-col items-start gap-4 p-6">
			<div>
				<h2 className="text-lg">{title}</h2>
				<p className="mt-1 text-muted">{text}</p>
			</div>
			{children}
		</div>
	);
}
