import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Logo({ className = "text-2xl" }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} home`}
      className={`font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent ${className}`}
    >
      Thrifters<span className="text-white">Paradise</span>
    </Link>
  );
}
