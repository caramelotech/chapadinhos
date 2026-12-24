"use client";

import clsx from "clsx";
import { Check } from "lucide-react";
import { useState } from "react";
import { DAY_NAMES } from "./WeekStrip";

const GOAL = 3;

export default function WeekDemo() {
	const [done, setDone] = useState([0, 2]);
	const missing = GOAL - done.length;

	const toggle = (day: number) =>
		setDone((prev) =>
			prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
		);

	return (
		<div className="card p-5 md:p-6">
			<p className="mb-4 font-semibold">
				Marque os dias de treino. A meta deste exemplo é {GOAL}.
			</p>
			<div className="grid grid-cols-7 gap-1.5">
				{DAY_NAMES.map((name, i) => {
					const active = done.includes(i);
					return (
						<button
							key={name}
							type="button"
							aria-pressed={active}
							aria-label={name}
							onClick={() => toggle(i)}
							className={clsx(
								"flex min-h-16 flex-col items-center justify-center gap-1 rounded-md border text-sm font-semibold transition-colors",
								active
									? "border-transparent bg-accent text-on-accent hover:bg-accent-hover"
									: "border-field text-muted hover:bg-surface-hover"
							)}
						>
							{name[0].toUpperCase()}
							<span className="grid h-4 place-items-center">
								{active && (
									<Check size={16} strokeWidth={3} aria-hidden="true" />
								)}
							</span>
						</button>
					);
				})}
			</div>
			<p className="mt-4 min-h-12" aria-live="polite">
				{missing > 0 ? (
					<>
						{missing === 1 ? "Falta 1 treino" : `Faltam ${missing} treinos`}{" "}
						para fechar a semana.
					</>
				) : (
					<span className="font-semibold text-link">
						Semana fechada: mais 1 ponto, e o streak continua.
					</span>
				)}
			</p>
		</div>
	);
}
