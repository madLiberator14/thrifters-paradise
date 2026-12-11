"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import useCartStore from "@/store/cartStore";
import { getPriceLabel } from "@/lib/site";

export default function ProductDetailClient({ product }) {
  const [activeVariantIndex, setActiveVariantIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const timer = useRef();
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Memoised so the fallback array keeps a stable identity between renders.
  const variants = useMemo(
    () =>
      product.variants?.length
        ? product.variants
        : [{ id: product.id, label: product.name, image: product.image }],
    [product]
  );

  const activeVariant = variants[activeVariantIndex] ?? variants[0];
  const hasMultiple = variants.length > 1;

  const step = (direction) =>
    setActiveVariantIndex((i) => (i + direction + variants.length) % variants.length);

  const handleAdd = () => {
    if (product.sold) return;
    addItem({ ...product, selectedVariant: activeVariant });
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  };

  const navBtn =
    "rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10";

  return (
    <section className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 grid gap-12 lg:grid-cols-[1.3fr_0.9fr] items-start">
        <div className="relative h-[360px] sm:h-[520px] rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-xl shadow-black/30">
          <Image
            src={activeVariant.image}
            alt={`${product.name} - ${activeVariant.label}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
          {product.sold && (
            <span className="absolute top-4 right-4 rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
              SOLD
            </span>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/20">
            {product.category && (
              <p className="text-sm uppercase tracking-[0.3em] text-purple-400 mb-2">{product.category}</p>
            )}
            <h1 className="text-4xl font-bold">{product.name}</h1>
            {hasMultiple && <p className="text-sm text-gray-400 mt-2">Variant: {activeVariant.label}</p>}
            <p className="text-2xl text-purple-300 mt-4">{getPriceLabel(product)}</p>
            <p className="mt-6 text-gray-300 leading-relaxed">{product.description}</p>

            {hasMultiple && (
              <div className="mt-8">
                <div className="flex items-center justify-between gap-3">
                  <button type="button" onClick={() => step(-1)} className={navBtn}>
                    Previous
                  </button>
                  <span className="text-sm text-gray-300" aria-live="polite">
                    {activeVariantIndex + 1} of {variants.length}
                  </span>
                  <button type="button" onClick={() => step(1)} className={navBtn}>
                    Next
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3" role="group" aria-label="Variants">
                  {variants.map((variant, index) => (
                    <button
                      key={variant.id ?? index}
                      type="button"
                      onClick={() => setActiveVariantIndex(index)}
                      aria-pressed={index === activeVariantIndex}
                      className={`rounded-2xl border px-3 py-2 text-sm transition ${
                        index === activeVariantIndex
                          ? "border-purple-300 bg-purple-500/10 text-white"
                          : "border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        {variant.color && (
                          <span
                            aria-hidden="true"
                            className="h-3 w-3 rounded-full border border-white/30"
                            style={{ backgroundColor: variant.color }}
                          />
                        )}
                        {variant.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleAdd}
              disabled={product.sold}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-600 disabled:cursor-not-allowed disabled:bg-gray-600 disabled:hover:bg-gray-600"
            >
              {product.sold ? "Sold out" : added ? "Added ✓" : "Add to cart"}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {added ? `${product.name} added to cart` : ""}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
