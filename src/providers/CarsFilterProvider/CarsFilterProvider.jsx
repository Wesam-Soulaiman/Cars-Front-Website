import { useFormik } from "formik";
import { FormikProvider } from "formik";
import { initialValues, validationSchema } from "./filterFormikConfig";
import { useSubmitCarsFilter } from "@/hooks/useSubmitCarsFilter";

const CarsFilterProvider = ({ children }) => {
  const handleSubmit = useSubmitCarsFilter();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleSubmit,
  });

  return <FormikProvider value={formik}>{children}</FormikProvider>;
};

export default CarsFilterProvider;
