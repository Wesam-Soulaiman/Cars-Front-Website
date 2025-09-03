import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerClose,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/components/ui/drawer";
import { useFilter } from "@/store/filterStore";
import FilterForm from "./FilterForm";
import { MdDelete } from "react-icons/md";
import { FaCar } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";

const MobileFilter = ({ handleSearch }) => {
  const { t } = useTranslation();
  const open = useFilter((state) => state.open);
  const handleSwitch = useFilter((state) => state.handleSwitch);
  // eslint-disable-next-line no-unused-vars
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (open) {
      document.activeElement?.blur();
    }
  }, [open]);

  return (
    <Drawer open={open} onOpenChange={handleSwitch}>
      <DrawerContent className="max-h-[80vh] p-4">
        <DrawerHeader className="text-center">
          <DrawerTitle>{t("filters.title")}</DrawerTitle>
          <DrawerDescription>{t("filters.description")}</DrawerDescription>
        </DrawerHeader>

        <FilterForm />

        <DrawerFooter className="flex flex-col gap-3">
          <div className="flex gap-2 w-full">
            <Button
              onClick={() => {
                handleSearch();
                handleSwitch(false);
              }}
              className="bg-red-500 text-white hover:bg-red-600 flex-1"
            >
              {t("filters.searchCars")}
              <FaCar className="ml-2" />
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSearchParams(new URLSearchParams());
              }}
              className="flex-1"
            >
              {t("filters.reset")}
              <MdDelete className="ml-2" />
            </Button>
          </div>
          <DrawerClose asChild>
            <Button className="w-full">{t("filters.close")}</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default MobileFilter;
