"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import useCartStore from "@/store/cartStore";

export default function CartPage() {
	const items = useCartStore((state) => state.items);
	const removeItem = useCartStore((state) => state.removeItem);
	const updateQuantity = useCartStore((state) => state.updateQuantity);

	const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

	return (
		<main className="bg-black text-white min-h-screen">
			<Navbar />
			<section className="pt-28 pb-20 px-4">
				<div className="max-w-6xl mx-auto">
					<div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
						<div>
							<p className="text-sm uppercase tracking-[0.3em] text-purple-400">Shopping cart</p>
							<h1 className="mt-3 text-4xl font-bold">Your cart</h1>
						</div>
						<Link href="/shop" className="inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-purple-400">
							Continue shopping
						</Link>
					</div>

					{items.length === 0 ? (
						<div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center text-gray-300">
							Your cart is empty. Add some thrifted style from the shop.
						</div>
					) : (
						<div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
							<div className="space-y-6">
								{items.map((item) => (
									<div key={item.cartKey || `${item.id}:${item.selectedVariant?.id || item.id}`} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
										<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
											<div className="flex items-center gap-4">
												<div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-3xl"><Image src={item.selectedVariant?.image || item.image} alt={item.name} fill sizes="96px" className="object-cover" /></div>
												<div>
													<h2 className="text-xl font-semibold">{item.name}</h2>
													{item.selectedVariant?.label && <p className="text-sm text-gray-400">{item.selectedVariant.label}</p>}
													<p className="text-purple-300 mt-1">{item.priceText}</p>
												</div>
											</div>
											<div className="flex items-center gap-3">
												<button type="button" onClick={() => updateQuantity(item.cartKey, item.quantity - 1)} className="rounded-full border border-white/10 px-3 py-2 text-white/90 hover:border-purple-400">
													-
												</button>
												<span className="min-w-[2rem] text-center text-white">{item.quantity}</span>
												<button type="button" onClick={() => updateQuantity(item.cartKey, item.quantity + 1)} className="rounded-full border border-white/10 px-3 py-2 text-white/90 hover:border-purple-400">
													+
												</button>
											</div>
										</div>
										<div className="mt-4 flex items-center justify-between text-gray-300">
											<span>Subtotal</span>
											<span className="font-semibold">P{item.price * item.quantity}</span>
										</div>
										<button type="button" onClick={() => removeItem(item.cartKey)} className="mt-4 rounded-full bg-red-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600">
											Remove
										</button>
									</div>
								))}
							</div>
							<aside className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
								<h2 className="text-xl font-semibold">Order summary</h2>
								<div className="mt-6 space-y-4 text-gray-300">
									<div className="flex items-center justify-between">
										<span>Items</span>
										<span>{items.length}</span>
									</div>
									<div className="flex items-center justify-between">
										<span>Total</span>
										<span className="font-semibold">P{total}</span>
									</div>
								</div>
								<Link href="/checkout" className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600">
									Checkout
								</Link>
							</aside>
						</div>
					)}
				</div>
			</section>
			<Footer />
		</main>
	);
}
