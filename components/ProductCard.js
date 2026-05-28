"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import useCartStore from "@/store/cartStore";

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-xl shadow-black/20 hover:shadow-purple-500/20 transition">
      <div className="relative h-80 overflow-hidden">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        {product.sold && (
          <span className="absolute top-4 left-4 rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
            SOLD
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        <p className="text-sm text-gray-400 mb-4">{product.category}</p>
        <p className="text-white/80 mb-6">{product.description}</p>
        <div className="flex items-center justify-between gap-4">
          <span className="text-2xl font-bold">{product.priceText}</span>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="inline-flex items-center gap-2 rounded-full bg-purple-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-600"
          >
            <ShoppingBag size={16} /> Add
          </button>
        </div>
        <Link
          href={`/product/${product.id}`}
          className="mt-6 inline-block text-sm font-semibold text-purple-300 hover:text-purple-100"
        >
          View details →
        </Link>
      </div>
    </div>
  );
}
