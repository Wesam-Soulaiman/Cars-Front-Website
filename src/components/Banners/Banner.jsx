import useGetTranslation from "@/utils/useGetTranslation";
import React, { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";

const Banner = ({ banners }) => {
  const [bannerNum, setBannerNum] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const bannerRef = useRef(null);
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const { getTranslation2 } = useGetTranslation();
  const currentBanner = banners[bannerNum];

  useEffect(() => {
    const interval = setInterval(() => {
      nextBanner();
    }, 3000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [banners.length, bannerNum]);

  // Touch handlers
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 50) {
      nextBanner();
    }

    if (touchStart - touchEnd < -50) {
      prevBanner();
    }
  };

  const nextBanner = () => {
    setBannerNum((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  const prevBanner = () => {
    setBannerNum((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  return (
    <div
      className="relative w-full max-sm:aspect-[3/2] max-xl:aspect-[5/2] aspect-[3/1] overflow-hidden"
      ref={bannerRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Banner Image */}
      <div className="absolute inset-0 w-full h-full transition-transform duration-500 ease-in-out">
        <img
          src={getTranslation2(currentBanner, "photo")}
          className={`w-full h-full object-fill border-4 border-white rounded-2xl ${
            isRTL ? "lg:rounded-br-[150px]" : "lg:rounded-bl-[150px]"
          }`}
          alt="Banner"
        />
      </div>

      {/* Navigation Dots */}
      <div
        className={`absolute bottom-5 ${
          isRTL ? "right-1/8" : "left-1/8"
        } flex space-x-2 lg:space-x-3`}
      >
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setBannerNum(index)}
            className={`transition-all duration-300 ${
              bannerNum === index
                ? "w-6 bg-red-500"
                : "w-3 bg-white bg-opacity-50 hover:bg-opacity-100"
            } h-3 rounded-full cursor-pointer`}
            aria-label={`Go to banner ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
