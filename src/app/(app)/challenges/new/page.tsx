"use client";

import ChoiceGroup from "@/components/ChoiceGroup";
import Input from "@/components/Input";
import { MODE_LABELS, VISIBILITY_LABELS } from "@/helpers/labels";
import type { ChallengeMode, ChallengeVisibility } from "@/types";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Duration = "1month" | "3months" | "6months" | "1year";

interface Form {
	name: string;
	visibility: ChallengeVisibility;
	mode: ChallengeMode;
	duration: Duration;
	weekly_goal: number;
	min_duration: number;
}

const DURATION_LABELS: Record<Duration, string> = {
	"1month": "1 mês",
	"3months": "3 meses",
	"6months": "6 meses",
	"1year": "1 ano",
};

const STEP_TITLES = [
	"Configurações gerais",
	"Regras e duração",
	"Revisar e criar",
];

const toOptions = <T extends string>(labels: Record<T, string>) =>
	(Object.keys(labels) as T[]).map((value) => ({
		value,
		label: labels[value],
	}));

export default function Page() {
	const router = useRouter();
	const [step, setStep] = useState(0);
	const [form, setForm] = useState<Form>({
		name: "",
		visibility: "private",
		mode: "casual",
		duration: "1month",
		weekly_goal: 3,
		min_duration: 30,
	});

	const set = <K extends keyof Form>(key: K, value: Form[K]) =>
		setForm((prev) => ({ ...prev, [key]: value }));

	const handleCreate = () => {
		router.push("/challenges");
	};

	const summary = [
		["Nome", form.name || "Sem nome"],
		["Visibilidade", VISIBILITY_LABELS[form.visibility]],
		["Modo", MODE_LABELS[form.mode]],
		["Duração", DURATION_LABELS[form.duration]],
		...(form.mode === "casual"
			? [["Meta semanal", `${form.weekly_goal} atividades`]]
			: []),
		["Mínimo por atividade", `${form.min_duration} minutos`],
	];

	return (
		<div className="mx-auto max-w-xl">
			<Link
				href="/challenges"
				className="mb-2 inline-flex min-h-11 items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
			>
				<ChevronLeft size={18} aria-hidden="true" /> Cancelar
			</Link>
			<h1 className="text-title-sm md:text-title">Novo desafio</h1>
			<p className="mt-1 text-muted" aria-live="polite">
				Passo {step + 1} de {STEP_TITLES.length}: {STEP_TITLES[step]}
			</p>

			<div className="card mt-6 flex min-h-[380px] flex-col gap-6 p-5 md:p-6">
				{step === 0 && (
					<>
						<Input
							id="challenge-name"
							label="Nome do desafio"
							placeholder="Ex: Abril Chapado"
							className="!mb-0"
							value={form.name}
							onChange={(e) => set("name", e.target.value)}
						/>
						<ChoiceGroup
							legend="Visibilidade"
							options={toOptions(VISIBILITY_LABELS)}
							value={form.visibility}
							onChange={(v) => set("visibility", v)}
						/>
						<div>
							<ChoiceGroup
								legend="Modo"
								options={toOptions(MODE_LABELS)}
								value={form.mode}
								onChange={(v) => set("mode", v)}
							/>
							<p className="mt-2 text-sm text-muted">
								{form.mode === "casual"
									? "Foco em consistência. Meta semanal recorrente com streak semanal."
									: "Foco em volume. Sem meta semanal: acumule o máximo de pontos."}
							</p>
						</div>
					</>
				)}

				{step === 1 && (
					<>
						<ChoiceGroup
							legend="Duração"
							options={toOptions(DURATION_LABELS)}
							value={form.duration}
							onChange={(v) => set("duration", v)}
						/>
						{form.mode === "casual" && (
							<ChoiceGroup
								legend="Meta semanal (atividades)"
								options={[2, 3, 4, 5].map((n) => ({
									value: n,
									label: String(n),
								}))}
								value={form.weekly_goal}
								onChange={(v) => set("weekly_goal", v)}
							/>
						)}
						<ChoiceGroup
							legend="Duração mínima por atividade"
							options={[20, 30, 45, 60].map((n) => ({
								value: n,
								label: `${n} min`,
							}))}
							value={form.min_duration}
							onChange={(v) => set("min_duration", v)}
						/>
					</>
				)}

				{step === 2 && (
					<>
						<dl className="divide-y divide-line">
							{summary.map(([k, v]) => (
								<div key={k} className="flex justify-between gap-4 py-3">
									<dt className="text-muted">{k}</dt>
									<dd className="min-w-0 break-words text-right font-semibold">
										{v}
									</dd>
								</div>
							))}
						</dl>
						<p className="text-sm text-muted">
							Depois de criar, você poderá convidar amigos por @username ou
							link.
						</p>
					</>
				)}
			</div>

			<div className="mt-6 flex justify-end gap-3">
				{step > 0 && (
					<button
						type="button"
						onClick={() => setStep((s) => s - 1)}
						className="btn btn-outline"
					>
						Anterior
					</button>
				)}
				<button
					type="button"
					onClick={() => (step < 2 ? setStep((s) => s + 1) : handleCreate())}
					className="btn btn-primary"
				>
					{step < 2 ? "Continuar" : "Criar desafio"}
				</button>
			</div>
		</div>
	);
}
