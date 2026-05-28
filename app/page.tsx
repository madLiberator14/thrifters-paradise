"use client";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import products from "@/data/products";

const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });
const FeaturedProducts = dynamic(() => import("@/components/FeaturedProducts"), { ssr: false });

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />
      <Hero />
      <FeaturedProducts products={products.slice(0, 3)} />
      <Footer />
    </main>
  );
}