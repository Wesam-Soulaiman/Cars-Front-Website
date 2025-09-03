import React from "react";
import { MdArrowOutward } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IoCarSportSharp } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import useGetTranslation from "@/utils/useGetTranslation";
import { useTranslation } from "react-i18next";

const CarShowroomCard = ({ showroom }) => {
  const navigate = useNavigate();
  const { getTranslation2 } = useGetTranslation();
  const { t } = useTranslation();

  const handleDetailsClick = () => {
    navigate(`/carShowroomDetails/${showroom.id}`);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col">
      <div className="w-full aspect-[1/1] overflow-hidden rounded-lg">
        <img
          src={showroom.photo}
          alt={showroom.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2 text-center">
          <h3 className="text-xl font-semibold truncate max-w-full">
            {" "}
            {getTranslation2(showroom, "name")}
          </h3>
          <div className="flex items-center justify-center gap-1 min-w-0">
            <FaLocationDot className="text-red-500 shrink-0" />
            <p className="text-gray-500 truncate max-w-full">
              {getTranslation2(showroom, "address")}
            </p>
          </div>
        </div>

        <hr className="my-4 border-gray-300" />

        <div className="flex flex-wrap justify-around gap-2 items-center mt-auto">
          <Button
            onClick={handleDetailsClick}
            className="bg-red-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-red-600 cursor-pointer"
          >
            {t("btn.details")} <MdArrowOutward size={20} />
          </Button>
          <Badge className="bg-gray-400 text-white px-6 py-3 rounded-lg flex items-center gap-2">
            <IoCarSportSharp />
            {showroom.count_products}
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default CarShowroomCard;
