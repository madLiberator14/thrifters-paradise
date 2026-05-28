import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import products from "@/data/products";

export default function ShopPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <section className="pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-purple-400">Shop Our Collection</p>
            <h1 className="mt-4 text-4xl font-bold">Pre-loved fashion you can wear every day.</h1>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
              Discover jackets, tees, pants, and hoodies curated for bold style and lower waste.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
