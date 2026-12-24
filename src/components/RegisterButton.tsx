"use client";

import { useLogActivity } from "@/lib/query-client";
import clsx from "clsx";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";

/** Ação principal do app. Cede o destaque onde a tela já tem um botão principal. */
export default function RegisterButton({ compact }: { compact?: boolean }) {
	const { openLogActivity } = useLogActivity();
	const quiet = usePathname() === "/challenges/new";

	return (
		<button
			type="button"
			onClick={() => openLogActivity()}
			aria-label={compact ? "Registrar atividade" : undefined}
			className={clsx(
				"btn",
				quiet ? "btn-outline" : "btn-primary",
				compact ? "w-14 px-0" : "w-full"
			)}
		>
			<Plus size={20} aria-hidden="true" />
			{!compact && "Registrar atividade"}
		</button>
	);
}
