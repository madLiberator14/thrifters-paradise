"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Thrifters<span className="text-white">Paradise</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-purple-400 transition">Home</Link>
            <Link href="/shop" className="hover:text-purple-400 transition">Shop</Link>
            <Link href="/new-arrivals" className="hover:text-purple-400 transition">New Arrivals</Link>
            <Link href="/contact" className="hover:text-purple-400 transition">Contact</Link>
            <Link href="/cart" className="hover:text-purple-400 transition">Cart</Link>
            <Link href="/admin" className="hover:text-purple-400 transition">Admin</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/cart" className="hidden md:inline-flex items-center gap-2 text-white/90 hover:text-purple-400 transition">
              <ShoppingBag size={20} /> Cart
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white/90">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/95 backdrop-blur-md"
        >
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link href="/" className="block py-2 hover:text-purple-400">Home</Link>
            <Link href="/shop" className="block py-2 hover:text-purple-400">Shop</Link>
            <Link href="/new-arrivals" className="block py-2 hover:text-purple-400">New Arrivals</Link>
            <Link href="/contact" className="block py-2 hover:text-purple-400">Contact</Link>
            <Link href="/cart" className="block py-2 hover:text-purple-400">Cart</Link>
            <Link href="/admin" className="block py-2 hover:text-purple-400">Admin</Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}