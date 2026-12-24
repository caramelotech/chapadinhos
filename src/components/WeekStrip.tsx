import type { WeekDay } from "@/types";
import clsx from "clsx";
import { Check } from "lucide-react";

export const DAY_NAMES = [
	"segunda",
	"terça",
	"quarta",
	"quinta",
	"sexta",
	"sábado",
	"domingo",
];

export default function WeekStrip({ days }: { days: WeekDay[] }) {
	return (
		<ol className="grid grid-cols-7 gap-1.5">
			{days.map((d, i) => (
				<li
					key={d.date}
					aria-current={d.today ? "date" : undefined}
					className={clsx(
						"flex flex-col items-center gap-1 rounded-md border py-2",
						d.done
							? "border-transparent bg-accent text-on-accent"
							: d.today
								? "border-2 border-link"
								: "border-line text-muted"
					)}
				>
					<span className="text-xs" aria-hidden="true">
						{d.day}
					</span>
					<span className="font-bold tabular-nums">{d.date}</span>
					<span className="grid h-4 place-items-center" aria-hidden="true">
						{d.done && <Check size={16} strokeWidth={3} />}
					</span>
					<span className="sr-only">
						{DAY_NAMES[i]}, {d.done ? "com atividade" : "sem atividade"}
					</span>
				</li>
			))}
		</ol>
	);
}
