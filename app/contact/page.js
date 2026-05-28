"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <section className="pt-28 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-xl shadow-black/30">
            <p className="text-sm uppercase tracking-[0.3em] text-purple-400">Contact</p>
            <h1 className="mt-4 text-4xl font-bold">Get in touch</h1>
            <p className="mt-4 text-gray-300">Have a question or need help? Send us a message and we'll reply within 24 hours.</p>
            <form className="mt-8 grid gap-6">
              <label className="block text-sm text-gray-200">
                Your name
                <input className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
              </label>
              <label className="block text-sm text-gray-200">
                Email
                <input type="email" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
              </label>
              <label className="block text-sm text-gray-200">
                Message
                <textarea rows="6" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-purple-400" />
              </label>
              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600">
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
