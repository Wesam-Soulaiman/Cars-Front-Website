import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AiOutlineDollar, AiOutlinePhone } from "react-icons/ai";
import { MdFavoriteBorder, MdFavorite } from "react-icons/md";
import {
  FaBalanceScale,
  FaBalanceScaleLeft,
  FaWhatsapp,
  FaShare,
} from "react-icons/fa";
import useCarStore from "@/store/useCarStore";
import { useTranslation } from "react-i18next";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import useGetTranslation from "@/utils/useGetTranslation";

const CarButtons = ({ car }) => {
  const { t } = useTranslation();
  const { getTranslation2 } = useGetTranslation();
  const { favorites, handleFavoriteSwitch, compareItems, handleCompareSwitch } =
    useCarStore();

  const isCompared = compareItems.some((fav) => fav.id === car.id);
  const isFavorite = favorites.some((fav) => fav.id === car.id);
  const [showPhone, setShowPhone] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${getTranslation2(car, "brand_name")} ${getTranslation2(
            car,
            "model_name"
          )}`,
          text: `Check out this ${car.brand} ${car.model} for $${car.price}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  const copyPhoneNumber = () => {
    try {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(car.store_phone);
      } else {
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = car.store_phone;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setShowPhone(true);
      setTimeout(() => setShowPhone(false), 3000);
    } catch (err) {
      console.error("Failed to copy: ", err);
      // Fallback: Show the number anyway
      setShowPhone(true);
    }
  };

  return (
    <motion.div
      className="flex flex-col gap-6 p-6 bg-white w-full rounded-2xl shadow-xl border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Title and Price */}
      <div className="text-center space-y-1">
        <h2 className="text-3xl font-bold text-gray-900">
          {getTranslation2(car, "brand_name")} {"  "}
          {getTranslation2(car, "model_name")}
          <p>{car.year_of_construction}</p>
        </h2>
      </div>

      {/* Primary Action Buttons */}
      <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-4">
        {/* WhatsApp Button */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              className="h-12 gap-3 bg-green-500 hover:bg-green-600 text-white transition-all shadow-md hover:shadow-lg"
              onClick={() =>
                window.open(`https://wa.me/${car.store_phone}`, "_blank")
              }
            >
              <FaWhatsapp size={24} />
              <span className="text-base font-semibold">{t("contactUs")}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>{t("contactViaWhatsapp")}</p>
          </TooltipContent>
        </Tooltip>

        {/* Phone Button */}
        <Button
          className="h-12 gap-3 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white shadow-md hover:shadow-lg relative overflow-hidden"
          onClick={copyPhoneNumber}
        >
          <div className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity"></div>
          <AiOutlinePhone size={24} />
          <AnimatePresence mode="wait">
            <motion.span
              key={showPhone ? "shown" : "hidden"}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="text-base font-semibold"
            >
              {showPhone ? (
                <span className="flex items-center gap-2">
                  {car.store_phone}
                  <span className="text-xs bg-white text-gray-900 px-2 py-1 rounded-full animate-pulse">
                    {t("vehicle.copied")}
                  </span>
                </span>
              ) : (
                t("vehicle.showPhoneNumber")
              )}
            </motion.span>
          </AnimatePresence>
        </Button>
      </div>

      {/* Secondary Action Buttons */}
      <div className="grid grid-cols-3 gap-3 md:flex sm:flex-col sm:gap-3">
        {/* Favorite Button */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              className={`h-auto flex items-center justify-center gap-2 p-3 rounded-xl hover:bg-red-50 transition-all ${
                isFavorite ? "text-red-500 bg-red-50" : "text-gray-700"
              }`}
              onClick={() => handleFavoriteSwitch(car)}
            >
              <AnimatePresence mode="wait">
                {isFavorite ? (
                  <motion.div
                    key="filled"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.3 }}
                  >
                    <MdFavorite size={24} className="text-red-500" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="outline"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                  >
                    <MdFavoriteBorder size={24} className="text-red-500" />
                  </motion.div>
                )}
              </AnimatePresence>
              <span className="text-sm font-medium hidden md:inline">
                {isFavorite
                  ? t("vehicle.removeFavorite")
                  : t("vehicle.addFavorite")}
              </span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>
              {isFavorite
                ? t("vehicle.removeFavorite")
                : t("vehicle.addFavorite")}
            </p>
          </TooltipContent>
        </Tooltip>

        {/* Comparison Button */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              className={`h-auto flex items-center justify-center gap-2 p-3 rounded-xl hover:bg-blue-50 transition-all ${
                isCompared ? "text-blue-500 bg-blue-50" : "text-gray-700"
              }`}
              onClick={() => handleCompareSwitch(car)}
            >
              <AnimatePresence mode="wait">
                {isCompared ? (
                  <motion.div
                    key="left"
                    animate={{ rotate: [0, -10, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    <FaBalanceScaleLeft size={24} className="text-blue-500" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="normal"
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    <FaBalanceScale size={24} className="text-blue-500" />
                  </motion.div>
                )}
              </AnimatePresence>
              <span className="text-sm font-medium hidden md:inline">
                {isCompared
                  ? t("vehicle.removeCompare")
                  : t("vehicle.addCompare")}
              </span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>
              {isCompared
                ? t("vehicle.removeCompare")
                : t("vehicle.addCompare")}
            </p>
          </TooltipContent>
        </Tooltip>

        {/* Share Button */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              className="h-auto flex items-center justify-center gap-2 p-3 rounded-xl hover:bg-green-50 transition-all text-green-600 bg-green-50"
              onClick={handleShare}
            >
              <motion.div
                animate={copied ? { rotate: [0, 15, -15, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                <FaShare size={24} className="text-green-600" />
              </motion.div>
              <span className="text-sm font-medium hidden md:inline">
                {t("vehicle.shareWithFriends")}
              </span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>{t("vehicle.shareWithFriends")}</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </motion.div>
  );
};

export default CarButtons;
