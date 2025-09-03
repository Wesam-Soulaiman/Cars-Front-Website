import React from "react";
import { Button } from "@/components/ui/button";
import { MdArrowOutward } from "react-icons/md";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

const AvailableCars = ({ carsAvailable }) => {
  const { t, i18n } = useTranslation("home");
  const isRTL = i18n.language === "ar";
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col items-center max-md:text-center space-y-4 md:space-y-6 p-6 md:p-8 2xl:p-10 bg-white max-md:shadow-lg rounded-xl lg:rounded-2xl lg:order-first lg:self-start border border-gray-100 hover:shadow-md transition-shadow duration-300 ${
        isRTL ? "text-right" : "text-left"
      }`}
    >
      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="text-gray-600 text-lg md:text-base font-medium tracking-wide"
      >
        {t("home.find_cars")}
      </motion.p>

      {/* Main Heading */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <h1 className="text-2xl md:text-3xl lg:text-2xl font-bold text-gray-900 mb-1">
          <span className="font-extrabold bg-gradient-to-r from-red-500 to-red-600 text-transparent bg-clip-text">
            {carsAvailable}+
          </span>{" "}
          {t("home.vehicles_available")}
        </h1>
        <div
          className={`h-1 w-16 md:w-20 bg-gradient-to-r from-red-400 to-red-600 rounded-full mt-2 ${
            isRTL ? "ml-auto" : "mr-auto"
          }`}
        />
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-row max-sm:flex-col lg:flex-col gap-2 w-full max-w-xs md:max-w-none justify-center"
      >
        <Button
          className="bg-red-500 cursor-pointer hover:bg-red-600 text-white px-6 py-5 rounded-xl flex items-center gap-2 transition-all duration-300 group shadow-sm hover:shadow-md"
          onClick={() => {
            navigate("/showrooms");
          }}
        >
          <span>{t("home.view_showrooms")}</span>
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="group-hover:text-red-200 transition-colors"
          >
            <MdArrowOutward size={18} />
          </motion.span>
        </Button>

        <Button
          variant="outline"
          className="border-red-500 cursor-pointer text-red-500 hover:text-red-600 hover:border-red-600 px-6 py-5 rounded-xl flex items-center gap-2 transition-all duration-300 group shadow-sm hover:shadow-md bg-white/90"
          onClick={() => {
            navigate("/joinUs");
          }}
        >
          <span>{t("home.contact_us")}</span>
          <motion.span
            animate={{ rotate: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="group-hover:text-red-400 transition-colors"
          >
            <MdArrowOutward size={18} />
          </motion.span>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default AvailableCars;
