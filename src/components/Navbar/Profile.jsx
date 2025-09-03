import React from "react";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IoPersonCircleSharp } from "react-icons/io5";
import { GrFavorite } from "react-icons/gr";
import { FaBalanceScale } from "react-icons/fa";
import Settings from "./Settings";
import avatar from "../../assets/avatar.png";

const Profile = () => {
  const { i18n, t } = useTranslation();
  const direction = i18n.language === "en" ? "ltr" : "rtl";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        asChild
        className="w-10 h-10 cursor-pointer border border-red-500"
      >
        <Avatar>
          <AvatarImage src={avatar} alt="@shadcn" />
          <AvatarFallback>
            <IoPersonCircleSharp size={60} />
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" style={{ direction }}>
        <DropdownMenuLabel className="flex justify-between items-center w-full text-black p-2 cursor-pointer hover:text-red-500">
          {t("My Favorites")}
          <GrFavorite className="w-5 h-5" />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="flex justify-between items-center w-full text-black p-2 cursor-pointer hover:text-red-500">
          {t("My Car Comparator")}
          <FaBalanceScale className="w-5 h-5" />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="flex justify-between items-center w-full text-black p-2 cursor-pointer hover:text-red-500">
          <Settings />
        </DropdownMenuLabel>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Profile;
