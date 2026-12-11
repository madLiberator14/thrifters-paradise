"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [submitting, setSubmitting] = React.useState(false);
  const [status, setStatus] = React.useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");
    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: form.get("message"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not send message");
      event.currentTarget.reset();
      setStatus("Message sent. We’ll get back to you soon.");
    } catch (error) {
      setStatus(error.message);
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
            <p className="text-sm uppercase tracking-[0.3em] text-purple-400">Contact</p>
            <h1 className="mt-4 text-4xl font-bold">Get in touch</h1>
            <p className="mt-4 text-gray-300">Have a question or need help? Send us a message and we&apos;ll reply within 24 hours.</p>
            <form className="mt-8 grid gap-6" onSubmit={handleSubmit}>
              <label className="block text-sm text-gray-200">
                Your name
                <input name="name" required autoComplete="name" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
              </label>
              <label className="block text-sm text-gray-200">
                Email
                <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
              </label>
              <label className="block text-sm text-gray-200">
                Message
                <textarea name="message" rows="6" required minLength="10" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
              </label>
              {status && <p role="status" className="text-sm text-gray-300">{status}</p>}
              <button type="submit" disabled={submitting} className="inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600 disabled:cursor-not-allowed disabled:bg-gray-700">
                {submitting ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
