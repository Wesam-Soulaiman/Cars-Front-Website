import { useQuery } from "@tanstack/react-query";
import { request } from "./baseRequest";

// Get
export const useGetBrandModelsFilter = () => {
  const getFilters = () => {
    return request({
      url: "/getFilter",
    });
  };

  return useQuery({
    queryKey: ["get-filters"],
    queryFn: getFilters,
  });
};
