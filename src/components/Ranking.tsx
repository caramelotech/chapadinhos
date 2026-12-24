import { weeks } from "@/helpers/labels";
import type { LeaderboardEntry } from "@/types";
import clsx from "clsx";
import Avatar from "./Avatar";

export default function Ranking({ entries }: { entries: LeaderboardEntry[] }) {
	return (
		<ol className="card divide-y divide-line overflow-hidden">
			{entries.map((entry) => (
				<li
					key={entry.rank}
					className={clsx(
						"flex items-center gap-3 px-4 py-3",
						entry.isMe && "bg-accent-soft"
					)}
				>
					<span className="w-5 flex-shrink-0 text-center font-bold tabular-nums">
						{entry.rank}
					</span>
					<Avatar name={entry.user.name} size={36} />
					<div className="min-w-0 flex-1">
						<p className="truncate font-semibold">
							{entry.user.name}
							{entry.isMe && <span className="text-link"> (você)</span>}
						</p>
						<p className="text-sm text-muted">Streak: {weeks(entry.streak)}</p>
					</div>
					<p className="whitespace-nowrap text-sm text-muted">
						<span className="text-lg font-bold tabular-nums text-ink">
							{entry.points}
						</span>{" "}
						{entry.points === 1 ? "ponto" : "pontos"}
					</p>
				</li>
			))}
		</ol>
	);
}
