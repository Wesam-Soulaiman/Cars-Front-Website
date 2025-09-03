import React, { useEffect, useState } from "react";
import { ServicesData } from "../../data/definitions";
import Service from "./Service";
import { useTranslation } from "react-i18next";
import { LuChevronsUpDown } from "react-icons/lu";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export const OurServices = () => {
  const { t } = useTranslation();

  // Media queries
  const isSmall = useMediaQuery("(max-width: 640px)");
  const isMedium = useMediaQuery("(max-width: 1024px)");

  // States
  const [expanded, setExpanded] = useState(false);
  const [defaultVisibleCount, setDefaultVisibleCount] = useState(5);
  const [visibleCount, setVisibleCount] = useState(5);

  // Update visible count on screen resize
  useEffect(() => {
    const count = isSmall ? 3 : isMedium ? 5 : 5;
    setDefaultVisibleCount(count);

    // If not expanded, keep it clamped to default
    if (!expanded) {
      setVisibleCount(count);
    }
  }, [isSmall, isMedium, expanded]);

  // Handle show more / less
  const toggleExpanded = () => {
    setExpanded((prev) => {
      const newExpanded = !prev;
      setVisibleCount(newExpanded ? ServicesData.length : defaultVisibleCount);
      return newExpanded;
    });
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="text-center mb-8">
        <p className="text-gray-600 max-w-2xl mx-auto">
          {t("services.subheading")}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {ServicesData.slice(0, visibleCount).map((service, index) => (
          <Service
            key={index}
            imageSrc={service.imageSrc}
            title={service.title}
            description={service.description}
            link={service.link}
          />
        ))}
      </div>

      {/* Show More / Show Less button - only on small screens */}
      {isSmall && ServicesData.length > defaultVisibleCount && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex justify-center mt-8"
        >
          <Button
            onClick={toggleExpanded}
            variant="outline"
            className="text-gray-800 border-gray-300 rounded-full px-6 py-2 hover:bg-gray-50 transition-colors"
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
      )}
    </div>
  );
};
