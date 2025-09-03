import { useQuery } from "@tanstack/react-query";
import { request } from "./baseRequest";

export const useGetCarDetails = (id) => {
  const getCarDetails = () => {
    return request({
      url: `/products/${id}`,
    });
  };

  const query = useQuery({
    queryKey: [`get-car-details`, id],
    queryFn: getCarDetails,
    enabled: !!id,
  });

  return query;
};
