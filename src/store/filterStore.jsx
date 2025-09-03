import { create } from "zustand";

export const useFilter = create((set) => ({
  open: false,
  handleClose: () => {
    set({ open: false });
  },
  handleOpen: () => {
    set({ open: true });
  },
  handleSwitch: () => {
    set((state) => ({ open: !state.open }));
  },
}));
