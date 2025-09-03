import { useGetOffers } from "@/apis/useGetOffers";
import CarCard from "@/components/CarCard/CarCard";
import { Title } from "@/components/Home/Header/Title";
import Loader from "@/components/Loader";
import PaginationComponent from "@/components/PaginationComponent";
import { useState } from "react";

const Offers = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const carsPerPage = 12;

  const { data, isLoading, isError } = useGetOffers({
    page: currentPage,
    per_page: carsPerPage,
  });
  if (isLoading) return <Loader />;
  if (isError) return <p>Failed to load car details.</p>;

  const cars = data?.data.data || [];
  const totalPages = data?.data.pagination?.last_page || 1;

  return (
    <div className="mx-auto p-4 mb-4">
      <Title title="section_titles.offers" />

      {data?.data?.data.length === 0 ? (
        <div className="text-center text-gray-500 text-lg mt-8">
          No offer cars yet.
        </div>
      ) : (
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
      )}
    </div>
  );
};

export default Offers;
