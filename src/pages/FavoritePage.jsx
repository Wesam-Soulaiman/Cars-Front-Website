import React from "react";
import CarCard from "../components/CarCard/CarCard";
import { Title } from "@/components/Home/Header/Title";
import useCarStore from "@/store/useCarStore";

const FavoritePage = () => {
  const favorites = useCarStore((state) => state.favorites);

  return (
    <div className="mx-auto p-4 mb-4">
      <Title title="section_titles.favorite" />

      {favorites.length === 0 ? (
        <div className="text-center text-gray-500 text-lg mt-8">
          No favorite cars yet. Start adding some!
        </div>
      ) : (
        <ul className="grid max-sm:grid-cols-1 max-lg:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default FavoritePage;
