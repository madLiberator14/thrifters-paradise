"use client";
import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import useCartStore from "@/store/cartStore";
import products from "@/data/products";

export default function ProductDetailPage({ params }) {
  const { id } = params;
  const product = products.find((item) => item.id === Number(id));
  const [activeVariantIndex, setActiveVariantIndex] = React.useState(0);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    return (
      <main className="bg-black text-white min-h-screen">
        <Navbar />
        <section className="pt-28 px-4">
          <div className="max-w-4xl mx-auto text-center py-24">
            <h1 className="text-3xl font-bold">Product not found</h1>
            <p className="mt-4 text-gray-400">This item is unavailable right now.</p>
            <Link href="/shop" className="mt-6 inline-flex text-purple-300 hover:text-purple-100">
              Back to shop
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const variants = product.variants || [{ id: product.id, label: product.name, image: product.image }];
  const activeVariant = variants[activeVariantIndex];

  const handleVariantChange = (direction) => {
    setActiveVariantIndex((current) => {
      const next = current + direction;
      if (next < 0) return variants.length - 1;
      if (next >= variants.length) return 0;
      return next;
    });
  };

  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <section className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 grid gap-12 lg:grid-cols-[1.3fr_0.9fr] items-start">
          <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-xl shadow-black/30">
            <img src={activeVariant.image} alt={`${product.name} - ${activeVariant.label}`} className="w-full h-[520px] object-cover" />
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/20">
              <p className="text-sm uppercase tracking-[0.3em] text-purple-400 mb-2">{product.category}</p>
              <h1 className="text-4xl font-bold">{product.name}</h1>
              <p className="text-sm text-gray-400 mb-4">Variant: {activeVariant.label}</p>
              <p className="text-2xl text-purple-300 mt-4">{product.priceText}</p>
              <p className="mt-6 text-gray-300 leading-relaxed">{product.description}</p>
              {variants.length > 1 && (
                <div className="mt-8">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleVariantChange(-1)}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-gray-300">
                      {activeVariantIndex + 1} of {variants.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleVariantChange(1)}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      Next
                    </button>
                  </div>
                  <div className="mt-4 grid grid-cols-4 gap-3">
                    {variants.map((variant, index) => (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setActiveVariantIndex(index)}
                        className={`rounded-2xl border px-3 py-2 text-sm transition ${
                          index === activeVariantIndex
                            ? "border-purple-300 bg-purple-500/10 text-white"
                            : "border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
                        }`}
                      >
                        {variant.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <button
                type="button"
                onClick={() => addItem({ ...product, selectedVariant: activeVariant })}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600"
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
