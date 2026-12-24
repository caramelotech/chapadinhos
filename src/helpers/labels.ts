import type {
	ChallengeMode,
	ChallengeStatus,
	ChallengeVisibility,
} from "@/types";

export const STATUS_LABELS: Record<ChallengeStatus, string> = {
	draft: "Rascunho",
	active: "Ativo",
	finished: "Encerrado",
};

export const MODE_LABELS: Record<ChallengeMode, string> = {
	casual: "Casual",
	competitive: "Competitivo",
};

export const VISIBILITY_LABELS: Record<ChallengeVisibility, string> = {
	private: "Privado",
	public: "Público",
};

export const weeks = (n: number) => `${n} ${n === 1 ? "semana" : "semanas"}`;
