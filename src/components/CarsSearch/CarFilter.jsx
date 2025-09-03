import React from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import DesktopFilter from "./DesktopFilter";
import MobileFilter from "./MobileFilter";

const CarFilter = ({ handleSearch }) => {
  const isLargeScreen = useMediaQuery("(min-width: 500px)");

  return (
    <div>
      {isLargeScreen ? (
        <DesktopFilter handleSearch={handleSearch} />
      ) : (
        <MobileFilter handleSearch={handleSearch} />
      )}
    </div>
  );
};

export default CarFilter;
