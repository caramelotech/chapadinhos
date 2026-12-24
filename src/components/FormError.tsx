import { CircleAlert } from "lucide-react";

export default function FormError({ children }: { children: React.ReactNode }) {
	return (
		<p
			role="alert"
			className="mb-4 flex gap-2 rounded-md bg-danger-soft px-3 py-2 text-sm text-danger"
		>
			<CircleAlert
				size={18}
				className="mt-0.5 flex-shrink-0"
				aria-hidden="true"
			/>
			{children}
		</p>
	);
}
