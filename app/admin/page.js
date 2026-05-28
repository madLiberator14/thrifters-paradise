"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AdminPage() {
	return (
		<main className="bg-black text-white min-h-screen">
			<Navbar />
			<section className="pt-28 pb-20 px-4">
				<div className="max-w-5xl mx-auto">
					<div className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-xl shadow-black/30">
						<p className="text-sm uppercase tracking-[0.3em] text-purple-400">Admin</p>
						<h1 className="mt-4 text-5xl font-bold">Admin dashboard</h1>
						<p className="mt-6 text-gray-300 leading-relaxed">
							Manage products, orders, and customer activity in one place.
						</p>
						<div className="mt-10 flex flex-col gap-4 md:flex-row">
							<Link href="/admin/login" className="inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600">
								Sign in to admin
							</Link>
							<Link href="/shop" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-purple-400">
								View storefront
							</Link>
						</div>
					</div>
				</div>
			</section>
			<Footer />
		</main>
	);
}
