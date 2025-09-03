import { useEffect } from "react";
import { useFormikContext } from "formik";
import { useSubmitCarsFilter } from "./useSubmitCarsFilter";

export function useAutoSubmitFilters(enabled) {
  const { values } = useFormikContext();
  const submitFilters = useSubmitCarsFilter();

  useEffect(() => {
    if (!enabled) return;

    submitFilters(values);
  }, [values, enabled]); // Only re-run when values or enabled changes
}
