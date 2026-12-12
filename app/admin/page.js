"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AdminPage() {
	const router = useRouter();
	const [orders, setOrders] = useState([]);
	const [messages, setMessages] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		Promise.all(["/api/orders", "/api/contact"].map(async (url) => {
			const response = await fetch(url);
			const result = await response.json();
			if (!response.ok) throw new Error(result.error || "Could not load dashboard data");
			return result;
		}))
			.then(([orderResults, messageResults]) => {
				setOrders(orderResults);
				setMessages(messageResults);
			})
			.catch((requestError) => setError(requestError.message))
			.finally(() => setLoading(false));
	}, []);

	async function handleLogout() {
		await fetch("/api/admin/logout", { method: "POST" });
		router.push("/admin/login");
		router.refresh();
	}

	return (
		<main className="bg-black text-white min-h-screen">
			<Navbar />
			<section className="pt-28 pb-20 px-4">
				<div className="max-w-6xl mx-auto">
					<div className="flex items-center justify-between gap-4">
						<div>
							<p className="text-sm uppercase tracking-[0.3em] text-purple-400">Admin</p>
							<h1 className="mt-4 text-5xl font-bold">Store dashboard</h1>
						</div>
						<button type="button" onClick={handleLogout} className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold hover:border-purple-400">Sign out</button>
					</div>
					{loading ? (
						<p className="mt-10 text-gray-400">Loading dashboard...</p>
					) : error ? (
						<p role="alert" className="mt-10 text-red-300">{error}</p>
					) : (
						<div className="mt-10 space-y-12">
							<section aria-labelledby="orders-heading">
								<h2 id="orders-heading" className="text-2xl font-semibold">Orders</h2>
								{orders.length === 0 ? (
									<p className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-300">No orders yet.</p>
								) : (
									<div className="mt-6 grid gap-6">
										{orders.map((order) => (
											<article key={order.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
												<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
													<h3 className="text-xl font-semibold">{order.id}</h3>
													<span className="text-sm text-purple-300">P{order.total}</span>
												</div>
												<p className="mt-3 text-gray-300">{order.customer.fullName} · {order.customer.email} · {order.customer.phone}</p>
												<p className="mt-1 text-sm text-gray-400">{order.customer.address}, {order.customer.city}</p>
												<ul className="mt-4 space-y-1 text-sm text-gray-300">
													{order.items.map((item) => <li key={item.cartKey}>{item.quantity} × {item.name}{item.variant ? ` — ${item.variant}` : ""}</li>)}
												</ul>
											</article>
										))}
									</div>
								)}
							</section>
							<section aria-labelledby="messages-heading">
								<h2 id="messages-heading" className="text-2xl font-semibold">Contact messages</h2>
								{messages.length === 0 ? (
									<p className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-300">No contact messages yet.</p>
								) : (
									<div className="mt-6 grid gap-6">
										{messages.map((message) => (
											<article key={message.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
												<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
													<h3 className="text-lg font-semibold">{message.name}</h3>
													<a className="text-sm text-purple-300 hover:text-purple-200" href={`mailto:${message.email}`}>{message.email}</a>
												</div>
												<p className="mt-4 whitespace-pre-wrap text-gray-300">{message.message}</p>
												<p className="mt-4 text-xs text-gray-500">{new Date(message.createdAt).toLocaleString()}</p>
											</article>
										))}
									</div>
								)}
							</section>
						</div>
					)}
				</div>
			</section>
			<Footer />
		</main>
	);
}
