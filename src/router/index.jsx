import { createBrowserRouter } from "react-router-dom";
// import errorsRoutes from "./errorsRoutes";
import { websiteRoutes } from "./websiteRoutes";

export const appRouter = () => {
  return createBrowserRouter([
    websiteRoutes,
    // ...errorsRoutes,
  ]);
};
