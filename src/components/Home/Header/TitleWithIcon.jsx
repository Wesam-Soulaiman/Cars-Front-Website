import React from "react";
import { IoCarSport } from "react-icons/io5";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const TitleWithIcon = ({ text }) => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const textVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1 },
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1 },
  };

  return (
    <motion.div
      className="flex items-center w-full text-center relative"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false }}
    >
      <motion.h2
        className="font-bold whitespace-nowrap mr-4 text-xl lg:text-2xl text-gray-800"
        variants={textVariants}
        transition={{ type: "spring", stiffness: 120 }}
      >
        {t(text)}
      </motion.h2>

      <div className="flex items-center flex-1">
        <motion.div
          className="flex-1 h-0.5 bg-gradient-to-r from-red-400 to-red-600"
          variants={lineVariants}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />

        <motion.div
          className="mx-4"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <IoCarSport className="text-red-500 text-3xl lg:text-4xl transition-all duration-300 hover:text-red-600 hover:drop-shadow-lg" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default TitleWithIcon;
