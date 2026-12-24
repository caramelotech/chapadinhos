import HeroPodium from "@/components/HeroPodium";
import WeekDemo from "@/components/WeekDemo";
import Link from "next/link";

const REPO_URL = "https://github.com/caramelotech/chapadinhos";

const STEPS = [
	{
		title: "Crie o desafio",
		text: "Dê um nome, escolha quanto tempo dura e quantos minutos um treino precisa ter para contar.",
	},
	{
		title: "Registre o que você fez",
		text: "Musculação, corrida, yoga, caminhada. Diga o que foi e por quanto tempo, e conte como foi se quiser.",
	},
	{
		title: "Acompanhe a turma",
		text: "O feed mostra o treino de cada pessoa, com reações e comentários. O ranking mostra quem está na frente.",
	},
];

export default function Home() {
	return (
		<div className="flex flex-col gap-20 md:gap-28">
			<section className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-8">
				<div>
					<h1 className="text-title-lg tracking-tight">
						Bora treinar em matilha?
					</h1>
					<p className="mt-4 max-w-[42ch] text-lg leading-normal text-muted">
						Crie um desafio com seus amigos, registre cada atividade e acompanhe
						o placar. Vale até caminhada.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<Link href="/access/signup" className="btn btn-primary">
							Criar conta
						</Link>
						<Link href="/access" className="btn btn-outline">
							Fazer login
						</Link>
					</div>
				</div>
				<HeroPodium />
			</section>

			<section aria-labelledby="como-funciona">
				<h2 id="como-funciona" className="text-title-sm md:text-title">
					Como funciona
				</h2>
				<ol className="mt-6 divide-y divide-line border-y border-line">
					{STEPS.map((s, i) => (
						<li
							key={s.title}
							className="grid grid-cols-[2rem_1fr] gap-x-3 gap-y-1 py-5 md:grid-cols-[2rem_1fr_1.4fr]"
						>
							<span
								aria-hidden="true"
								className="text-lg font-bold tabular-nums text-link"
							>
								{i + 1}
							</span>
							<h3 className="text-lg">{s.title}</h3>
							<p className="col-start-2 max-w-[60ch] text-muted md:col-start-3">
								{s.text}
							</p>
						</li>
					))}
				</ol>
			</section>

			<section
				aria-labelledby="ritmo"
				className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
			>
				<div>
					<h2 id="ritmo" className="text-title-sm md:text-title">
						O grupo escolhe o ritmo
					</h2>
					<h3 className="mt-6 text-lg">Casual</h3>
					<p className="mt-1 text-muted">
						Vocês combinam uma meta por semana. Quem cumpre ganha 1 ponto e
						mantém o streak, que é a sequência de semanas fechadas.
					</p>
					<h3 className="mt-5 text-lg">Competitivo</h3>
					<p className="mt-1 text-muted">
						Sem meta semanal. Cada atividade que segue as regras do desafio soma
						pontos.
					</p>
				</div>
				<WeekDemo />
			</section>

			<section aria-labelledby="construcao" className="card p-6 md:p-10">
				<h2 id="construcao" className="text-title-sm md:text-title">
					Ainda estamos construindo
				</h2>
				<p className="mt-3 max-w-[65ch] text-muted">
					A conta e o login já funcionam. Desafios, feed e ranking ainda mostram
					dados de exemplo. O código é aberto: se quiser ajudar, escolha uma
					issue, conte uma ideia ou corrija um texto. Corrigir uma vírgula
					também conta.
				</p>
				<a href={REPO_URL} className="btn btn-outline mt-6">
					Ver o projeto no GitHub
				</a>
			</section>
		</div>
	);
}
