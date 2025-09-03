import { useQuery } from "@tanstack/react-query";
import { request } from "./baseRequest";

// Get
export const useGetFAQ = ({ page, pageSize }) => {
  const getFAQ = () => {
    return request({
      url: "/FQA",
      params: {
        page: page,
        per_page: pageSize,
      },
    });
  };

  return useQuery({
    queryKey: ["get-FAQ", page, pageSize],
    queryFn: getFAQ,
    keepPreviousData: true,
  });
};
