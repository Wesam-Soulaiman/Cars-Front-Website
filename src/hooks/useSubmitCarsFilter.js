import { useNavigate } from "react-router-dom";

export function useSubmitCarsFilter() {
  const navigate = useNavigate();

  return function submitFilters(values) {
    const params = new URLSearchParams();

    Object.entries(values).forEach(([key, value]) => {
      if (value !== undefined && value !== "" && value !== null) {
        params.set(key, value);
      }
    });

    navigate(`/carsSearch?${params.toString()}`);
  };
}
