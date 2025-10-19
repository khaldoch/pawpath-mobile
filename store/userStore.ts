import { create } from 'zustand';

export interface AuthData {
  token: string;
  expires_in: number;
}

interface UserAuthState {
  token: string | null;
  expires_in: number | null;

  addAuth: (data: AuthData) => void;
  removeAuth: () => void;
  updateAuth: (data: Partial<AuthData>) => void;
  getAuth: () => { token: string | null; expires_in: number | null };

  getToken: () => string | null;
  getExpiresIn: () => number | null;
  updateExpiresIn: (expires_in: number) => void;
}

export const useUserStore = create<UserAuthState>((set, get) => ({
  token: null,
  expires_in: null,

  addAuth: (data) => set({ token: data.token, expires_in: data.expires_in }),

  removeAuth: () => set({ token: null, expires_in: null }),

  updateAuth: (data) =>
    set((state) => ({
      token: data.token ?? state.token,
      expires_in: data.expires_in ?? state.expires_in,
    })),

  getAuth: () => {
    const { token, expires_in } = get();
    return { token, expires_in };
  },

  getToken: () => {
    const { token } = get();
    return token;
  },

  getExpiresIn: () => {
    const { expires_in } = get();
    return expires_in;
  },

  updateExpiresIn: (expires_in) => set({ expires_in }),

}));


