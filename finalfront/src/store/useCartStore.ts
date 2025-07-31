import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  name: string;
  imageUrl: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
  stock?: number;
  productId: string;
  variantId: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const currentItems = get().items;

        const existingIndex = currentItems.findIndex(
          (i) =>
            i.name === item.name &&
            i.color === item.color &&
            i.size === item.size,
        );

        if (existingIndex !== -1) {
          const existingItem = currentItems[existingIndex];
          const combinedQty = existingItem.quantity + item.quantity;
          const maxQty = item.stock ?? combinedQty;

          const updated = [...currentItems];
          updated[existingIndex].quantity = Math.min(combinedQty, maxQty);
          set({ items: updated });
        } else {
          const newItem = {
            ...item,
            quantity: Math.min(item.quantity, item.stock ?? item.quantity),
          };
          set({ items: [...currentItems, newItem] });
        }
      },

      removeItem: (index) =>
        set((state) => {
          const updated = [...state.items];
          updated.splice(index, 1);
          return { items: updated };
        }),

      updateQuantity: (index, quantity) =>
        set((state) => {
          const updated = [...state.items];
          const stock = updated[index].stock;

          const newQuantity = Math.max(
            1,
            Math.min(quantity, stock ?? quantity),
          );
          updated[index].quantity = newQuantity;

          return { items: updated };
        }),

      clearCart: () => set({ items: [] }),

      getSubtotal: () => {
        const items = get().items;
        return items.reduce((acc, item) => acc + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    },
  ),
);
