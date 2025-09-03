import CustomSelect from "../Custom/CustomSelect";
import { Slider } from "@/components/ui/slider";
import { useSearchParams } from "react-router";
// import { body_type, fuelType, statusOptions } from "@/data/definitions";

import SelectedFilters from "./SelectedFilters";
import { useTranslation } from "react-i18next";
import { useGetBrandModelsFilter } from "@/apis/useBrandModelsFilter";
import { fuelData } from "@/data/fuelData";
import { body_type } from "@/data/body_type";
import { typeData } from "@/data/typeData";
import useGetTranslation from "@/utils/useGetTranslation";

const FilterForm = () => {
  const { t } = useTranslation();
  const { getTranslation2 } = useGetTranslation();
  const { data, isLoading, isError } = useGetBrandModelsFilter();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedBrandId = searchParams.get("brand_id");

  const yearOptions = Array.from({ length: 65 }, (_, i) => {
    const year = 2025 - i;
    return { value: year, label: year.toString() };
  });

  const brandOptions =
    data?.data?.data.brandsWithModels?.map((brand) => ({
      value: brand.id,
      label: getTranslation2(brand, "name"),
      image: brand.logo,
    })) || [];

  const modelOptions = selectedBrandId
    ? data?.data?.data.brandsWithModels
        ?.find((brand) => brand.id.toString() === selectedBrandId)
        ?.models?.map((model) => ({
          value: model.id.toString(),
          label: getTranslation2(model, "name"),
        })) || []
    : [];

  const fuelOptions =
    fuelData?.map((fuel) => ({
      value: fuel.id,
      label: getTranslation2(fuel, "name"),
    })) || [];

  if (isLoading) {
    return <div>{t("filters.loadingBrands")}</div>;
  }

  if (isError) {
    return <div>{t("filters.errorLoadingBrands")}</div>;
  }

  const handleChange = (field, value) => {
    searchParams.set(field, value);
    setSearchParams(searchParams);
  };

  const handleRemoveFilter = (key) => {
    searchParams.delete(key);
    setSearchParams(searchParams);
  };

  const getCurrentFilters = () => {
    const filters = [];

    if (searchParams.get("brand_id")) {
      const brand = brandOptions.find(
        (b) => b.value.toString() === searchParams.get("brand_id")
      );
      filters.push({
        key: "brand_id",
        label: t("filters.brand"),
        value: brand?.label || "",
      });
    }

    if (searchParams.get("model_id")) {
      const model = modelOptions.find(
        (m) => m.value === searchParams.get("model_id")
      );
      filters.push({
        key: "model_id",
        label: t("filters.model"),
        value: model?.label || "",
      });
    }

    if (searchParams.get("fuel_type")) {
      const fuel = fuelData.find(
        (f) => f.id.toString() === searchParams.get("fuel_type")
      );
      filters.push({
        key: "fuel_type",
        label: t("filters.fuelType"),
        value: getTranslation2(fuel, "name") || "",
      });
    }

    if (searchParams.get("bodyType")) {
      const body = body_type.find(
        (b) => b.id.toString() === searchParams.get("bodyType")
      );
      filters.push({
        key: "bodyType",
        label: t("filters.bodyType"),
        value: getTranslation2(body, "name") || "",
      });
    }

    if (searchParams.get("type")) {
      const status = typeData.find(
        (s) => s.id.toString() === searchParams.get("type")
      );
      filters.push({
        key: "type",
        label: t("filters.status"),
        value: getTranslation2(status, "name") || "",
      });
    }

    if (searchParams.get("minYear")) {
      filters.push({
        key: "minYear",
        label: t("filters.yearFrom"),
        value: searchParams.get("minYear"),
      });
    }

    if (searchParams.get("maxYear")) {
      filters.push({
        key: "maxYear",
        label: t("filters.yearTo"),
        value: searchParams.get("maxYear"),
      });
    }

    if (searchParams.get("MinPrice")) {
      filters.push({
        key: "MinPrice",
        label: t("filters.minPrice"),
        value: `$${searchParams.get("MinPrice")}`,
      });
    }

    if (searchParams.get("MaxPrice")) {
      filters.push({
        key: "MaxPrice",
        label: t("filters.maxPrice"),
        value: `$${searchParams.get("MaxPrice")}`,
      });
    }

    return filters;
  };

  return (
    <div className="overflow-y-auto max-h-screen mb-4">
      <div className="px-6">
        {/* Selected Filters */}
        <div className="mb-6">
          {getCurrentFilters().length > 0 && (
            <div className="flex flex-wrap gap-2">
              {getCurrentFilters().map((filter) => (
                <div
                  key={filter.key}
                  className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm"
                >
                  {filter.label}: {filter.value}
                  <button
                    type="button"
                    onClick={() => handleRemoveFilter(filter.key)}
                    className="cursor-pointer ml-1 text-red-600 hover:text-red-800"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {/* Brand */}
          <div>
            <label className="block text-sm font-medium mb-1">
              {t("filters.brand")}
            </label>
            <CustomSelect
              options={brandOptions}
              value={
                brandOptions.find(
                  (opt) => opt.value.toString() === searchParams.get("brand_id")
                ) || null
              }
              onChange={(value) => handleChange("brand_id", value?.value)}
              placeholder={t("filters.selectBrand")}
              formatOptionLabel={(option) => (
                <div className="flex justify-between items-center gap-2">
                  <span>{option.label}</span>
                  <img
                    src={option.image}
                    alt={option.label}
                    className="w-10 h-10 object-contain"
                  />
                </div>
              )}
            />
          </div>

          {/* Model */}
          <div>
            <label className="block text-sm font-medium mb-1">
              {t("filters.model")}
            </label>
            <CustomSelect
              options={modelOptions}
              value={
                modelOptions.find(
                  (opt) => opt.value === searchParams.get("model_id")
                ) || null
              }
              onChange={(value) => handleChange("model_id", value.value)}
              placeholder={t("filters.selectModel")}
              isDisabled={!searchParams.get("brand_id")}
            />
          </div>

          {/* Fuel Type */}
          <div>
            <label className="block text-sm font-medium mb-1">
              {t("filters.fuelType")}
            </label>
            <CustomSelect
              options={fuelOptions}
              value={
                fuelOptions.find(
                  (opt) =>
                    opt.value.toString() === searchParams.get("fuel_type")
                ) || null
              }
              onChange={(value) => handleChange("fuel_type", value.value)}
              placeholder={t("filters.selectFuelType")}
            />
          </div>

          {/* Body Type */}
          <div>
            <label className="block text-sm font-medium mb-1">
              {t("filters.bodyType")}
            </label>
            <CustomSelect
              options={body_type.map((body) => ({
                value: body.id,
                label: getTranslation2(body, "name"),
                image: body.image,
              }))}
              value={
                body_type.find(
                  (opt) => opt.id.toString() === searchParams.get("bodyType")
                ) || null
              }
              onChange={(value) => handleChange("bodyType", value.value)}
              placeholder={t("filters.selectBodyType")}
              formatOptionLabel={(option) => (
                <div className="flex justify-between items-center gap-2">
                  <span>{option.label}</span>
                  <img
                    src={option.image}
                    alt={option.label}
                    className="w-10 h-10 object-contain"
                  />
                </div>
              )}
            />
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t("filters.priceRange")}
            </label>
            <Slider
              min={500}
              max={100000}
              step={100}
              value={[
                Number(searchParams.get("MinPrice") || 0),
                Number(searchParams.get("MaxPrice") || 100000),
              ]}
              onValueChange={(values) => {
                handleChange("MinPrice", values[0]);
                handleChange("MaxPrice", values[1]);
              }}
              className="w-full [&_[role=slider]]:bg-red-500 [&_[role=slider]]:border-none [&_[role=slider]]:w-5 [&_[role=slider]]:h-5 [&_[role=slider]]:rounded-full [&_[role=range]]:bg-red-500 [&_[role=track]]:bg-red-200"
            />
            <div className="flex justify-between text-sm text-gray-700 mt-2">
              <span>${searchParams.get("MinPrice") || 0}</span>
              <span>${searchParams.get("MaxPrice") || 100000}</span>
            </div>
          </div>

          {/* Year From */}
          <div>
            <label className="block text-sm font-medium mb-1">
              {t("filters.yearFrom")}
            </label>
            <CustomSelect
              options={yearOptions}
              value={
                yearOptions.find(
                  (opt) => String(opt.value) === searchParams.get("minYear")
                ) || null
              }
              onChange={(value) => handleChange("minYear", value.value)}
              placeholder={t("filters.selectYearFrom")}
            />
          </div>

          {/* Year To */}
          <div>
            <label className="block text-sm font-medium mb-1">
              {t("filters.yearTo")}
            </label>
            <CustomSelect
              options={yearOptions}
              value={
                yearOptions.find(
                  (opt) => String(opt.value) === searchParams.get("maxYear")
                ) || null
              }
              onChange={(value) => handleChange("maxYear", value.value)}
              placeholder={t("filters.selectYearTo")}
            />
          </div>

          {/* Car Status */}
          <div>
            <label className="block text-sm font-medium mb-1">
              {t("filters.status")}
            </label>
            <div className="flex gap-4 justify-around items-center">
              {typeData.map((status) => (
                <label
                  key={status.id}
                  className="cursor-pointer flex items-center gap-2 text-md"
                >
                  <input
                    type="radio"
                    name="status"
                    value={status.id}
                    checked={searchParams.get("type") === status.id.toString()}
                    onChange={(e) => handleChange("type", e.target.value)}
                  />
                  {getTranslation2(status, "name")}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterForm;
