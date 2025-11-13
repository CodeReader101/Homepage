import { create } from "zustand";

const useStore = create((set) => ({
  loadingEnded: false,
  setLoadingEnded: (v) => set({ loadingEnded: v }),

  scrollProgress: 0,
  setScrollProgress: (p) => set({ scrollProgress: p }),
}));

export default useStore;
