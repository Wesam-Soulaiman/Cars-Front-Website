import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Title } from "@/components/Home/Header/Title";
import useCarStore from "@/store/useCarStore";
import useGetLabel from "@/utils/useGetLabel";
import useGetTranslation from "@/utils/useGetTranslation";
import { structuresData } from "@/data/structure";
import { fuelData } from "@/data/fuelData";
import { gearsTypesData } from "@/data/gearsTypesData";
import { typeData } from "@/data/typeData";
import { driveTypeData } from "@/data/driveTypeData";
import { lightsTypeData } from "@/data/lightsData";
import { seatsTypeData } from "@/data/seatsTypeData";
import { useNavigate } from "react-router";
import { MdArrowOutward } from "react-icons/md";
import { useGetCarDetails } from "@/apis/useCarDetails";

const CarComparisonTable = () => {
  const { t } = useTranslation();
  const { getDataLabel } = useGetLabel();
  const { getTranslation2 } = useGetTranslation();
  const navigate = useNavigate();

  const compareItems = useCarStore((state) => state.compareItems);
  console.log(compareItems);

  const removeItemFromCompare = useCarStore(
    (state) => state.removeItemFromCompare
  );

  const attributes = [
    { label: t("comparison.attributes.image"), key: "image", type: "image" },
    {
      label: t("comparison.attributes.brand"),
      key: "brand_name",
      type: "translation",
    },
    {
      label: t("comparison.attributes.model"),
      key: "model_name",
      type: "translation",
    },
    {
      label: t("comparison.attributes.year"),
      key: "year_of_construction",
      type: "raw",
    },
    {
      label: t("comparison.attributes.price"),
      key: "price",
      type: "formatted",
      format: (value) =>
        new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(value),
    },
    {
      label: t("comparison.attributes.bodyType"),
      key: "structure_id",
      type: "dataLabel",
      data: structuresData,
    },
    {
      label: t("comparison.attributes.fuelType"),
      key: "fuel_type",
      type: "dataLabel",
      data: fuelData,
    },
    {
      label: t("comparison.attributes.mileage"),
      key: "mileage",
      type: "formatted",
      format: (value) => `${value.toLocaleString()} km`,
    },
    {
      label: t("comparison.attributes.cylinders"),
      key: "cylinders",
      type: "raw",
    },
    {
      label: t("comparison.attributes.engineCC"),
      key: "cylinder_capacity",
      type: "formatted",
      format: (value) => `${value} cc`,
    },
    {
      label: t("comparison.attributes.transmission"),
      key: "gears",
      type: "dataLabel",
      data: gearsTypesData,
    },
    {
      label: t("comparison.attributes.seats"),
      key: "number_of_seats",
      type: "raw",
    },
    {
      label: t("comparison.attributes.status"),
      key: "type",
      type: "dataLabel",
      data: typeData,
    },
    {
      label: t("comparison.attributes.driveType"),
      key: "drive_type",
      type: "dataLabel",
      data: driveTypeData,
    },
    {
      label: t("comparison.attributes.color"),
      key: "color",
      type: "color",
    },
    {
      label: t("comparison.attributes.lights"),
      key: "lights",
      type: "dataLabel",
      data: lightsTypeData,
    },
    {
      label: t("comparison.attributes.seatType"),
      key: "seat_type",
      type: "dataLabel",
      data: seatsTypeData,
    },
  ];

  const [visibleAttributes, setVisibleAttributes] = useState(
    attributes.map((a) => a.key)
  );

  const toggleAttribute = (key) => {
    setVisibleAttributes((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const {
    data: c1,
    isLoading: isLoading1,
    isError: isError1,
  } = useGetCarDetails(compareItems[0]?.id);
  const {
    data: c2,
    isLoading: isLoading2,
    isError: isError2,
  } = useGetCarDetails(compareItems[1]?.id);

  const car1 = c1?.data?.data.productDetail;
  const car2 = c2?.data?.data.productDetail;

  const renderAttributeValue = (car, attribute) => {
    if (!car) return "-";

    if (attribute.type === "image") {
      return (
        <div className="w-full aspect-[1/1] lg:aspect-[3/2] overflow-hidden rounded">
          <img
            src={car?.main_photo}
            alt={car?.name}
            className="w-full h-full object-cover"
          />
        </div>
      );
    }

    const value = car[attribute.key];
    if (value === undefined || value === null) return "-";

    switch (attribute.type) {
      case "translation":
        return getTranslation2(car, attribute.key);
      case "dataLabel":
        return getDataLabel(attribute.data, value);
      case "formatted":
        return attribute.format ? attribute.format(value) : value;
      case "color":
        return (
          <div className="flex items-center justify-center gap-2">
            <div
              className="w-5 h-5 rounded-full border border-gray-300"
              style={{ backgroundColor: value }}
            />
            <span>{value}</span>
          </div>
        );
      default:
        return value;
    }
  };

  if (isLoading1 || isLoading2) return <p>{t("common.loading")}</p>;
  if (isError1 || isError2) return <p>{t("errors.loadFailed")}</p>;
  if (!car1 && !car2) return <>{t("comparison.noCars")}</>;

  return (
    <div className="overflow-x-auto px-4 lg:px-30 pb-8">
      <Title title={t("comparison.title")} />
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">{t("comparison.subtitle")}</h2>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-red-500 cursor-pointer">
              {t("comparison.selectFields")}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            {attributes.map((attr) => (
              <DropdownMenuCheckboxItem
                key={attr.key}
                checked={visibleAttributes.includes(attr.key)}
                onCheckedChange={() => toggleAttribute(attr.key)}
              >
                {attr.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Table className="table-fixed border border-gray-200">
        <thead>
          <TableRow className="bg-red-500 hover:bg-red-500 text-white font-bold lg:text-lg">
            <TableHead className="w-1/4 text-center text-white whitespace-normal break-words">
              {t("comparison.specifications")}
            </TableHead>
            {car1 && (
              <TableHead className="w-1/3 text-center text-white whitespace-normal break-words">
                {getTranslation2(car1, "brand_name")}{" "}
                {getTranslation2(car1, "model_name")}
              </TableHead>
            )}
            {car2 && (
              <TableHead className="w-1/3 text-center text-white whitespace-normal break-words">
                {getTranslation2(car2, "brand_name")}{" "}
                {getTranslation2(car2, "model_name")}
              </TableHead>
            )}
          </TableRow>
        </thead>

        <TableBody>
          {attributes
            .filter((attr) => visibleAttributes.includes(attr.key))
            .map((attr, index) => (
              <TableRow
                key={index}
                className="border-t border-gray-200 align-top"
              >
                <TableHead className="w-1/4 border-r border-gray-200 text-center items-center font-bold text-gray-700 whitespace-normal break-words lg:text-lg">
                  {attr.label}
                </TableHead>
                <TableCell className="w-1/3 text-center border-r items-center font-semibold whitespace-normal break-words lg:text-lg">
                  {renderAttributeValue(car1, attr)}
                </TableCell>
                <TableCell className="w-1/3 text-center items-center font-semibold whitespace-normal break-words lg:text-lg">
                  {renderAttributeValue(car2, attr)}
                </TableCell>
              </TableRow>
            ))}

          <TableRow className="border-t border-gray-200 lg:text-lg">
            <TableHead className="w-1/4 border-r border-gray-200 text-center items-center font-medium text-gray-700 whitespace-normal break-words">
              {t("comparison.remove")}
            </TableHead>
            {car1 && (
              <TableCell className="border-r border-gray-200 text-center">
                <Button
                  onClick={() => removeItemFromCompare(car1.id)}
                  variant="destructive"
                  className="cursor-pointer"
                >
                  {t("common.delete")}
                </Button>
              </TableCell>
            )}
            {car2 && (
              <TableCell className="text-center">
                <Button
                  onClick={() => removeItemFromCompare(car2.id)}
                  variant="destructive"
                  className="cursor-pointer"
                >
                  {t("common.delete")}
                </Button>
              </TableCell>
            )}
          </TableRow>

          <TableRow className="border-t border-gray-200 lg:text-lg">
            <TableHead className="w-1/4 border-r border-gray-200 text-center items-center font-medium text-gray-700 whitespace-normal break-words">
              {t("btn.details")}
            </TableHead>
            {car1 && (
              <TableCell className="border-r border-gray-200 text-center">
                <Button
                  onClick={() => {
                    navigate(`/carDetails/${car1.id}`);
                  }}
                  variant="ghost"
                  className="text-red-500 border rounded-full p-5 hover:bg-red-100 cursor-pointer"
                >
                  <MdArrowOutward size={20} />
                </Button>
              </TableCell>
            )}
            {car2 && (
              <TableCell className="text-center">
                <Button
                  onClick={() => {
                    navigate(`/carDetails/${car2.id}`);
                  }}
                  variant="ghost"
                  className="text-red-500 border rounded-full p-5 hover:bg-red-100 cursor-pointer"
                >
                  <MdArrowOutward size={20} />
                </Button>
              </TableCell>
            )}
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export default CarComparisonTable;
