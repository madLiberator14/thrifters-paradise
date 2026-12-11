"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import useCartStore from "@/store/cartStore";

export default function CheckoutPage() {
	const [submitted, setSubmitted] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	const [orderId, setOrderId] = useState("");
	const items = useCartStore((state) => state.items);
	const clearCart = useCartStore((state) => state.clearCart);
	const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

	const handleSubmit = async (event) => {
		event.preventDefault();
		setSubmitting(true);
		setError("");
		const form = new FormData(event.currentTarget);

		try {
			const response = await fetch("/api/orders", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					customer: {
						fullName: form.get("fullName"),
						email: form.get("email"),
						address: form.get("address"),
						city: form.get("city"),
						phone: form.get("phone"),
					},
					items,
				}),
			});
			const result = await response.json();
			if (!response.ok) throw new Error(result.error || "Could not place order");
			setOrderId(result.id);
			clearCart();
			setSubmitted(true);
		} catch (requestError) {
			setError(requestError.message);
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<main className="bg-black text-white min-h-screen">
			<Navbar />
			<section className="pt-28 pb-20 px-4">
				<div className="max-w-5xl mx-auto">
					<div className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-xl shadow-black/30">
						<p className="text-sm uppercase tracking-[0.3em] text-purple-400">Checkout</p>
						<h1 className="mt-4 text-4xl font-bold">Complete your order</h1>
						{submitted ? (
							<div className="mt-10 space-y-6 text-gray-300">
								<p>Your order is confirmed. Thank you for shopping with Thrifters Paradise.</p>
								<p className="font-semibold text-white">Order reference: {orderId}</p>
								<Link href="/order-confirmation" className="inline-flex rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600">
									View order confirmation
								</Link>
							</div>
						) : (
							<div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
								<form onSubmit={handleSubmit} className="space-y-6">
									<div className="grid gap-6 sm:grid-cols-2">
										<label className="block text-sm text-gray-200">
											Full name
											<input name="fullName" required autoComplete="name" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
										</label>
										<label className="block text-sm text-gray-200">
											Email address
											<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
										</label>
									</div>
									<label className="block text-sm text-gray-200">
										Shipping address
										<input name="address" required autoComplete="street-address" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
									</label>
									<label className="block text-sm text-gray-200">
										City
										<input name="city" required autoComplete="address-level2" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
									</label>
									<label className="block text-sm text-gray-200">
										Phone
										<input name="phone" required autoComplete="tel" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
									</label>
									{error && <p role="alert" className="text-sm text-red-300">{error}</p>}
									<button type="submit" disabled={submitting || items.length === 0} className="inline-flex rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600 disabled:cursor-not-allowed disabled:bg-gray-700">
										{submitting ? "Placing order..." : "Place order"}
									</button>
								</form>
								<aside className="rounded-3xl border border-white/10 bg-black/80 p-6">
									<h2 className="text-xl font-semibold">Order summary</h2>
									<div className="mt-6 space-y-4 text-gray-300">
										<div className="flex items-center justify-between">
											<span>Items</span>
											<span>{items.length}</span>
										</div>
										<div className="flex items-center justify-between border-t border-white/10 pt-4">
											<span className="font-semibold">Total</span>
											<span className="font-semibold">P{total}</span>
										</div>
									</div>
								</aside>
							</div>
						)}
					</div>
				</div>
			</section>
			<Footer />
		</main>
	);
}
