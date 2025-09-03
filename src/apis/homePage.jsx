import { useQuery } from "@tanstack/react-query";
import { request } from "./baseRequest";

export const useGetHomePage = () => {
  const getHomePage = () => {
    return request({
      url: "/homepage",
    });
  };

  return useQuery({
    queryKey: ["get-home-page"],
    queryFn: getHomePage,
  });
};
