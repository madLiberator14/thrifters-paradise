import { create } from "zustand";
import { persist } from "zustand/middleware";
import products from "@/data/products";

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
    {
      name: "thrifters-paradise-cart",
      version: 1,
      migrate: (persistedState) => {
        const mergedVariants = {
          8: { productId: 7, variantId: "7b" },
          11: { productId: 10, variantId: "10b" },
          12: { productId: 10, variantId: "10c" },
        };
        const items = (Array.isArray(persistedState?.items) ? persistedState.items : []).flatMap(
          (item) => {
            if (!item || typeof item !== "object") return [];

            const mergedVariant = mergedVariants[item.id];
            const productId = mergedVariant?.productId ?? item.id;
            const product = products.find((candidate) => candidate.id === productId);
            if (!product) return [];

            const selectedVariant =
              product.variants?.find(
                (variant) => variant.id === (mergedVariant?.variantId ?? item.selectedVariant?.id)
              ) ?? (product.variants?.length ? product.variants[0] : undefined);

            return [
              {
                ...item,
                ...product,
                cartKey: `${product.id}:${selectedVariant?.id ?? product.id}`,
                image: selectedVariant?.image ?? product.image,
                quantity: Math.min(
                  Number.isInteger(item.quantity) ? item.quantity : 1,
                  product.stock || 1
                ),
                selectedVariant,
              },
            ];
          }
        );

        return { ...persistedState, items };
      },
    }
  )
);

export default useCartStore;
