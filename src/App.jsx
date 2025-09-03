import React, { useEffect } from "react";
import { RouterProvider } from "react-router";
import { appRouter } from "./router";
import RTL from "./components/RTL";
import "./i18n";
import "../src/App.css";
import { useTranslation } from "react-i18next";

const App = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);

  return (
    <RTL>
      <RouterProvider router={appRouter()} />
    </RTL>
  );
};

export default App;
