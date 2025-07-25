import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  name: string;
  imageUrl: string;
  price: number;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  subtotal: number;
  addItem: (item: CartItem) => void;
  removeItem: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      subtotal: 0,
      addItem: (item) =>
        set((state) => {
          const existingIdx = state.items.findIndex(
            (i) =>
              i.name === item.name &&
              i.imageUrl === item.imageUrl &&
              i.price === item.price,
          );

          let newItems;
          if (existingIdx !== -1) {
            const updated = [...state.items];
            updated[existingIdx].quantity += item.quantity;
            newItems = updated;
          } else {
            newItems = [...state.items, item];
          }

          const subtotal = newItems.reduce(
            (acc, i) => acc + i.price * i.quantity,
            0,
          );
          return { items: newItems, subtotal };
        }),
      removeItem: (index) =>
        set((state) => {
          const newItems = [...state.items];
          newItems.splice(index, 1);
          const subtotal = newItems.reduce(
            (acc, i) => acc + i.price * i.quantity,
            0,
          );
          return { items: newItems, subtotal };
        }),
      updateQuantity: (index, quantity) =>
        set((state) => {
          const newItems = [...state.items];
          newItems[index].quantity = quantity;
          const subtotal = newItems.reduce(
            (acc, i) => acc + i.price * i.quantity,
            0,
          );
          return { items: newItems, subtotal };
        }),
      clearCart: () => set({ items: [], subtotal: 0 }),
    }),
    { name: 'cart-storage' },
  ),
);
