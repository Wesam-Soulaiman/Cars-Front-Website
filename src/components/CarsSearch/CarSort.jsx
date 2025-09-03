import React, { useState } from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { HiArrowNarrowUp, HiArrowNarrowDown } from "react-icons/hi";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";

const sortOptions = [
  { key: "price", label: "price" },
  { key: "year", label: "year" },
  { key: "kilometers", label: "mileage" },
];

const CarSortDropdown = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const currentSort = searchParams.get("sort") || "created_at";
  const currentOrder = searchParams.get("order") || "desc";

  const handleSortChange = (key) => {
    const newOrder =
      currentSort === key ? (currentOrder === "asc" ? "desc" : "asc") : "desc";

    searchParams.set("sort", key);
    searchParams.set("order", newOrder);
    setSearchParams(searchParams);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="px-4 h-11 cursor-pointer justify-center border-gray-300 bg-white hover:bg-gray-50 shadow-sm gap-2 w-full"
        >
          <ArrowUpDown className="h-4 w-4 text-red-500" />
          <span className="font-medium text-gray-700">{t("search.sort")}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-60 p-2 space-y-1" align="end">
        {sortOptions.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => handleSortChange(key)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm
              ${currentSort === key ? "bg-gray-100" : "hover:bg-gray-50"}`}
          >
            <span className="font-medium">
              {t(`search.sortOptions.${label}`)}
            </span>
            {currentSort === key &&
              (currentOrder === "asc" ? (
                <HiArrowNarrowUp className="w-4 h-4 text-red-500" />
              ) : (
                <HiArrowNarrowDown className="w-4 h-4 text-red-500" />
              ))}
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
};

export default CarSortDropdown;
