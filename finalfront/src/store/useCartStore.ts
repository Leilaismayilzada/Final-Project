import { create } from 'zustand';

interface CartItem {
  name: string;
  imageUrl: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  subtotal: number;
  addItem: (item: CartItem) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  subtotal: 0,
  addItem: (item) =>
    set((state) => {
      const updatedItems = [...state.items, item];
      const newSubtotal = updatedItems.reduce(
        (acc, i) => acc + i.price * i.quantity,
        0,
      );
      return { items: updatedItems, subtotal: newSubtotal };
    }),
  clearCart: () => set({ items: [], subtotal: 0 }),
}));
