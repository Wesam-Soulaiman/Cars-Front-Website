import { useTranslation } from "react-i18next";
import ProgressBar from "../../components/ProgressBar";
import useMount from "../../hooks/useMount";
import { Outlet } from "react-router";
import Navbar from "@/components/Navbar/Navbar";
import { ToTop } from "@/components/ToTop/ToTop";
import Footer from "@/components/Footer";
const CarLayout = () => {
  const { i18n } = useTranslation();
  const direction = i18n.language === "en" ? "ltr" : "rtl";

  const mount = useMount();
  if (!mount) return <ProgressBar />;

  return (
    <div style={{ direction }}>
      <Navbar direction={direction} />
      <div className="mt-20">
        <Outlet />
      </div>
      <Footer />
      <ToTop />
    </div>
  );
};

export default CarLayout;
