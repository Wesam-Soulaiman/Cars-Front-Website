import { useQuery } from "@tanstack/react-query";
import { request } from "./baseRequest";

// Get
export const useGetOffers = ({ page, pageSize }) => {
  const getOffers = () => {
    return request({
      url: "/offer",
      params: {
        page: page,
        per_page: pageSize,
      },
    });
  };

  return useQuery({
    queryKey: ["get-offers", page, pageSize],
    queryFn: getOffers,
    keepPreviousData: true,
  });
};
