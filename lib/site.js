// Single source of truth for site-wide constants (previously duplicated across components).

export const SITE = {
  name: "Thrifters Paradise",
  tagline: "Sustainable fashion for the bold.",
  email: "thriftersparadise24@gmail.com",
  phoneDisplay: "+91 98765 43210",
  phoneDigits: "919876543210", // used for wa.me links
  instagramHandle: "thriftersparadise24",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Cart" },
  { href: "/admin", label: "Admin" },
];

// Footer omits "Home" and keeps the rest.
export const FOOTER_LINKS = NAV_LINKS.filter((l) => l.href !== "/").map((l) =>
  l.href === "/shop" ? { ...l, label: "Shop All" } : l
);

/** Display price with a safe fallback chain: priceText -> formatted price -> "". */
export function getPriceLabel(product) {
  if (product?.priceText) return product.priceText;
  if (typeof product?.price === "number") return `P${product.price.toLocaleString("en-BW")}`;
  return product?.price ?? "";
}
