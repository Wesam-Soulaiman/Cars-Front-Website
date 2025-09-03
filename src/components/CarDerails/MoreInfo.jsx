import React from "react";
import { FaCheckCircle } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import useGetTranslation from "@/utils/useGetTranslation";

const MoreInfo = ({ features }) => {
  const { getTranslation2 } = useGetTranslation();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center gap-3 border rounded-xl px-4 py-3 text-sm text-gray-700 font-medium bg-white hover:bg-gray-50 transition-colors"
        >
          <FaCheckCircle size={20} className="text-green-500 flex-shrink-0" />
          <span>{getTranslation2(feature, "name")}</span>
        </motion.div>
      ))}
    </div>
  );
};

export default MoreInfo;
