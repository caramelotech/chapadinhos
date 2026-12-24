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
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	async function handleSignup() {
		setError(null);
		setLoading(true);
		const supabase = createClient();
		const { error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				data: { display_name: name },
			},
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
			title="Criar conta"
			subtitle="Registre atividades e desafie seus amigos."
		>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					handleSignup();
				}}
			>
				<Input
					id="name"
					name="name"
					type="text"
					label="Nome"
					placeholder="Seu nome"
					value={name}
					onChange={(e) => setName(e.target.value)}
					autoComplete="name"
					required
				/>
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
					autoComplete="new-password"
					required
				/>
				{error && <FormError>{error}</FormError>}
				<button
					type="submit"
					className="btn btn-primary w-full"
					disabled={loading}
				>
					{loading ? "Criando conta..." : "Criar conta"}
				</button>
				<p className="mt-6 text-center text-sm text-muted">
					Já tem conta?{" "}
					<Link href="/access" className="link">
						Fazer login
					</Link>
				</p>
			</form>
		</AccessLayout>
	);
}
