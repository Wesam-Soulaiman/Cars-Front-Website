import { useSearchParams } from "react-router-dom";
import { useMemo } from "react";

export const useQueryParams = () => {
  const [searchParams] = useSearchParams();
  return useMemo(() => {
    const obj = {};
    for (const [key, value] of searchParams.entries()) {
      obj[key] = value;
    }
    return obj;
  }, [searchParams]);
};
