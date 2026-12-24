import { STATUS_LABELS } from "@/helpers/labels";
import type { ChallengeStatus } from "@/types";
import clsx from "clsx";

export default function StatusTag({ status }: { status: ChallengeStatus }) {
	return (
		<span className={clsx("tag", status === "active" && "tag-accent")}>
			{STATUS_LABELS[status]}
		</span>
	);
}
