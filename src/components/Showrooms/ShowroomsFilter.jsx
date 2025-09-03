import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import CustomSelect from "../Custom/CustomSelect";
import { useFormik } from "formik";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useGetShowroomsFilter } from "@/apis/useShowroomsFilter";
import debounce from "lodash/debounce";

const ShowroomsFilter = ({ handleSearch }) => {
  const { t, i18n } = useTranslation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [nameInput, setNameInput] = useState("");
  const [addressInput, setAddressInput] = useState("");

  // Determine which column to use based on language
  const nameCol = i18n.language === "ar" ? "name_ar" : "name";
  const addressCol = i18n.language === "ar" ? "address_ar" : "address";

  // Fetch names based on input
  const { data: names, isLoading: isLoadingNames } = useGetShowroomsFilter({
    col: nameCol,
    value: nameInput,
  });

  // Fetch addresses based on input
  const { data: addresses, isLoading: isLoadingAddresses } =
    useGetShowroomsFilter({
      col: addressCol,
      value: addressInput,
    });

  // Convert API data to select options
  const nameOptions =
    names?.data?.data.map((item) => ({
      value: i18n.language === "ar" ? item.name_ar : item.name,
      label: i18n.language === "ar" ? item.name_ar : item.name,
    })) || [];

  const addressOptions =
    addresses?.data?.data.map((item) => ({
      value: i18n.language === "ar" ? item.address_ar : item.address,
      label: i18n.language === "ar" ? item.address_ar : item.address,
    })) || [];

  // Debounced input handlers
  const handleNameInputChange = debounce((inputValue) => {
    setNameInput(inputValue);
  }, 300);

  const handleAddressInputChange = debounce((inputValue) => {
    setAddressInput(inputValue);
  }, 300);

  const formik = useFormik({
    initialValues: {
      name: searchParams.get("name")
        ? { value: searchParams.get("name"), label: searchParams.get("name") }
        : null,
      address: searchParams.get("address")
        ? {
            value: searchParams.get("address"),
            label: searchParams.get("address"),
          }
        : null,
    },
  });

  useEffect(() => {
    const params = new URLSearchParams();

    if (formik.values.name) params.set("name", formik.values.name.value);
    if (formik.values.address)
      params.set("address", formik.values.address.value);

    navigate(`?${params.toString()}`);
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.name, formik.values.address]);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
      <div className="w-full sm:w-1/2 lg:w-1/4">
        <label className="block text-sm font-medium mb-1 text-gray-700">
          {t("showrooms.filter.name")}
        </label>
        <CustomSelect
          options={nameOptions}
          value={formik.values.name}
          onChange={(value) => formik.setFieldValue("name", value)}
          onInputChange={handleNameInputChange}
          isLoading={isLoadingNames}
          isSearchable
          placeholder={t("showrooms.selectName")}
        />
      </div>
      <div className="w-full sm:w-1/2 lg:w-1/4">
        <label className="block text-sm font-medium mb-1 text-gray-700">
          {t("showrooms.filter.address")}
        </label>
        <CustomSelect
          options={addressOptions}
          value={formik.values.address}
          onChange={(value) => formik.setFieldValue("address", value)}
          onInputChange={handleAddressInputChange}
          isLoading={isLoadingAddresses}
          isSearchable
          placeholder={t("showrooms.selectAddress")}
        />
      </div>
    </div>
  );
};

export default ShowroomsFilter;
