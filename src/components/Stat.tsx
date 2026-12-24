/** Um par rótulo/valor. Use dentro de <dl>. */
export default function Stat({
	label,
	children,
}: { label: string; children: React.ReactNode }) {
	return (
		<div>
			<dt className="text-sm text-muted">{label}</dt>
			<dd className="text-lg font-bold tabular-nums">{children}</dd>
		</div>
	);
}
