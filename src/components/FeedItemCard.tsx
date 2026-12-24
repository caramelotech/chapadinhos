"use client";

import { CURRENT_USER } from "@/data/mock";
import type { FeedItem } from "@/types";
import clsx from "clsx";
import { MessageCircle } from "lucide-react";
import { useId, useState } from "react";
import ActivityIcon from "./ActivityIcon";
import Avatar from "./Avatar";

interface Props {
	item: FeedItem;
}

export default function FeedItemCard({ item }: Props) {
	const [reactions, setReactions] = useState(item.reactions);
	const [comments, setComments] = useState(item.comments);
	const [showComments, setShowComments] = useState(false);
	const [comment, setComment] = useState("");
	const commentsId = useId();
	const isMe = item.user.username === CURRENT_USER.username;

	const toggleReaction = (i: number) => {
		setReactions((prev) =>
			prev.map((r, idx) =>
				idx === i
					? {
							...r,
							reacted: !r.reacted,
							count: r.reacted ? r.count - 1 : r.count + 1,
						}
					: r
			)
		);
	};

	const addComment = () => {
		if (!comment.trim()) return;
		setComments((prev) => [
			...prev,
			{ user: CURRENT_USER.username, text: comment, time: "agora" },
		]);
		setComment("");
	};

	return (
		<article className="card">
			<div className="p-4 pb-3 md:px-5">
				<div className="mb-4 flex items-center gap-3">
					<Avatar name={item.user.name} />
					<div className="min-w-0">
						<div className="flex items-center gap-2">
							<span className="truncate font-semibold">{item.user.name}</span>
							{isMe && <span className="tag tag-accent">você</span>}
						</div>
						<p className="truncate text-sm text-muted">
							@{item.user.username} · {item.time}
						</p>
					</div>
				</div>

				<h3 className="flex items-center gap-2 text-lg">
					<ActivityIcon type={item.activity_type} />
					{item.activity_type}
					<span className="ml-auto whitespace-nowrap text-base font-normal tabular-nums text-muted">
						{item.duration_minutes} min
					</span>
				</h3>
				{item.notes && <p className="mt-1">{item.notes}</p>}
			</div>

			<div className="flex items-center gap-2 px-4 pb-3 md:px-5">
				{reactions.map((r, i) => (
					<button
						key={r.emoji}
						type="button"
						aria-pressed={r.reacted}
						aria-label={`Reagir com ${r.emoji}, ${r.count}`}
						onClick={() => toggleReaction(i)}
						className={clsx(
							"flex min-h-11 items-center gap-1.5 rounded-md border px-3 text-sm font-semibold tabular-nums transition-colors",
							r.reacted
								? "border-link bg-accent-soft text-link"
								: "border-line text-muted hover:bg-surface-hover"
						)}
					>
						<span>{r.emoji}</span>
						<span>{r.count}</span>
					</button>
				))}
				<button
					type="button"
					aria-expanded={showComments}
					aria-controls={commentsId}
					aria-label={`Comentários, ${comments.length}`}
					onClick={() => setShowComments((v) => !v)}
					className="ml-auto flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-md px-3 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-ink"
				>
					<MessageCircle size={18} aria-hidden="true" />
					{comments.length > 0 && <span>{comments.length}</span>}
				</button>
			</div>

			{showComments && (
				<div id={commentsId} className="border-t border-line p-4 md:px-5">
					{comments.map((c, i) => (
						<p key={`${c.user}-${i}`} className="mb-3 break-words text-sm">
							<span className="font-semibold">@{c.user}</span> {c.text}
						</p>
					))}
					<form
						className="flex gap-2"
						onSubmit={(e) => {
							e.preventDefault();
							addComment();
						}}
					>
						<input
							className="field min-w-0"
							aria-label="Escreva um comentário"
							placeholder="Escreva um comentário"
							value={comment}
							onChange={(e) => setComment(e.target.value)}
						/>
						<button
							type="submit"
							className="btn btn-outline"
							disabled={!comment.trim()}
						>
							Comentar
						</button>
					</form>
				</div>
			)}
		</article>
	);
}
