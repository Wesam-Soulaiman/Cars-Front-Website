import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useState } from "react";
import { Button } from "@/components/ui/button";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronsUpDown } from "react-icons/lu";
import { useTranslation } from "react-i18next";

const CarCarousel = ({ carImages }) => {
  const { t, i18n } = useTranslation();
  const [selectedImage, setSelectedImage] = useState(carImages[0]);
  const [expanded, setExpanded] = useState(false);

  const isRTL = i18n.language === "ar";

  return (
    <div className="mx-auto px-4 sm:px-10">
      {/* Main Image */}
      <motion.div
        className="mx-auto mb-4 overflow-hidden rounded-xl shadow-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        key={selectedImage.id}
      >
        <img
          src={selectedImage.photo}
          alt={t("cars.selectedImage")}
          className="w-full h-80 max-h-96 object-contain rounded-xl transition-all duration-300 hover:scale-105"
        />
      </motion.div>

      {/* Toggle Button */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="flex justify-center mb-6"
      >
        <Button
          onClick={() => setExpanded(!expanded)}
          variant="outline"
          className="flex cursor-pointer items-center gap-2 border-2 border-red-500 rounded-full px-6 py-3 hover:bg-red-50"
        >
          <span>
            {expanded ? t("cars.showCarousel") : t("cars.showAllImages")}
          </span>
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <LuChevronsUpDown className="h-4 w-4 text-red-500" />
          </motion.span>
        </Button>
      </motion.div>

      {/* Expanded Grid View */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 mb-6 p-4">
              {carImages.map((image, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image.photo}
                    alt={`${t("cars.image")} ${index + 1}`}
                    className={`w-full h-32 object-cover rounded-lg transition-all ${
                      selectedImage === image ? "ring-4 ring-red-500" : ""
                    }`}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Carousel View */}
      <AnimatePresence>
        {!expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            dir={isRTL ? "rtl" : "ltr"}
          >
            <Carousel
              className="w-full mx-auto"
              opts={{
                direction: isRTL ? "rtl" : "ltr",
              }}
            >
              <CarouselContent className="p-1">
                {carImages.map((image, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/3 sm:basis-1/4 lg:basis-1/6 cursor-pointer"
                    onClick={() => setSelectedImage(image)}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className={`${
                        selectedImage === image
                          ? "ring-2 ring-red-500 rounded-lg"
                          : ""
                      }`}
                    >
                      <img
                        src={image.photo}
                        alt={`${t("cars.image")} ${index + 1}`}
                        className="w-full h-24 object-cover rounded-md"
                      />
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden sm:block">
                <CarouselPrevious className="top-1/2 -translate-y-1/2" />
                <CarouselNext className=" top-1/2 -translate-y-1/2" />
              </div>
            </Carousel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CarCarousel;
