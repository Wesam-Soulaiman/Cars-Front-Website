import React from "react";
import { useTranslation } from "react-i18next";
import carAbout from "../../assets/car-about-us.png";
import { FaTrafficLight } from "react-icons/fa";
import { GiCarWheel } from "react-icons/gi";
import { TbSteeringWheelFilled } from "react-icons/tb";
import {
  BsFillFuelPumpDieselFill,
  BsFillLightningChargeFill,
} from "react-icons/bs";
import { Button } from "../ui/button";
import { MdArrowOutward } from "react-icons/md";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router";

export const WhyChoose = () => {
  const navigate = useNavigate();

  const { t } = useTranslation();

  return (
    <section className="container mt-16 max-lg:mt-8 mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center flex flex-col lg:flex-row-reverse items-center justify-center lg:gap-16">
        {/* Floating Icons and Car Image */}
        <div className="relative lg:w-1/2 mb-8 lg:mb-0">
          <div className="flex justify-center relative items-center gap-4 text-[#99a1af] mb-8">
            <FaTrafficLight
              className="absolute increase-brightness transform max-sm:translate-x-40 translate-x-56 translate-y-16"
              size={32}
            />
            <BsFillFuelPumpDieselFill
              className="absolute increase-brightness transform translate-x-32"
              size={32}
            />
            <BsFillLightningChargeFill
              className="absolute increase-brightness transform -translate-y-7"
              size={32}
            />
            <GiCarWheel
              className="absolute transform increase-brightness -translate-x-32"
              size={32}
            />
            <TbSteeringWheelFilled
              className="absolute increase-brightness transform max-sm:-translate-x-40 -translate-x-56 translate-y-20"
              size={32}
            />
          </div>
          <div>
            <img
              className="w-96 max-sm:w-72 h-auto mx-auto object-contain"
              src={carAbout}
              alt={t("whyChoose.carAltText")}
            />
          </div>
        </div>

        <motion.div
          className="lg:w-1/2 text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.p
            className="text-xl text-gray-600 leading-relaxed tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {t("whyChoose.description1")}
            <span className=" font-semibold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              {t("whyChoose.brandName")}
            </span>
            {t("whyChoose.description2")}
          </motion.p>

          <motion.div
            className="text-lg text-gray-700 space-y-3 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="hover:text-gray-900 transition-colors duration-300">
              {t("whyChoose.callToAction1")}
            </p>
            <p className="hover:text-gray-900 transition-colors duration-300">
              {t("whyChoose.callToAction2")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              onClick={() => {
                navigate("/joinUs");
              }}
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-4 text-lg cursor-pointer rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <span className="font-semibold tracking-wide">
                {t("whyChoose.joinButton")}
              </span>
              <MdArrowOutward
                className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                size={22}
              />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
