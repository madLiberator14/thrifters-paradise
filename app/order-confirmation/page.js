import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function OrderConfirmationPage() {
	return (
		<main className="bg-black text-white min-h-screen">
			<Navbar />
			<section className="pt-28 pb-20 px-4">
				<div className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-white/5 p-10 shadow-xl shadow-black/30 text-center">
					<p className="text-sm uppercase tracking-[0.3em] text-purple-400">Order confirmed</p>
					<h1 className="mt-4 text-5xl font-bold">Thank you for your purchase</h1>
					<p className="mt-6 text-gray-300 leading-relaxed">
						Your order is on its way. We’ll send a confirmation email with tracking details shortly.
					</p>
					<div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
						<Link href="/shop" className="inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600">
							Continue shopping
						</Link>
						<Link href="/" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-purple-400">
							Back to home
						</Link>
					</div>
				</div>
			</section>
			<Footer />
		</main>
	);
}
