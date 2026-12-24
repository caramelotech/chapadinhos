import clsx from "clsx";
import type { InputHTMLAttributes } from "react";

interface InputProps
	extends Pick<
		InputHTMLAttributes<HTMLInputElement>,
		| "type"
		| "placeholder"
		| "value"
		| "onChange"
		| "name"
		| "id"
		| "autoComplete"
		| "required"
	> {
	label?: string;
	error?: string;
	className?: string;
}

const Input = ({
	type,
	placeholder,
	value,
	onChange,
	name,
	id,
	label,
	error,
	className,
	autoComplete,
	required,
}: InputProps) => {
	return (
		<div className={clsx("mb-4 flex flex-col gap-2", className)}>
			{label && (
				<label htmlFor={id} className="font-semibold">
					{label}
				</label>
			)}
			<input
				id={id}
				name={name}
				type={type}
				placeholder={placeholder}
				value={value}
				onChange={onChange}
				autoComplete={autoComplete}
				required={required}
				aria-invalid={error ? true : undefined}
				aria-describedby={error ? `${id}-error` : undefined}
				className="field"
			/>
			{error && (
				<p id={`${id}-error`} className="text-sm text-danger">
					{error}
				</p>
			)}
		</div>
	);
};

export default Input;
