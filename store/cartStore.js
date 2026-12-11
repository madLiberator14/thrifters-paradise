import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          if (product.sold) return state;

          const variantId = product.selectedVariant?.id || product.id;
          const cartKey = `${product.id}:${variantId}`;
          const existing = state.items.find((item) => item.cartKey === cartKey);

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.cartKey === cartKey
                  ? { ...item, quantity: Math.min(item.quantity + 1, item.stock || 99) }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              { ...product, cartKey, quantity: 1, stock: product.stock || 1 },
            ],
          };
        }),
      removeItem: (cartKey) =>
        set((state) => ({ items: state.items.filter((item) => item.cartKey !== cartKey) })),
      updateQuantity: (cartKey, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.cartKey === cartKey
              ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock || 99)) }
              : item
          ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    { name: "thrifters-paradise-cart" }
  )
);

export default useCartStore;
