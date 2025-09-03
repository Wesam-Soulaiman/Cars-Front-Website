import { useQuery } from "@tanstack/react-query";
import { request } from "./baseRequest";

// Get
export const useGetShowroomsFilter = ({ col, value }) => {
  const getFilters = () => {
    return request({
      url: "/getFilterStore",
      params: { col: col, value: value },
    });
  };

  return useQuery({
    queryKey: ["get-filters-store", col, value],
    queryFn: getFilters,
  });
};
