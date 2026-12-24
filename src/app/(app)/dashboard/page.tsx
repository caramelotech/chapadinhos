import EmptyState from "@/components/EmptyState";
import FeedItemCard from "@/components/FeedItemCard";
import Stat from "@/components/Stat";
import WeekStrip from "@/components/WeekStrip";
import { CHALLENGES, CURRENT_USER, FEED, WEEK_CALENDAR } from "@/data/mock";
import { weeks } from "@/helpers/labels";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function Page() {
	const activeChallenge = CHALLENGES.find((c) => c.status === "active");
	const doneThisWeek = WEEK_CALENDAR.filter((d) => d.done).length;

	return (
		<>
			<h1 className="mb-6 text-title-sm md:text-title">
				Olá, {CURRENT_USER.name.split(" ")[0]}
			</h1>

			<div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
				<div className="lg:sticky lg:top-8 lg:order-2">
					{activeChallenge ? (
						<Link
							href={`/challenges/${activeChallenge.id}`}
							className="card block p-5 transition-colors hover:border-field"
						>
							<div className="mb-4 flex items-start justify-between gap-3">
								<div>
									<h2 className="text-lg">{activeChallenge.name}</h2>
									<p className="text-sm text-muted">Desafio ativo</p>
								</div>
								<ChevronRight
									size={20}
									className="mt-1 flex-shrink-0 text-muted"
									aria-hidden="true"
								/>
							</div>
							<WeekStrip days={WEEK_CALENDAR} />
							<dl className="mt-4 grid grid-cols-2 gap-4">
								<Stat label="Nesta semana">
									{doneThisWeek}{" "}
									{doneThisWeek === 1 ? "atividade" : "atividades"}
									{activeChallenge.weekly_goal_count && (
										<span className="block text-sm font-normal text-muted">
											Meta: {activeChallenge.weekly_goal_count}
										</span>
									)}
								</Stat>
								<Stat label="Streak">{weeks(activeChallenge.myStreak)}</Stat>
							</dl>
						</Link>
					) : (
						<EmptyState
							title="Nenhum desafio ativo"
							text="Entre em um desafio para ver seu progresso aqui."
						>
							<Link href="/challenges" className="btn btn-outline">
								Ver desafios
							</Link>
						</EmptyState>
					)}
				</div>

				<section aria-labelledby="feed">
					<h2 id="feed" className="mb-4 text-lg">
						Feed
					</h2>
					<div className="flex flex-col gap-4">
						{FEED.map((item) => (
							<FeedItemCard key={item.id} item={item} />
						))}
					</div>
				</section>
			</div>
		</>
	);
}
