import { Title } from "@/components/Home/Header/Title";
import React from "react";
import { useTranslation } from "react-i18next";
import SearchCars from "@/components/CarsSearch/SearchCars";

const CarsSearch = () => {
  const { t } = useTranslation();

  return (
    <div className="mx-auto">
      <Title title={t("search.title")} />
      <div className="bg-white pb-4 rounded-xl shadow-md mb-6 mx-auto">
        <SearchCars />
      </div>
    </div>
  );
};

export default CarsSearch;
