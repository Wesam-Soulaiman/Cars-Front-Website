import { useEffect, useState } from "react";
import CustomSelect from "../Custom/CustomSelect";
import { useTranslation } from "react-i18next";
import Loader from "../Loader";
import useGetTranslation from "@/utils/useGetTranslation";
import { useGetBrandModelsFilter } from "@/apis/useBrandModelsFilter";

const ShowroomFilter = ({ filters, setFilters }) => {
  const { t } = useTranslation();
  const { data, isLoading, isError } = useGetBrandModelsFilter();
  const { getTranslation2 } = useGetTranslation();

  const [brandOptions, setBrandOptions] = useState([]);
  const [modelOptions, setModelOptions] = useState([]);

  useEffect(() => {
    if (data?.data?.data?.brandsWithModels) {
      const brands = data.data.data.brandsWithModels.map((brand) => ({
        value: brand.id,
        label: getTranslation2(brand, "name"),
        logo: brand.logo,
        models: brand.models,
      }));
      setBrandOptions(brands);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  useEffect(() => {
    if (!filters.brand) {
      setModelOptions([]);
      return;
    }

    const selectedBrand = brandOptions.find(
      (brand) => brand.value === filters.brand.value
    );

    if (selectedBrand) {
      const models = selectedBrand.models.map((model) => ({
        value: model.id,
        label: getTranslation2(model, "name"),
      }));
      setModelOptions(models);
    } else {
      setModelOptions([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.brand, brandOptions]);

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="text-red-500 text-center py-4">
        {t("errors.filterLoading")}
      </div>
    );

  const handleChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "brand" ? { model: null } : {}),
    }));
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
      <div className="w-full sm:w-1/2 lg:w-1/4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t("filters.brand")}
        </label>
        <CustomSelect
          options={brandOptions}
          value={filters.brand}
          onChange={(value) => handleChange("brand", value)}
          placeholder={t("filters.selectBrand")}
          getOptionValue={(option) => option.value}
          getOptionLabel={(option) => option.label}
          formatOptionLabel={(option) => (
            <div className="flex justify-between items-center gap-2">
              <span>{option.label}</span>
              {option.logo && (
                <img
                  src={option.logo}
                  alt={option.label}
                  className="w-8 h-8 object-contain"
                />
              )}
            </div>
          )}
        />
      </div>

      <div className="w-full sm:w-1/2 lg:w-1/4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t("filters.model")}
        </label>
        <CustomSelect
          options={modelOptions}
          value={filters.model}
          onChange={(value) => handleChange("model", value)}
          placeholder={t("filters.selectModel")}
          isDisabled={!filters.brand}
          getOptionValue={(option) => option.value}
          getOptionLabel={(option) => option.label}
          noOptionsMessage={() => t("filters.noModelsAvailable")}
        />
      </div>
    </div>
  );
};

export default ShowroomFilter;
