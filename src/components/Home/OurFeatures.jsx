import React from "react";
import { Feature } from "./Feature";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { featuresData } from "../../data/definitions";
import { useTranslation } from "react-i18next";

export const OurFeatures = () => {
  const { t } = useTranslation();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {featuresData.map((feature, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <Feature
              title={t(feature.title)}
              description={t(feature.description)}
              icon={feature.icon}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
