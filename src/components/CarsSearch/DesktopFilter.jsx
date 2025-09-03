import React from "react";
import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetTitle,
  SheetDescription,
  SheetHeader,
  SheetFooter,
} from "@/components/ui/sheet";
import FilterForm from "./FilterForm";
import { useFilter } from "@/store/filterStore";
import { Button } from "../ui/button";
import { MdDelete } from "react-icons/md";
import { FaCar } from "react-icons/fa";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";

const DesktopFilter = ({ direction = "ltr", handleSearch }) => {
  const { t } = useTranslation();
  const open = useFilter((state) => state.open);
  const handleSwitch = useFilter((state) => state.handleSwitch);
  // eslint-disable-next-line no-unused-vars
  const [searchParams, setSearchParams] = useSearchParams();

  return (
    <Sheet open={open} onOpenChange={handleSwitch}>
      <SheetContent side={direction === "rtl" ? "left" : "right"}>
        <SheetHeader>
          <SheetTitle className="mt-3">{t("filters.title")}</SheetTitle>
          <SheetDescription>{t("filters.description")}</SheetDescription>
        </SheetHeader>
        {<FilterForm />}
        <SheetFooter>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => {
                handleSearch();
                handleSwitch(false);
              }}
              className="bg-red-500 text-white hover:bg-red-600 flex-1 cursor-pointer"
            >
              {t("filters.searchCars")}
              <FaCar />
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSearchParams(new URLSearchParams());
              }}
              className="cursor-pointer"
            >
              {t("filters.reset")}

              <MdDelete />
            </Button>
          </div>
          <SheetClose asChild>
            <Button className="cursor-pointer">{t("filters.close")}</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default DesktopFilter;
