import React from "react";
import { Button } from "@/components/ui/button";
import { IoFilter } from "react-icons/io5";
import { useFilter } from "@/store/filterStore";
import CarSortDropdown from "./CarSort";
import { useTranslation } from "react-i18next";

const SearchBar = () => {
  const { t } = useTranslation();
  const handleFilterOpen = useFilter((state) => state.handleOpen);

  return (
    <div className="w-full max-w-2xl mx-auto px-4 mt-6">
      <div className="space-y-4">
        <p className="text-gray-600 text-lg font-medium text-center">
          {t("search.filterPrompt")}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button
            variant="outline"
            className="px-6 h-11 cursor-pointer border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 shadow-sm transition-colors gap-2 w-full sm:w-auto"
            onClick={handleFilterOpen}
          >
            <IoFilter className="h-5 w-5 text-red-500" />
            <span className="text-gray-700 font-medium">
              {t("search.filters")}
            </span>
          </Button>

          <div className="w-full sm:w-auto">
            <CarSortDropdown />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
