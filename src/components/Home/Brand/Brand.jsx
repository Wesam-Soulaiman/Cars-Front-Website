import React, { useEffect, useState } from "react";
import { LuChevronsUpDown } from "react-icons/lu";
import { Button } from "@/components/ui/button";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import useGetTranslation from "@/utils/useGetTranslation";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

const Brand = ({ brands }) => {
  const navigate = useNavigate();
  const isSmall = useMediaQuery("(max-width: 640px)");
  const isMedium = useMediaQuery("(max-width: 1024px)");
  const { getTranslation2 } = useGetTranslation();
  const { t } = useTranslation();

  const [expanded, setExpanded] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    if (isSmall) {
      setVisibleCount(3);
    } else if (isMedium) {
      setVisibleCount(6);
    } else {
      setVisibleCount(9);
    }
  }, [isSmall, isMedium]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, when: "beforeChildren" },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <div className="container py-8 mx-auto lg:px-10">
      <AnimatePresence mode="wait">
        {!expanded ? (
          <motion.div
            key="horizontal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex justify-between gap-4 p-1 scrollbar-hide"
          >
            {brands?.slice(0, visibleCount).map((brand, index) => (
              <motion.div
                key={brand.id}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ type: "spring", delay: index * 0.05 }}
                className="flex flex-col items-center min-w-[70px] cursor-pointer"
                onClick={() => {
                  navigate(`/carsSearch?brand_id=${brand.id}`);
                }}
              >
                <motion.img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-[6rem] h-[6rem] object-contain cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <p className="uppercase text-[calc(100%-1px)] font-medium text-gray-600">
                  {getTranslation2(brand, "name")}
                </p>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            exit={{ opacity: 0 }}
            className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-4 justify-center items-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {brands?.map((brand, index) => (
              <motion.div
                key={brand.id}
                variants={itemVariants}
                transition={{ type: "spring", delay: index * 0.04 }}
                className="flex flex-col items-center"
                onClick={() => {
                  navigate(`/carsSearch?brand_id=${brand.id}`);
                }}
              >
                <motion.img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-[6rem] h-[6rem] object-contain cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <p className="uppercase text-[calc(100%-1px)] font-medium text-gray-600">
                  {getTranslation2(brand, "name")}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex justify-center mt-6"
      >
        <Button
          onClick={() => setExpanded(!expanded)}
          variant="outline"
          className="text-gray-800 cursor-pointer border-gray-300 rounded-full px-6 py-2 hover:bg-gray-50 transition-colors"
        >
          <span className="font-medium">
            {expanded ? t("btn.show_less") : t("btn.show_more")}
          </span>
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <LuChevronsUpDown className="h-4 w-4 text-red-500" />
          </motion.span>
        </Button>
      </motion.div>
    </div>
  );
};

export default Brand;
