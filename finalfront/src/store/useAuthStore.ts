// store/useAuthStore.ts
import { create } from 'zustand';
import { getCookie } from 'cookies-next';

interface AuthState {
  isLoggedIn: boolean;
  setLoggedIn: (status: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: !!getCookie('token'), // ilk açılışda cookiedən oxuyur
  setLoggedIn: (status) => set({ isLoggedIn: status }),
}));
