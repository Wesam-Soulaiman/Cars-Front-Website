import React, { useMemo } from "react";
import { Badge } from "../ui/badge";
import { useFormikContext } from "formik";

const SelectedFilters = () => {
  const formik = useFormikContext();

  const handleRemoveFilter = (key) => {
    formik.setFieldValue(key, null);
  };

  const selectedFilters = useMemo(() => {
    const labels = {
      brand: "Brand",
      model: "Model",
      fuel: "Fuel",
      body: "Body",
      status: "Status",
      yearFrom: "From Year",
      yearTo: "To Year",
      priceMin: "Min Price",
      priceMax: "Max Price",
    };
    return Object.entries(formik.values)
      .filter(([, v]) => v && v !== "")
      .map(([key, val]) => ({
        key,
        label: labels[key] || key,
        value:
          typeof val === "object" && val !== null && "label" in val
            ? val.label
            : val,
      }));
  }, [formik.values]);

  return (
    <div>
      {selectedFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {selectedFilters.map((filter) => (
            <Badge
              key={filter.key}
              className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-2 rounded-full"
            >
              {filter.label}: {filter.value}
              <button
                type="button"
                onClick={() => handleRemoveFilter(filter.key)}
                className="cursor-pointer ml-1 text-red-600 hover:text-red-800"
              >
                ×
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectedFilters;
