import {
	Activity,
	Bike,
	Dumbbell,
	Flower2,
	Footprints,
	HandFist,
	type LucideIcon,
	PersonStanding,
	Timer,
	Volleyball,
	Waves,
	Zap,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
	Musculação: Dumbbell,
	Corrida: Timer,
	Caminhada: Footprints,
	Ciclismo: Bike,
	Natação: Waves,
	Pilates: PersonStanding,
	Yoga: Flower2,
	Funcional: Zap,
	"Artes Marciais": HandFist,
	"Esportes Coletivos": Volleyball,
};

export default function ActivityIcon({ type }: { type: string }) {
	const Icon = ICONS[type] ?? Activity;
	return (
		<Icon size={24} className="flex-shrink-0 text-link" aria-hidden="true" />
	);
}
