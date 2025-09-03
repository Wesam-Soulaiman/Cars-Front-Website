import React, { useState } from "react";
import CarCard from "../CarCard/CarCard";

import ShowroomFilter from "./ShowroomFilter";
import PaginationComponent from "../PaginationComponent";
import { useCarsSearch } from "@/apis/useCarsSearch";

const ShowroomCars = ({ showroomId }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    brand: null,
    model: null,
  });

  const carsPerPage = 12;

  const queryParams = {
    store_id: showroomId,
    page: currentPage,
    per_page: carsPerPage,
  };

  if (filters.brand) queryParams.brand_id = filters.brand.value;
  if (filters.model) queryParams.model_id = filters.model.value;

  const { data, isLoading, isError } = useCarsSearch(queryParams);

  if (isLoading) return <p className="text-center">Loading cars...</p>;
  if (isError)
    return <p className="text-center text-red-500">Error loading cars.</p>;

  const cars = data?.data.data || [];
  const totalPages = data?.data.pagination?.last_page || 1;

  return (
    <section className="bg-white p-4 rounded-lg shadow mx-auto mb-4">
      <ShowroomFilter filters={filters} setFilters={setFilters} />
      <hr className="w-1/2 mx-auto my-4 border-gray-300" />
      <div className="container mx-auto">
        <ul className="grid max-sm:grid-cols-1 max-md:grid-cols-2 max-lg:grid-cols-3 lg:grid-cols-4 gap-6">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </ul>
        {totalPages !== 1 ? (
          <PaginationComponent
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
          />
        ) : (
          <></>
        )}
      </div>
    </section>
  );
};

export default ShowroomCars;
