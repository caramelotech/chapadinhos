"use client";

import { ACTIVITY_TYPES, CHALLENGES } from "@/data/mock";
import { MODE_LABELS } from "@/helpers/labels";
import clsx from "clsx";
import { ChevronLeft, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ActivityIcon from "./ActivityIcon";
import ChoiceGroup from "./ChoiceGroup";

const CUSTOM = 0;
const DURATIONS = [
	...[20, 30, 45, 60, 90].map((n) => ({ value: n, label: String(n) })),
	{ value: CUSTOM, label: "Outro" },
];
const STEP_TITLES = ["Que atividade foi?", "Detalhes", "Aplicar a desafios"];

interface Props {
	challengeId?: string;
	onClose: () => void;
}

export default function LogActivityModal({ challengeId, onClose }: Props) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const [step, setStep] = useState(0);
	const [activityType, setActivityType] = useState("");
	const [duration, setDuration] = useState(30);
	const [customValue, setCustomValue] = useState("");
	const [notes, setNotes] = useState("");
	const [applyChallenges, setApplyChallenges] = useState<string[]>(
		challengeId ? [challengeId] : []
	);

	useEffect(() => {
		dialogRef.current?.showModal();
	}, []);

	const activeChallenges = CHALLENGES.filter((c) => c.status === "active");
	const isCustom = duration === CUSTOM;
	const effectiveDuration = isCustom ? Number(customValue) : duration;
	const canContinue = step !== 1 || effectiveDuration >= 1;

	const handleCustomChange = (v: string) => {
		if (/^\d{0,3}$/.test(v)) setCustomValue(v);
	};

	const toggleChallenge = (id: string) => {
		setApplyChallenges((prev) =>
			prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
		);
	};

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby="registrar-titulo"
			onClose={onClose}
			onMouseDown={(e) => {
				if (e.target === e.currentTarget) e.currentTarget.close();
			}}
			className="mx-0 mb-0 mt-auto max-h-[88dvh] w-full max-w-none rounded-t-lg border border-line bg-surface p-0 text-ink shadow-overlay md:m-auto md:max-w-2xl md:rounded-lg"
		>
			<div className="flex max-h-[88dvh] flex-col">
				<div className="flex flex-shrink-0 items-center gap-2 border-b border-line py-2 pl-5 pr-2">
					{step > 0 && (
						<button
							type="button"
							onClick={() => setStep((s) => s - 1)}
							className="btn-icon -ml-3"
							aria-label="Voltar"
						>
							<ChevronLeft size={20} aria-hidden="true" />
						</button>
					)}
					<h2 id="registrar-titulo" className="flex-1 text-lg">
						{STEP_TITLES[step]}
					</h2>
					<p className="text-sm tabular-nums text-muted">
						{step + 1} de {STEP_TITLES.length}
					</p>
					<button
						type="button"
						onClick={() => dialogRef.current?.close()}
						className="btn-icon"
						aria-label="Fechar"
					>
						<X size={20} aria-hidden="true" />
					</button>
				</div>

				<div className="flex-1 overflow-y-auto p-5">
					{step === 0 && (
						<div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 md:grid-cols-3">
							{ACTIVITY_TYPES.map((t) => (
								<button
									key={t}
									type="button"
									onClick={() => {
										setActivityType(t);
										setStep(1);
									}}
									className="flex min-h-14 items-center gap-3 rounded-md border border-line px-3 text-left text-sm font-semibold leading-tight transition-colors hover:border-link hover:bg-accent-soft"
								>
									<ActivityIcon type={t} />
									{t}
								</button>
							))}
						</div>
					)}

					{step === 1 && (
						<div className="flex flex-col gap-6">
							<div className="flex items-center gap-3">
								<ActivityIcon type={activityType} />
								<p className="text-lg font-bold">{activityType}</p>
								<button
									type="button"
									onClick={() => setStep(0)}
									className="link min-h-11 px-2 text-sm"
								>
									Mudar
								</button>
							</div>

							<div>
								<ChoiceGroup
									legend="Duração (minutos)"
									options={DURATIONS}
									value={duration}
									onChange={setDuration}
								/>
								{isCustom && (
									<input
										// biome-ignore lint/a11y/noAutofocus: o campo surge porque a pessoa escolheu "Outro"
										autoFocus
										inputMode="numeric"
										aria-label="Duração em minutos"
										value={customValue}
										onChange={(e) => handleCustomChange(e.target.value)}
										placeholder="Ex: 75"
										className="field mt-3"
									/>
								)}
							</div>

							<div>
								<label
									htmlFor="registrar-notas"
									className="mb-2 block font-semibold"
								>
									Notas (opcional)
								</label>
								<textarea
									id="registrar-notas"
									className="field block resize-none py-2"
									placeholder="Como foi o treino?"
									rows={3}
									value={notes}
									onChange={(e) => setNotes(e.target.value)}
								/>
							</div>
						</div>
					)}

					{step === 2 &&
						(activeChallenges.length > 0 ? (
							<fieldset>
								<legend className="mb-3 text-muted">
									Aplicar este registro a algum desafio ativo?
								</legend>
								<div className="flex flex-col gap-2">
									{activeChallenges.map((c) => {
										const selected = applyChallenges.includes(c.id);
										return (
											<label
												key={c.id}
												className={clsx(
													"flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition-colors",
													selected
														? "border-link bg-accent-soft"
														: "border-field hover:bg-surface-hover"
												)}
											>
												<input
													type="checkbox"
													checked={selected}
													onChange={() => toggleChallenge(c.id)}
													className="h-5 w-5 flex-shrink-0"
												/>
												<span className="min-w-0">
													<span className="block font-semibold">{c.name}</span>
													<span className="block text-sm text-muted">
														{MODE_LABELS[c.mode]} · {c.participants}{" "}
														participantes
													</span>
												</span>
											</label>
										);
									})}
								</div>
							</fieldset>
						) : (
							<p className="text-muted">Nenhum desafio ativo no momento.</p>
						))}
				</div>

				{step > 0 && (
					<div className="flex flex-shrink-0 items-center justify-between gap-4 border-t border-line px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
						<p className="min-w-0 truncate text-sm text-muted">
							{effectiveDuration > 0 &&
								`${effectiveDuration} min · ${activityType}`}
						</p>
						<button
							type="button"
							onClick={() =>
								step < 2 ? setStep((s) => s + 1) : dialogRef.current?.close()
							}
							disabled={!canContinue}
							className="btn btn-primary flex-shrink-0"
						>
							{step < 2 ? "Continuar" : "Registrar atividade"}
						</button>
					</div>
				)}
			</div>
		</dialog>
	);
}
