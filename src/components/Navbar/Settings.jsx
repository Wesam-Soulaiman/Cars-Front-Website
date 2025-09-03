import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FiSettings } from "react-icons/fi";
import { IoLanguage } from "react-icons/io5";
import { MdFullscreen } from "react-icons/md";

const Settings = () => {
  const { i18n, t } = useTranslation();
  const direction = i18n.language === "en" ? "ltr" : "rtl";
  const [isFullScreen, setIsFullScreen] = useState(false);

  const handleFullScreen = (value) => {
    if (value === "enable") {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      }
      setIsFullScreen(true);
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
      setIsFullScreen(false);
    }
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex justify-between items-center w-full text-black cursor-pointer hover:text-red-500">
          Settings
          <FiSettings className="w-5 h-5" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" style={{ direction }}>
        <DropdownMenuLabel className="flex justify-between items-center w-full text-black p-2">
          {t("Language")}
          <IoLanguage className="w-5 h-5" />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={i18n.language}
          onValueChange={i18n.changeLanguage}
        >
          <DropdownMenuRadioItem className="hover:text-red-500" value="en">
            English
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem className="hover:text-red-500" value="ar">
            Arabic
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="flex justify-between items-center w-full text-black p-2">
          {t("Fullscreen")}
          <MdFullscreen className="w-5 h-5" />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={isFullScreen ? "enable" : "disable"}
          onValueChange={handleFullScreen}
        >
          <DropdownMenuRadioItem className="hover:text-red-500" value="enable">
            Enable
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem className="hover:text-red-500" value="disable">
            Disable
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Settings;
