// Showroom.js
import { IoCarSportSharp } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { FaLocationDot, FaPhone } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import useGetTranslation from "@/utils/useGetTranslation";

const Showroom = ({ showroom }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const { getTranslation2 } = useGetTranslation();

  const handleWhatsAppClick = () => {
    const phoneNumber = showroom.whatsapp_phone || showroom.phone;
    if (phoneNumber) {
      const cleanedNumber = phoneNumber.replace(/\D/g, "");
      window.open(`https://wa.me/+963${cleanedNumber}`, "_blank");
    }
  };

  return (
    <div className="p-4 lg:p-6 w-full">
      <div className="flex flex-col gap-6">
        {/* Showroom Name */}
        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl lg:text-4xl font-bold text-gray-800 text-center xl:text-left"
        >
          {getTranslation2(showroom, "name")}
        </motion.h3>

        {/* Showroom Details */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-2"
        >
          {/* Address */}
          <div className="flex items-start gap-4">
            <FaLocationDot
              className="text-red-500 mt-1 flex-shrink-0"
              size={20}
            />
            <p className="text-gray-600 text-lg leading-relaxed">
              {getTranslation2(showroom, "address")}
            </p>
          </div>

          {/* Available Cars */}
          <div className="flex items-center gap-4">
            <IoCarSportSharp className="text-red-500 flex-shrink-0" size={25} />
            <p className="text-gray-600 text-lg">
              {showroom.count_products} {t("showroom.availableCars")}
            </p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mt-2 justify-center xl:justify-start"
        >
          {/* WhatsApp Button */}
          <Button
            onClick={handleWhatsAppClick}
            variant="ghost"
            className="flex items-center justify-center gap-3 border-2 border-green-500 text-green-600 hover:bg-green-50 hover:border-green-600 px-6 py-3 rounded-xl transition-all text-base font-medium w-full sm:w-auto"
          >
            {isRTL ? (
              <>
                <FaWhatsapp size={22} />
                {t("showroom.contactUs")}
              </>
            ) : (
              <>
                {t("showroom.contactUs")}
                <FaWhatsapp size={22} />
              </>
            )}
          </Button>

          {/* Phone Button */}
          <Button
            onClick={() => (window.location.href = `tel:${showroom.phone}`)}
            variant="default"
            className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition-all text-base font-medium w-full sm:w-auto"
          >
            {isRTL ? (
              <>
                <FaPhone size={20} />
                {showroom.phone ?? t("showroom.defaultPhone")}
              </>
            ) : (
              <>
                {showroom.phone ?? t("showroom.defaultPhone")}
                <FaPhone size={20} />
              </>
            )}
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Showroom;
