import React from "react";
import { IoLocationSharp } from "react-icons/io5";
import { FaPhone, FaWhatsapp } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import useGetTranslation from "@/utils/useGetTranslation";

const OwnerInfo = ({ ownerDetails }) => {
  const { t } = useTranslation();
  const { getTranslation2 } = useGetTranslation();

  const details = [
    {
      icon: <IoPerson size={20} className="text-red-500" />,
      label: t("owner"),
      value: getTranslation2(ownerDetails, "store_name") || t("notSpecified"),
    },
    {
      icon: <FaPhone size={18} className="text-red-500" />,
      label: t("phoneNumber"),
      value: ownerDetails?.store_phone || t("notSpecified"),
    },
    {
      icon: <IoLocationSharp size={20} className="text-red-500" />,
      label: t("location"),
      value:
        getTranslation2(ownerDetails, "store_address") || t("notSpecified"),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
      {details.map((detail, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex justify-between items-center border rounded-xl p-4 w-full text-md bg-white hover:bg-gray-50 transition-colors"
        >
          <span className="flex items-center gap-2 font-medium text-gray-700">
            {detail.icon} {detail.label}:
          </span>
          <span className="text-gray-900 font-semibold max-w-[120px] truncate">
            {detail.value}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default OwnerInfo;
