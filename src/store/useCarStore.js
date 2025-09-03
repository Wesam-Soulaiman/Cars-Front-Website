import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "react-toastify";

const useCarStore = create(
  persist(
    (set, get) => ({
      favorites: [],
      compareItems: [],
      totalCompareQuantity: 0,

      addFavorite: (car) => {
        const current = get().favorites;
        if (!current.some((item) => item.id === car.id)) {
          set({ favorites: [...current, car] });
          toast.success(`${car.name} added to favorites`);
        } else {
          toast.info(`${car.name} is already in favorites`);
        }
      },

      removeFavorite: (id) => {
        const car = get().favorites.find((item) => item.id === id);
        set({ favorites: get().favorites.filter((item) => item.id !== id) });
        if (car) {
          toast.success(`${car.name} removed from favorites`);
        }
      },

      handleFavoriteSwitch: (car) => {
        const current = get().favorites;
        const exists = current.some((item) => item.id === car.id);
        if (exists) {
          set({ favorites: current.filter((item) => item.id !== car.id) });
          toast.success(`${car.name} removed from favorites`);
        } else {
          set({ favorites: [...current, car] });
          toast.success(`${car.name} added to favorites`);
        }
      },

      clearFavorites: () => {
        set({ favorites: [] });
        toast.info("All favorites cleared");
      },

      // COMPARE
      addItemToCompare: (car) => {
        const current = get().compareItems;
        if (current.length >= 2) {
          toast.error("You can only compare up to 2 cars.");
          return;
        }
        if (!current.some((item) => item.id === car.id)) {
          set({
            compareItems: [...current, car],
          });
          toast.success(`${car.name} added to comparison`);
        } else {
          toast.info(`${car.name} is already in comparison`);
        }
      },

      removeItemFromCompare: (id) => {
        const car = get().compareItems.find((item) => item.id === id);
        set({
          compareItems: get().compareItems.filter((item) => item.id !== id),
        });
        if (car) {
          toast.success(`${car.name} removed from comparison`);
        }
      },

      handleCompareSwitch: (car) => {
        const current = get().compareItems;
        const exists = current.some((item) => item.id === car.id);
        if (exists) {
          set({
            compareItems: current.filter((item) => item.id !== car.id),
          });
          toast.success(`${car.name} removed from comparison`);
        } else {
          if (current.length >= 2) {
            toast.error("You can only compare up to 2 cars.");
            return;
          }
          set({
            compareItems: [...current, car],
          });
          toast.success(`${car.name} added to comparison`);
        }
      },
    }),
    {
      name: "car-storage",
      partialize: (state) => ({
        favorites: state.favorites,
        compareItems: state.compareItems,
        totalCompareQuantity: state.totalCompareQuantity,
      }),
    }
  )
);

export default useCarStore;
