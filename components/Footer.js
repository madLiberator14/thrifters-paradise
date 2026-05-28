import { Star, Mail, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black/50 border-t border-white/10 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Thrifters Paradise</h3>
          <p className="text-gray-400">Sustainable fashion for the bold.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/shop">Shop All</Link></li>
            <li><Link href="/new-arrivals">New Arrivals</Link></li>
            <li><Link href="/cart">Cart</Link></li>
            <li><Link href="/admin">Admin</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-center gap-2"><Mail size={16} /> thriftersparadise24@gmail.com</li>
            <li className="flex items-center gap-2"><Phone size={16} /> +91 98765 43210</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <a href="https://instagram.com/thriftersparadise24" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-purple-400">
            <Star size={20} /> @thriftersparadise24
          </a>
        </div>
      </div>
      <div className="text-center text-gray-500 text-sm mt-8">© 2026 Thrifters Paradise. All rights reserved.</div>
    </footer>
  );
}