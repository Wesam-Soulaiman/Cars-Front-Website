import React from "react";
import Navigation from "@/components/Navbar/Navigation";
import Logo from "../Logo";
import Profile from "./Profile";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import MobileDrawer from "./MobileDrawer";
import MediumSheet from "./MediumSheet";

const Navbar = () => {
  const isMobileScreen = useMediaQuery("(max-width: 500px)");
  const isLgScreen = useMediaQuery("(min-width: 1100px)");

  return (
    <div className="fixed top-0 left-0 w-full h-20 bg-gray-900 shadow-md border-b border-gray-800 z-50">
      <div className="flex justify-between items-center p-3 text-white  mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-4">
          {!isLgScreen && (isMobileScreen ? <MobileDrawer /> : <MediumSheet />)}
          <Profile />
        </div>
        {isLgScreen && <Navigation />}

        <Logo />
      </div>
    </div>
  );
};

export default Navbar;
