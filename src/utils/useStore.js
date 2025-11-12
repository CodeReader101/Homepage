import { create } from "zustand";

const useStore = create((set) => ({
  loadingEnded: 0,
  setLoadingEnded: (p) => set({ loadingEnded: p }),

  scrollProgress: 0,
  setScrollProgress: (p) => set({ scrollProgress: p }),
}));

export default useStore;
