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
 * @property {{ id: string, label: string, image: string }[]} variants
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
    image: "/socks1.jpeg",
    category: "Accessories",
    description: "A cozy, slouchy beanie perfect for keeping warm in style.",
    sold: false,
    stock: 4,
    variants: [
      { id: "2a", label: "Graphite", image: "/socks1.jpeg" },
      { id: "2b", label: "Navy", image: "/socks1.jpeg" },
      { id: "2c", label: "Black", image: "/socks1.jpeg" },
      { id: "2d", label: "Berry", image: "/socks1.jpeg" },
    ],
  },
  {
    id: 3,
    name: "Chrome Hearts Glasses",
    price: 200,
    priceText: "P200",
    image: "/socks1.jpeg",
    category: "Accessories",
    description: "Stylish glasses with a bold, statement design.",
    sold: false,
    stock: 4,
    variants: [
      { id: "3a", label: "Silver", image: "/socks1.jpeg" },
      { id: "3b", label: "Black", image: "/socks1.jpeg" },
      { id: "3c", label: "Pink", image: "/socks1.jpeg" },
      { id: "3d", label: "Clear", image: "/socks1.jpeg" },
    ],
  },
  {
    id: 4,
    name: "Cozy Knit Cardigan",
    price: 999,
    priceText: "P999",
    image: "/socks1.jpeg",
    category: "Knitwear",
    description: "Chunky knit cardigan with a soft, pre-loved texture.",
    sold: false,
    stock: 4,
    variants: [
      { id: "4a", label: "Cream", image: "/socks1.jpeg" },
      { id: "4b", label: "Charcoal", image: "/socks1.jpeg" },
      { id: "4c", label: "Rose", image: "/socks1.jpeg" },
      { id: "4d", label: "Navy", image: "/socks1.jpeg" },
    ],
  },
  {
    id: 5,
    name: "Retro Leather Jacket",
    price: 1899,
    priceText: "P1,899",
    image: "/socks1.jpeg",
    category: "Outerwear",
    description: "A statement leather jacket with vintage details and bold style.",
    sold: false,
    stock: 4,
    variants: [
      { id: "5a", label: "Brown", image: "/socks1.jpeg" },
      { id: "5b", label: "Black", image: "/socks1.jpeg" },
      { id: "5c", label: "Tan", image: "/socks1.jpeg" },
      { id: "5d", label: "Olive", image: "/socks1.jpeg" },
    ],
  },
  {
    id: 6,
    name: "Everyday Street Hoodie",
    price: 1199,
    priceText: "P1,199",
    image: "/socks1.jpeg",
    category: "Hoodies",
    description: "A soft, oversized hoodie perfect for everyday layering.",
    sold: false,
    stock: 4,
    variants: [
      { id: "6a", label: "Charcoal", image: "/socks1.jpeg" },
      { id: "6b", label: "Black", image: "/socks1.jpeg" },
      { id: "6c", label: "Lilac", image: "/socks1.jpeg" },
      { id: "6d", label: "Sand", image: "/socks1.jpeg" },
    ],
  },
];

export default products;
