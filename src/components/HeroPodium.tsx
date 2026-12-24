import { LEADERBOARD } from "@/data/mock";
import LogoMark from "./LogoMark";

// Posição de cada pessoa sobre os blocos do símbolo, na ordem do placar
const SPOTS = [
	"left-[31.5%] w-[37%] bottom-full",
	"left-0 w-[31%] bottom-[67.5%] pl-[9%]",
	"right-0 w-[29%] bottom-[42.5%] pr-[5%]",
];

export default function HeroPodium() {
	return (
		<figure className="mx-auto w-full max-w-md pt-20">
			<div className="relative">
				<LogoMark className="w-full text-accent" />
				<ol>
					{LEADERBOARD.slice(0, 3).map((e, i) => (
						<li
							key={e.user.username}
							className={`absolute pb-2 text-center leading-tight ${SPOTS[i]}`}
						>
							<span className="block font-semibold">
								{e.user.name.split(" ")[0]}
							</span>
							<span className="block whitespace-nowrap text-sm text-muted">
								{e.points} pontos
							</span>
						</li>
					))}
				</ol>
			</div>
			<figcaption className="mt-3 text-center text-sm text-muted">
				Exemplo de placar de um desafio
			</figcaption>
		</figure>
	);
}
