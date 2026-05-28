"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AdminLoginPage() {
	return (
		<main className="bg-black text-white min-h-screen">
			<Navbar />
			<section className="pt-28 pb-20 px-4">
				<div className="max-w-3xl mx-auto">
					<div className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-xl shadow-black/30">
						<p className="text-sm uppercase tracking-[0.3em] text-purple-400">Administrator</p>
						<h1 className="mt-4 text-4xl font-bold">Admin Login</h1>
						<p className="mt-4 text-gray-300">Enter your credentials to access the admin area.</p>
						<form className="mt-10 grid gap-6">
							<label className="space-y-2 text-sm text-gray-200">
								Email address
								<input type="email" placeholder="admin@thrifters.com" className="w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none transition focus:border-purple-400" />
							</label>
							<label className="space-y-2 text-sm text-gray-200">
								Password
								<input type="password" placeholder="••••••••" className="w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none transition focus:border-purple-400" />
							</label>
							<button type="submit" className="inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600">
								Sign in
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
