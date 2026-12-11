import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductDetailClient from "@/components/ProductDetailClient";
import products from "@/data/products";

export async function generateStaticParams() {
  return products.map((product) => ({
    id: String(product.id),
  }));
}

export default async function ProductDetailPage({ params }) {
  const resolvedParams = await params;
  const rawId = Array.isArray(resolvedParams.id) ? resolvedParams.id[0] : resolvedParams.id;
  const product = products.find((item) => String(item.id) === rawId);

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

  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <ProductDetailClient key={product.id} product={product} />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
