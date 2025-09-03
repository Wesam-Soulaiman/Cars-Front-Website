import { useQuery } from "@tanstack/react-query";
import { request } from "./baseRequest";
import { useTranslation } from "react-i18next";

export const useShowroomsSearch = (params) => {
  const { i18n } = useTranslation();
  const queryString = new URLSearchParams(params).toString();

  const getShowrooms = () => {
    const apiParams = { ...params };
    if (i18n.language === "ar") {
      if (apiParams.name) {
        apiParams.name_ar = apiParams.name;
        delete apiParams.name;
      }
      if (apiParams.address) {
        apiParams.address_ar = apiParams.address;
        delete apiParams.address;
      }
    }
    const langQueryString = new URLSearchParams(apiParams).toString();

    return request({
      url: `/searchStores?${langQueryString}`,
    });
  };

  return useQuery({
    queryKey: ["showroomsSearch", queryString, i18n.language],
    queryFn: getShowrooms,
    keepPreviousData: true,
  });
};
