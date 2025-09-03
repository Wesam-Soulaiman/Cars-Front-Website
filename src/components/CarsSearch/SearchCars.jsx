import React, { useMemo, useState } from "react";
import CarCard from "../CarCard/CarCard";
import SearchBar from "./SearchBar";
import CarFilter from "@/components/CarsSearch/CarFilter";
import PaginationComponent from "../PaginationComponent";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import Loader from "../Loader";
import { useCarsSearch } from "@/apis/useCarsSearch";

const SearchCars = () => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchParams] = useSearchParams();
  const [searchTrigger, setSearchTrigger] = useState(0);

  const filterParams = useMemo(() => {
    const params = {
      per_page: 12,
      page: currentPage,
    };
    [
      "brand_id",
      "model_id",
      "fuel_type",
      "bodyType",
      "MaxPrice",
      "MinPrice",
      "minYear",
      "maxYear",
      "type",
      "sort",
      "order",
    ].forEach((key) => {
      const value = searchParams.get(key);
      if (value) params[key] = value;
    });

    return params;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, currentPage, searchTrigger]);

  const { data, isLoading, error } = useCarsSearch(filterParams);

  const cars = data?.data.data || [];
  const totalPages = data?.pagination?.last_page || 1;

  const handleSearch = () => {
    setSearchTrigger((prev) => prev + 1);
    setCurrentPage(1);
  };

  return (
    <section className="mt-4">
      <CarFilter handleSearch={handleSearch} />
      <div className="w-full md:w-3/4 lg:w-1/2 mx-auto">
        <SearchBar />
      </div>
      <hr className="w-3/4 mx-auto my-6 border-gray-200" />
      <div className="container mx-auto px-4">
        {isLoading ? (
          <Loader />
        ) : error ? (
          <div className="text-center py-8 text-red-500">
            {t("errors.carSearchError")}
          </div>
        ) : cars.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            {t("search.noResults")}
          </div>
        ) : (
          <>
            <ul className="grid max-sm:grid-cols-1 max-lg:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </ul>
            {totalPages > 1 && (
              <div className="mt-10">
                <PaginationComponent
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  totalPages={totalPages}
                />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default SearchCars;
