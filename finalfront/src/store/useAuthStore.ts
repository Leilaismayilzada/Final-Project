import { create } from 'zustand';
import { getCookie } from 'cookies-next';

interface AuthState {
  isLoggedIn: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    photo?: string;
  } | null;
  setLoggedIn: (status: boolean) => void;
  setUser: (user: AuthState['user']) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: !!getCookie('token'),
  user: null,
  setLoggedIn: (status) => set({ isLoggedIn: status }),
  setUser: (user) => set({ user }),
}));
