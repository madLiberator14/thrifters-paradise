"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AdminLoginPage() {
	const router = useRouter();
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");

	async function handleSubmit(event) {
		event.preventDefault();
		setSubmitting(true);
		setError("");
		const form = new FormData(event.currentTarget);

		try {
			const response = await fetch("/api/admin/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
			});
			const result = await response.json();
			if (!response.ok) throw new Error(result.error || "Sign-in failed");
			router.push("/admin");
			router.refresh();
		} catch (requestError) {
			setError(requestError.message);
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<main className="bg-black text-white min-h-screen">
			<Navbar />
			<section className="pt-28 pb-20 px-4">
				<div className="max-w-3xl mx-auto">
					<div className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-xl shadow-black/30">
						<p className="text-sm uppercase tracking-[0.3em] text-purple-400">Administrator</p>
						<h1 className="mt-4 text-4xl font-bold">Admin Login</h1>
						<form onSubmit={handleSubmit} className="mt-10 grid gap-6">
							<label className="space-y-2 text-sm text-gray-200">
								Email address
								<input name="email" type="email" required autoComplete="username" placeholder="Administrator email" className="w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none transition focus:border-purple-400" />
							</label>
							<label className="space-y-2 text-sm text-gray-200">
								Password
								<input name="password" type="password" required autoComplete="current-password" className="w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none transition focus:border-purple-400" />
							</label>
							{error && <p role="alert" className="text-sm text-red-300">{error}</p>}
							<button type="submit" disabled={submitting} className="inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600 disabled:cursor-not-allowed disabled:bg-gray-700">
								{submitting ? "Signing in..." : "Sign in"}
							</button>
						</form>
						<p className="mt-6 text-sm text-gray-500">
							Not an admin? <Link href="/" className="text-purple-300 hover:text-white">Go back home</Link>
						</p>
					</div>
				</div>
			</section>
			<Footer />
		</main>
	);
}
