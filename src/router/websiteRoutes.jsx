import CarDetails from "@/pages/CarDetails";
import CarLayout from "../layouts/CarLayout/CarLayout";
import Home from "../pages/Home";
import CarShowroomDetails from "@/pages/CarShowroomDetails";
import FAQ from "@/pages/FQA";
import AboutUs from "@/pages/AboutUs";
import CarsSearch from "@/pages/CarsSearch";
import CarComparisonTable from "@/pages/CarComparisonTable";
import FavoritePage from "@/pages/favoritePage";
import JoinUs from "@/pages/JoinUs";
import { CarShowrooms } from "@/pages/CarShowrooms";
import Offers from "@/pages/Offers";

export const websiteRoutes = {
  path: "",
  element: <CarLayout />,
  children: [
    {
      path: "offers",
      element: <Offers />,
    },
    {
      path: "home",
      element: <Home />,
    },
    {
      path: "comparison",
      element: <CarComparisonTable />,
    },
    {
      path: "favorite",
      element: <FavoritePage />,
    },
    {
      path: "showrooms",
      element: <CarShowrooms />,
    },
    {
      path: "carShowroomDetails",
      children: [
        {
          path: ":id",
          element: <CarShowroomDetails />,
        },
      ],
    },
    {
      path: "aboutUs",
      element: <AboutUs />,
    },
    {
      path: "carsSearch",
      element: <CarsSearch />,
    },
    {
      path: "carDetails",
      children: [
        {
          path: ":id",
          element: <CarDetails />,
        },
      ],
    },
    {
      path: "faq",
      element: <FAQ />,
    },
    {
      path: "joinUs",
      element: <JoinUs />,
    },
  ],
};
