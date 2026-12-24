"use client";

import ActivityIcon from "@/components/ActivityIcon";
import Avatar from "@/components/Avatar";
import FormError from "@/components/FormError";
import Stat from "@/components/Stat";
import { CURRENT_USER } from "@/data/mock";
import { weeks } from "@/helpers/labels";
import { createClient } from "@/lib/supabase/client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const RECENT_ACTIVITIES = [
	{ type: "Funcional", duration: 50, date: "26/04" },
	{ type: "Musculação", duration: 60, date: "24/04" },
	{ type: "Corrida", duration: 35, date: "22/04" },
	{ type: "Caminhada", duration: 45, date: "21/04" },
];

export default function Page() {
	const router = useRouter();

	const [error, setError] = useState(false);
	const [loading, setLoading] = useState(false);

	const handleLogout = async () => {
		setError(false);
		setLoading(true);
		// "local" encerra só este aparelho; o padrão do Supabase encerra todos
		const { error } = await createClient().auth.signOut({ scope: "local" });
		if (error) {
			setError(true);
			setLoading(false);
			return;
		}
		router.push("/");
		router.refresh();
	};

	return (
		<div className="max-w-2xl">
			<header className="flex items-center gap-4">
				<Avatar name={CURRENT_USER.name} size={72} />
				<div className="min-w-0">
					<h1 className="text-title-sm md:text-title">{CURRENT_USER.name}</h1>
					<p className="text-sm text-muted">@{CURRENT_USER.username}</p>
				</div>
			</header>
			<p className="mt-4">{CURRENT_USER.bio}</p>

			<dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-4">
				<Stat label="Atividades">{CURRENT_USER.totalActivities}</Stat>
				<Stat label="Streak atual">{weeks(CURRENT_USER.streak)}</Stat>
				<Stat label="Desafios">2</Stat>
			</dl>

			<section className="mt-10" aria-labelledby="historico">
				<h2 id="historico" className="mb-4 text-lg">
					Histórico recente
				</h2>
				<ul className="card divide-y divide-line">
					{RECENT_ACTIVITIES.map((a) => (
						<li key={a.date} className="flex items-center gap-4 px-4 py-3">
							<ActivityIcon type={a.type} />
							<div className="min-w-0 flex-1">
								<p className="font-semibold">{a.type}</p>
								<p className="text-sm tabular-nums text-muted">
									{a.duration} min
								</p>
							</div>
							<span className="text-sm tabular-nums text-muted">{a.date}</span>
						</li>
					))}
				</ul>
			</section>

			<div className="mt-10">
				{error && (
					<FormError>
						Não deu para sair da conta. Confira sua conexão e tente de novo.
					</FormError>
				)}
				<button
					type="button"
					onClick={handleLogout}
					className="btn btn-outline"
					disabled={loading}
				>
					<LogOut size={18} aria-hidden="true" />
					{loading ? "Saindo..." : "Sair da conta"}
				</button>
			</div>
		</div>
	);
}
