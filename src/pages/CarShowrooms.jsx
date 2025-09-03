import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import CarShowroomCard from "@/components/CarShowroomCard";
import { Title } from "@/components/Home/Header/Title";
import PaginationComponent from "@/components/PaginationComponent";
import { useSearchParams } from "react-router-dom";
import ShowroomsFilter from "@/components/Showrooms/ShowroomsFilter";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useShowroomsSearch } from "@/apis/useGetShowrooms";
import Loader from "@/components/Loader";

export const CarShowrooms = () => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchParams] = useSearchParams();
  const [searchTrigger, setSearchTrigger] = useState(0);

  const filterParams = useMemo(() => {
    const params = {
      per_page: 12,
      page: currentPage,
    };

    ["name", "address", "sort", "order"].forEach((key) => {
      const value = searchParams.get(key);
      if (value) params[key] = value;
    });

    return params;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, currentPage, searchTrigger]);

  const { data, isLoading, isError } = useShowroomsSearch(filterParams);

  const showrooms = data?.data.data || [];
  const totalPages = data?.data.pagination?.last_page || 1;

  const handleSearch = () => {
    setSearchTrigger((prev) => prev + 1);
    setCurrentPage(1);
  };

  return (
    <div className="pb-8">
      <Title title={t("showrooms.title")} />
      <motion.section
        className="bg-white p-6 rounded-xl shadow-md mx-auto mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <ShowroomsFilter handleSearch={handleSearch} />
        <hr className="w-3/4 mx-auto my-6 border-gray-200" />
        <div className="container mx-auto px-4">
          {isLoading ? (
            <Loader />
          ) : isError ? (
            <div className="text-center py-12 text-red-500">
              {t("errors.fetchShowrooms")}
            </div>
          ) : showrooms.length === 0 ? (
            <div className="text-center py-12 text-gray-600">
              {t("showrooms.noResults")}
            </div>
          ) : (
            <>
              <motion.ul
                className="grid max-sm:grid-cols-1 max-md:grid-cols-2 max-lg:grid-cols-3 lg:grid-cols-4 gap-6"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                    },
                  },
                }}
              >
                {showrooms.map((showroom) => (
                  <motion.li
                    key={showroom.id}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <CarShowroomCard showroom={showroom} />
                  </motion.li>
                ))}
              </motion.ul>

              {totalPages > 1 && (
                <PaginationComponent
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  totalPages={totalPages}
                />
              )}
            </>
          )}
        </div>
      </motion.section>
    </div>
  );
};
