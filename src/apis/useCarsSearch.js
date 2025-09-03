import { useQuery } from "@tanstack/react-query";
import { request } from "./baseRequest";

export const useCarsSearch = (params) => {
  const queryString = new URLSearchParams(params).toString();

  const getCars = () => {
    return request({
      url: `/searchProduct?${queryString}`,
    });
  };
  return useQuery({
    queryKey: ["carsSearch", queryString],
    queryFn: getCars,
    keepPreviousData: true,
  });
};
