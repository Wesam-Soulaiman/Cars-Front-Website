import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { request } from "./baseRequest";

export const useGetShowroomDetails = () => {
  const { id } = useParams();

  const getShowroomDetails = () => {
    return request({
      url: `/store/${id}`,
    });
  };

  const query = useQuery({
    queryKey: [`get-showroom-details`, id],
    queryFn: getShowroomDetails,
    enabled: !!id,
  });

  return query;
};
