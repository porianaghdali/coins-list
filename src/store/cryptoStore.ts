// src/store/cryptoStore.ts
import { create } from 'zustand';

interface CryptoState {
  cryptos: any[];
  page: number;
  setCryptos: (cryptos: any[]) => void;
  setPage: (page: number) => void;
}

export const useCryptoStore = create<CryptoState>((set) => ({
  cryptos: [],
  page: 1,
  setCryptos: (cryptos) => set({ cryptos }),
  setPage: (page) => set({ page }),
}));
