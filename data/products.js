/**
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} name
 * @property {number} price
 * @property {string} priceText
 * @property {string} image
 * @property {string} category
 * @property {string} description
 * @property {boolean} sold
 * @property {number} stock
 * @property {{ id: string, label: string, image: string, color?: string }[]} variants
 */

/** @type {Product[]} */
const products = [
  {
    id: 1,
    name: "Chrome Hearts Matty Boy Chomper Socks",
    price: 100,
    priceText: "P100",
    image: "/socks1.jpeg",
    category: "Accessories",
    description: "Bold, statement socks with a rebellious edge, perfect for adding a touch of rock 'n' roll to any outfit.",
    sold: false,
    stock: 4,
    variants: [
      { id: "1a", label: "B/R", image: "/socks1.jpeg" },
      { id: "1b", label: "W/R", image: "/socks2.jpeg" },
      { id: "1c", label: "W/B", image: "/socks3.jpeg" },
      { id: "1d", label: "B/G", image: "/socks4.jpeg" },
    ],
  },
  {
    id: 2,
    name: "Kiwilanc slouchy beanie",
    price: 100,
    priceText: "P100",
    image: "/products/kiwilanc-grey-pink-beanie.jpg",
    category: "Accessories",
    description: "A soft Kiwilanc beanie with a stitched star logo, available in four colors.",
    sold: false,
    stock: 1,
    variants: [
      {
        id: "2a",
        label: "Grey / Pink",
        image: "/products/kiwilanc-grey-pink-beanie.jpg",
        color: "#9ca3af",
      },
      {
        id: "2b",
        label: "Navy / Blue",
        image: "/products/kiwilanc-navy-blue-beanie.jpg",
        color: "#1e3a8a",
      },
      {
        id: "2c",
        label: "Charcoal / Pink",
        image: "/products/kiwilanc-charcoal-pink-beanie.jpg",
        color: "#374151",
      },
      {
        id: "2d",
        label: "Black / Grey",
        image: "/products/kiwilanc-black-grey-beanie.jpg",
        color: "#111827",
      },
    ],
  },
  {
    id: 7,
    name: "West Coast Choppers Belt",
    price: 150,
    priceText: "P150",
    image: "/products/west-coast-choppers-leopard-belt.jpg",
    category: "Accessories",
    description: "A statement West Coast Choppers belt. Choose the leopard-print or black studded style.",
    sold: false,
    stock: 1,
    variants: [
      {
        id: "7a",
        label: "Leopard Print",
        image: "/products/west-coast-choppers-leopard-belt.jpg",
        color: "#8b5e3c",
      },
      {
        id: "7b",
        label: "Black Studded",
        image: "/products/west-coast-choppers-black-studded-belt.jpg",
        color: "#111827",
      },
    ],
  },
  {
    id: 9,
    name: "Pink Graphic Beanie",
    price: 120,
    priceText: "P120",
    image: "/products/pink-graphic-beanie.jpg",
    category: "Accessories",
    description: "A black knit beanie with a vivid pink graphic design.",
    sold: false,
    stock: 1,
    variants: [],
  },
  {
    id: 10,
    name: "Hello Kitty Belt",
    price: 150,
    priceText: "P150",
    image: "/products/hello-kitty-white-leopard-belt.jpg",
    category: "Accessories",
    description: "A statement Hello Kitty buckle belt. Choose from three printed styles.",
    sold: false,
    stock: 1,
    variants: [
      {
        id: "10a",
        label: "White Leopard",
        image: "/products/hello-kitty-white-leopard-belt.jpg",
        color: "#e5e7eb",
      },
      {
        id: "10b",
        label: "Brown Leopard",
        image: "/products/hello-kitty-brown-leopard-belt.jpg",
        color: "#8b5e3c",
      },
      {
        id: "10c",
        label: "Black",
        image: "/products/hello-kitty-black-belt.jpg",
        color: "#111827",
      },
    ],
  },
  {
    id: 13,
    name: "Porsche & Taycan Wallet",
    price: 150,
    priceText: "P150",
    image: "/products/porsche-911-white-wallet.jpg",
    category: "Accessories",
    description: "A printed car-design wallet. Choose a Porsche 911 or Taycan design.",
    sold: false,
    stock: 1,
    variants: [
      { id: "13a", label: "911 White", image: "/products/porsche-911-white-wallet.jpg" },
      { id: "13b", label: "Taycan Pink", image: "/products/taycan-pink-wallet.jpg" },
      { id: "13c", label: "Taycan Turbo Pink", image: "/products/taycan-turbo-pink-wallet.jpg" },
      { id: "13d", label: "911 Green", image: "/products/porsche-911-green-wallet.jpg" },
    ],
  },
  {
    id: 14,
    name: "One Piece Skull Pendant Necklace",
    price: 100,
    priceText: "P100",
    image: "/products/one-piece-pirate-wheel-necklace.jpg",
    category: "Jewellery",
    description: "A silver-tone chain necklace with a colorful One Piece-inspired skull pendant.",
    sold: false,
    stock: 1,
    variants: [],
  },
  {
    id: 15,
    name: "55cm Silver Cross & Dagger Necklace",
    price: 100,
    priceText: "P100",
    image: "/products/silver-cross-dagger-necklace.jpg",
    category: "Jewellery",
    description: "A 55cm silver-tone chain necklace with cross and dagger charms.",
    sold: false,
    stock: 1,
    variants: [],
  },
];

export default products;
