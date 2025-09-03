import * as Yup from "yup";

export const initialValues = {
  brand: null,
  model: null,
  fuel: null,
  body: null,
  status: null,
  yearFrom: null,
  yearTo: null,
  priceMin: "",
  priceMax: "",
};

export const validationSchema = Yup.object({
  priceMin: Yup.number().min(0, "Min must be 0 or more").nullable(),
  priceMax: Yup.number().min(0, "Max must be 0 or more").nullable(),
});
