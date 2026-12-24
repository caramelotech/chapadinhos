interface AvatarProps {
	name: string;
	size?: number;
}

export default function Avatar({ name, size = 40 }: AvatarProps) {
	const initials = name
		.split(" ")
		.map((w) => w[0])
		.join("")
		.slice(0, 2)
		.toUpperCase();

	return (
		<div
			aria-hidden="true"
			className="flex flex-shrink-0 items-center justify-center rounded-full bg-line font-semibold"
			style={{ width: size, height: size, fontSize: size * 0.36 }}
		>
			{initials}
		</div>
	);
}
