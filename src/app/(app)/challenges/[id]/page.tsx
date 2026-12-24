"use client";

import EmptyState from "@/components/EmptyState";
import FeedItemCard from "@/components/FeedItemCard";
import Ranking from "@/components/Ranking";
import Stat from "@/components/Stat";
import StatusTag from "@/components/StatusTag";
import { CHALLENGES, FEED, LEADERBOARD } from "@/data/mock";
import { MODE_LABELS, weeks } from "@/helpers/labels";
import { useLogActivity } from "@/lib/query-client";
import clsx from "clsx";
import { ChevronLeft, Plus } from "lucide-react";
import Link from "next/link";
import { use, useState } from "react";

const TABS = [
	{ id: "feed", label: "Feed" },
	{ id: "ranking", label: "Ranking" },
] as const;

export default function Page({ params }: { params: Promise<{ id: string }> }) {
	const { id } = use(params);
	const [tab, setTab] = useState<"feed" | "ranking">("feed");
	const { openLogActivity } = useLogActivity();

	const challenge = CHALLENGES.find((c) => c.id === id);

	if (!challenge) {
		return (
			<EmptyState
				title="Desafio não encontrado"
				text="Ele pode ter sido apagado, ou o link está incompleto."
			>
				<Link href="/challenges" className="btn btn-outline">
					Voltar aos desafios
				</Link>
			</EmptyState>
		);
	}

	const challengeFeed = FEED.filter((f) => f.challenge_id === id);

	// A data vem sem hora: em UTC ela não volta um dia no fuso do Brasil
	const endDate = new Date(challenge.end_date).toLocaleDateString("pt-BR", {
		day: "numeric",
		month: "short",
		timeZone: "UTC",
	});

	return (
		<>
			<Link
				href="/challenges"
				className="mb-2 inline-flex min-h-11 items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
			>
				<ChevronLeft size={18} aria-hidden="true" /> Desafios
			</Link>

			<header className="mb-8 flex flex-wrap items-start justify-between gap-4">
				<div className="min-w-0">
					<div className="flex flex-wrap items-center gap-3">
						<h1 className="text-title-sm md:text-title">{challenge.name}</h1>
						<StatusTag status={challenge.status} />
					</div>
					<p className="mt-1 text-sm text-muted">
						{MODE_LABELS[challenge.mode]} · {challenge.participants}{" "}
						participantes · até {endDate}
					</p>
					{challenge.description && (
						<p className="mt-3 max-w-[65ch]">{challenge.description}</p>
					)}
				</div>
				{challenge.status === "active" && (
					<button
						type="button"
						onClick={() => openLogActivity(challenge.id)}
						className="btn btn-outline"
					>
						<Plus size={20} aria-hidden="true" />
						Registrar neste desafio
					</button>
				)}
			</header>

			{challenge.status === "active" && (
				<dl className="mb-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-4">
					<Stat label="Seus pontos">{challenge.myPoints}</Stat>
					<Stat label="Streak">{weeks(challenge.myStreak)}</Stat>
					{challenge.mode === "casual" && challenge.weekly_goal_count && (
						<Stat label="Meta por semana">
							{challenge.weekly_goal_count} atividades
						</Stat>
					)}
				</dl>
			)}

			{/* No celular as seções viram abas. No desktop cabem lado a lado. */}
			<div className="mb-6 flex border-b border-line lg:hidden">
				{TABS.map((t) => (
					<button
						key={t.id}
						type="button"
						aria-pressed={tab === t.id}
						onClick={() => setTab(t.id)}
						className={clsx(
							"-mb-px min-h-11 flex-1 border-b-2 font-semibold transition-colors",
							tab === t.id
								? "border-link text-link"
								: "border-transparent text-muted hover:text-ink"
						)}
					>
						{t.label}
					</button>
				))}
			</div>

			<div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
				<section
					aria-labelledby="feed"
					className={clsx(tab !== "feed" && "max-lg:hidden")}
				>
					<h2 id="feed" className="mb-4 text-lg max-lg:sr-only">
						Feed
					</h2>
					{challengeFeed.length > 0 ? (
						<div className="flex flex-col gap-4">
							{challengeFeed.map((item) => (
								<FeedItemCard key={item.id} item={item} />
							))}
						</div>
					) : (
						<p className="text-muted">Nenhuma atividade registrada ainda.</p>
					)}
				</section>
				<section
					aria-labelledby="ranking"
					className={clsx(tab !== "ranking" && "max-lg:hidden")}
				>
					<h2 id="ranking" className="mb-4 text-lg max-lg:sr-only">
						Ranking
					</h2>
					<Ranking entries={LEADERBOARD} />
				</section>
			</div>
		</>
	);
}
