import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem } from "@/lib/supabase";

interface CartState {
  items: CartItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  decreaseItem: (productId: string) => void;
}

export const useCartState = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (productId) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product_id === productId
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product_id === productId
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                      updated_at: new Date().toISOString(),
                    }
                  : item
              ),
            };
          }

          const newItem: CartItem = {
            id: crypto.randomUUID(),
            product_id: productId,
            quantity: 1,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };

          return { items: [...state.items, newItem] };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product_id !== productId),
        })),

      decreaseItem: (productId) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product_id === productId
          );
          if (!existingItem) return state;

          if (existingItem.quantity <= 1) {
            return {
              items: state.items.filter(
                (item) => item.product_id !== productId
              ),
            };
          }

          return {
            items: state.items.map((item) =>
              item.product_id === productId
                ? {
                    ...item,
                    quantity: item.quantity - 1,
                    updated_at: new Date().toISOString(),
                  }
                : item
            ),
          };
        }),
    }),
    {
      name: "cart-storage",
    }
  )
);
