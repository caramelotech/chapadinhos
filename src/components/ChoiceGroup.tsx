import clsx from "clsx";
import { useId } from "react";

interface ChoiceGroupProps<T extends string | number> {
	legend: string;
	options: { value: T; label: string }[];
	value: T;
	onChange: (value: T) => void;
}

export default function ChoiceGroup<T extends string | number>({
	legend,
	options,
	value,
	onChange,
}: ChoiceGroupProps<T>) {
	const name = useId();

	return (
		<fieldset>
			<legend className="mb-2 font-semibold">{legend}</legend>
			<div className="flex flex-wrap gap-2">
				{options.map((o) => (
					<label
						key={o.value}
						className={clsx(
							"flex min-h-11 flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-md border px-3 tabular-nums transition-colors",
							"has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-link",
							o.value === value
								? "border-link bg-accent-soft font-semibold text-link"
								: "border-field hover:bg-surface-hover"
						)}
					>
						<input
							type="radio"
							name={name}
							checked={o.value === value}
							onChange={() => onChange(o.value)}
							className="sr-only"
						/>
						{o.label}
					</label>
				))}
			</div>
		</fieldset>
	);
}
