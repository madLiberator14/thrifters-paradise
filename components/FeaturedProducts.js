"use client";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { getPriceLabel } from "@/lib/site";

/** @param {{ products: import("@/data/products").Product[] }} props */
export default function FeaturedProducts({ products }) {
  const reduce = useReducedMotion();
  if (!products.length) return null;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" aria-labelledby="featured-heading">
      <div className="mb-12 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-purple-400">Curated selection</p>
        <h2 id="featured-heading" className="text-4xl font-bold mt-4">
          <span aria-hidden="true">🔥 </span>Featured Drops
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <motion.article
            key={product.id}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-xl shadow-black/20 hover:shadow-purple-500/20 transition-shadow duration-300"
          >
            <div className="relative h-72 overflow-hidden bg-gray-950">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className={`object-cover ${product.sold ? "opacity-60" : ""}`}
              />
              {product.sold && (
                <span className="absolute top-4 right-4 rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
                  SOLD
                </span>
              )}
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold">{product.name}</h3>
              <p className="text-purple-400 mt-3">{getPriceLabel(product)}</p>
              <p className="text-gray-300 mt-4 line-clamp-3">{product.description}</p>
              <Link
                href={`/product/${product.id}`}
                aria-label={`View ${product.name}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-300 hover:text-purple-100"
              >
                View product <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
