import React from "react";
import { useTranslation } from "react-i18next";
import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router";

const Service = ({ imageSrc, title, description, link }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div
      className="w-full h-full cursor-pointer"
      onClick={() => {
        navigate(link);
      }}
    >
      <div className="relative bg-white shadow-lg hover:shadow-xl p-8 text-center rounded-lg transition-all duration-300 ease-in-out transform group hover:-translate-y-2 h-full flex flex-col items-center border border-gray-100">
        {/* Image */}
        <div className="mb-4 p-4 bg-gray-50 rounded-full">
          <img
            src={imageSrc}
            alt={t(title)}
            className="w-16 h-16 mx-auto object-contain"
          />
        </div>

        {/* Text content */}
        <div className="flex-1 flex flex-col items-center text-center">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">
            {t(title)}
          </h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-10">
            {t(description)}
          </p>
        </div>

        {/* Arrow icon */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-red-500 transition-all duration-300 group-hover:scale-110">
            <FiArrowRight className="text-gray-600 group-hover:text-white transition-all duration-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;
