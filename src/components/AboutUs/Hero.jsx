import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import image from "../../assets/about.webp";
import { Button } from "../ui/button";
import { useNavigate } from "react-router";

export const Hero = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div
      className="relative bg-cover bg-center mb-6"
      style={{
        backgroundImage: `url(${image})`,
      }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative container mx-auto px-6 py-24">
        <div className="flex flex-col lg:flex-row justify-center items-center">
          <div className="w-full lg:w-7/12 text-center">
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg"
              >
                {t("about.title")}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl text-white drop-shadow-md"
              >
                {t("about.subtitle")}
              </motion.p>
              <div className="mt-8">
                <Button
                  onClick={() => {
                    navigate("/joinUs");
                  }}
                  className="px-8 py-3 cursor-pointer bg-red-600 text-white text-md font-semibold rounded-lg hover:bg-red-700 transition duration-300"
                >
                  {t("btn.join")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
