"use client";

import AccessLayout from "@/components/AccessLayout";
import FormError from "@/components/FormError";
import Input from "@/components/Input";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Page() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	async function handleLogin() {
		setError(null);
		setLoading(true);
		const supabase = createClient();
		const { error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});
		if (error) {
			setError(error.message);
		} else {
			router.push("/dashboard");
			router.refresh();
		}
		setLoading(false);
	}

	return (
		<AccessLayout
			title="Entre na sua conta"
			subtitle="Veja seus desafios e o feed do grupo."
		>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					handleLogin();
				}}
			>
				<Input
					id="email"
					name="email"
					type="email"
					label="E-mail"
					placeholder="seu@email.com"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					autoComplete="email"
					required
				/>
				<Input
					id="password"
					name="password"
					type="password"
					label="Senha"
					placeholder="••••••••"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					autoComplete="current-password"
					required
				/>
				{error && <FormError>{error}</FormError>}
				<div className="mb-5 flex justify-end">
					<Link href="/" className="link text-sm">
						Esqueceu a senha?
					</Link>
				</div>
				<button
					type="submit"
					className="btn btn-primary w-full"
					disabled={loading}
				>
					{loading ? "Entrando..." : "Entrar"}
				</button>
				<p className="mt-6 text-center text-sm text-muted">
					Não tem conta?{" "}
					<Link href="/access/signup" className="link">
						Criar conta
					</Link>
				</p>
			</form>
		</AccessLayout>
	);
}
