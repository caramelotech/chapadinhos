import EmptyState from "@/components/EmptyState";
import Stat from "@/components/Stat";
import StatusTag from "@/components/StatusTag";
import { CHALLENGES } from "@/data/mock";
import { MODE_LABELS, VISIBILITY_LABELS, weeks } from "@/helpers/labels";
import { Globe, Lock, Plus } from "lucide-react";
import Link from "next/link";

export default function Page() {
	const newChallenge = (
		<Link href="/challenges/new" className="btn btn-outline">
			<Plus size={20} aria-hidden="true" />
			Novo desafio
		</Link>
	);

	return (
		<>
			<div className="mb-6 flex items-center justify-between gap-4">
				<h1 className="text-title-sm md:text-title">Desafios</h1>
				{CHALLENGES.length > 0 && newChallenge}
			</div>

			{CHALLENGES.length === 0 ? (
				<EmptyState
					title="Nenhum desafio por aqui"
					text="Crie o primeiro e convide seus amigos."
				>
					{newChallenge}
				</EmptyState>
			) : (
				<ul className="grid gap-4 md:grid-cols-2">
					{CHALLENGES.map((c) => {
						const VisibilityIcon = c.visibility === "private" ? Lock : Globe;
						return (
							<li key={c.id}>
								<Link
									href={`/challenges/${c.id}`}
									className="card flex h-full flex-col p-5 transition-colors hover:border-field"
								>
									<div className="flex items-start justify-between gap-3">
										<h2 className="min-w-0 break-words text-lg">{c.name}</h2>
										<StatusTag status={c.status} />
									</div>
									<p className="mt-1 text-sm text-muted">
										<VisibilityIcon
											size={14}
											className="mr-1 inline align-[-2px]"
											aria-hidden="true"
										/>
										{VISIBILITY_LABELS[c.visibility]} · {MODE_LABELS[c.mode]} ·{" "}
										{c.participants} participantes
									</p>
									<p className="mb-5 mt-3">{c.description}</p>
									{c.status === "active" && (
										<dl className="mt-auto flex gap-8 border-t border-line pt-4">
											<Stat label="Seus pontos">{c.myPoints}</Stat>
											<Stat label="Streak">{weeks(c.myStreak)}</Stat>
										</dl>
									)}
								</Link>
							</li>
						);
					})}
				</ul>
			)}
		</>
	);
}
