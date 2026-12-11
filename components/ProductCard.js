"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Check } from "lucide-react";
import useCartStore from "@/store/cartStore";
import { getPriceLabel } from "@/lib/site";

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleAdd = () => {
    if (product.sold) return;
    addItem(product);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-xl shadow-black/20 hover:shadow-purple-500/20 transition-shadow">
      <div className="relative h-80 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={`object-cover ${product.sold ? "opacity-60" : ""}`}
        />
        {product.sold && (
          <span className="absolute top-4 left-4 rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
            SOLD
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        {product.category && <p className="text-sm text-gray-400 mb-4">{product.category}</p>}
        <p className="text-white/80 mb-6 line-clamp-3">{product.description}</p>
        <div className="flex items-center justify-between gap-4">
          <span className="text-2xl font-bold">{getPriceLabel(product)}</span>
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.sold}
            aria-label={product.sold ? `${product.name} is sold out` : `Add ${product.name} to cart`}
            className="inline-flex items-center gap-2 rounded-full bg-purple-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-600 disabled:cursor-not-allowed disabled:bg-gray-600 disabled:hover:bg-gray-600"
          >
            {added ? <Check size={16} aria-hidden="true" /> : <ShoppingBag size={16} aria-hidden="true" />}
            {product.sold ? "Sold" : added ? "Added" : "Add"}
          </button>
        </div>
        <span className="sr-only" role="status" aria-live="polite">
          {added ? `${product.name} added to cart` : ""}
        </span>
        <Link
          href={`/product/${product.id}`}
          className="mt-6 inline-block text-sm font-semibold text-purple-300 hover:text-purple-100"
        >
          View details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
