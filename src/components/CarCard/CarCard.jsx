import React from "react";
import { FaGasPump } from "react-icons/fa";
import { IoPeople } from "react-icons/io5";
import { BsSpeedometer } from "react-icons/bs";
import { GiGearStickPattern } from "react-icons/gi";
import { FaDollarSign } from "react-icons/fa";
import { MdArrowOutward, MdFavorite, MdFavoriteBorder } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FaBalanceScale, FaBalanceScaleLeft } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa6";
import useCarStore from "@/store/useCarStore";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import useGetTranslation from "@/utils/useGetTranslation";
import useGetLabel from "@/utils/useGetLabel";
import { gearsTypesData } from "@/data/gearsTypesData";
import { typeData } from "@/data/typeData";
import { fuelData } from "@/data/fuelData";

const CarCard = ({ car }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { getTranslation2 } = useGetTranslation();
  const { getDataLabel } = useGetLabel();

  const { favorites, handleFavoriteSwitch, compareItems, handleCompareSwitch } =
    useCarStore();

  const isCompared = compareItems.some((fav) => fav.id === car.id);
  const isFavorite = favorites.some((fav) => fav.id === car.id);

  return (
    <li className="bg-white p-4 rounded-lg shadow">
      <div className="relative w-full aspect-[1/1] lg:aspect-[3/2] overflow-hidden rounded ">
        <img
          src={car.main_photo}
          alt={car.name}
          className="w-full h-full object-cover"
        />
        {/* <div className="absolute top-3 right-3">
          <Badge
            variant={car.type === "used" ? "default" : "secondary"}
            className="px-3 py-1"
          >
            صفقة رابحة
          </Badge>
        </div> */}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold truncate">
            {" "}
            {getTranslation2(car, "name")}
          </h3>
          <div className="flex justify-between items-center gap-1">
            <Badge className="text-sm">{car.year_of_construction}</Badge>
            <Badge
              className={`text-sm ${car.type === "used" ? "" : "bg-green-600"}`}
            >
              {getDataLabel(typeData, car.type)}
            </Badge>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-gray-700 text-[16px]">
          <li className="flex items-center gap-2">
            <IoPeople className="text-red-500" size={20} />{" "}
            {car.capacity ?? "4"}
          </li>
          <li className="flex items-center gap-2">
            <FaGasPump className="text-red-500" size={20} />{" "}
            {getDataLabel(fuelData, car.fuel_type)}
          </li>
          <li className="flex items-center gap-2">
            <BsSpeedometer className="text-red-500" size={20} />
            KM {car.mileage}{" "}
          </li>
          <li className="flex items-center gap-2">
            <GiGearStickPattern className="text-red-500" size={20} />{" "}
            <p className=" truncate max-w-full">
              {getDataLabel(gearsTypesData, car.gears)}
            </p>
          </li>
        </ul>
        <p className="my-2 text-lg font-bold flex items-center gap-2">
          <FaDollarSign className="text-red-500" size={20} />
          {car.offer ? (
            <>
              <span className="line-through text-gray-500">
                {car.old_price}
              </span>
              <span className="w-px h-5 bg-red-500" />
              <span className="text-red-500">{car.price}</span>
            </>
          ) : (
            <span>{car.price}</span>
          )}
        </p>

        <hr className="my-4 border-gray-300" />
        <div className="flex justify-evenly flex-wrap-reverse items-center gap-3 mt-4">
          <Button
            onClick={() => {
              navigate(`/carDetails/${car.id}`);
            }}
            className="bg-red-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-red-600 cursor-pointer"
          >
            {t("btn.details")}
            <MdArrowOutward size={20} />
          </Button>
          <div className="flex justify-between items-center gap-1">
            {/* Favorite Button */}
            <motion.div
              className="flex items-center justify-between w-full text-sm lg:text-md font-semibold py-2"
              whileHover={{ scale: 1.02 }}
            >
              <Button
                variant="ghost"
                className="text-red-500 border rounded-full p-3 py-5 hover:bg-red-100 cursor-pointer"
                onClick={() => handleFavoriteSwitch(car)}
              >
                <AnimatePresence mode="wait">
                  {isFavorite ? (
                    <motion.div
                      key="filled"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                    >
                      <MdFavorite size={20} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="outline"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                    >
                      <MdFavoriteBorder size={20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>

            {/* Comparison Button */}
            <motion.div
              className="flex items-center justify-between w-full text-sm lg:text-md font-semibold py-2"
              whileHover={{ scale: 1.02 }}
            >
              <Button
                variant="ghost"
                className="text-blue-500 border rounded-full p-3 py-5 hover:bg-blue-100 cursor-pointer"
                onClick={() => handleCompareSwitch(car)}
              >
                <AnimatePresence mode="wait">
                  {isCompared ? (
                    <motion.div
                      key="left"
                      initial={{ rotate: -10 }}
                      animate={{ rotate: 0 }}
                    >
                      <FaBalanceScaleLeft size={20} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="normal"
                      initial={{ rotate: 10 }}
                      animate={{ rotate: 0 }}
                    >
                      <FaBalanceScale size={20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>
            <motion.div
              className="flex items-center justify-between w-full text-sm lg:text-md font-semibold py-2"
              whileHover={{ scale: 1.02 }}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 10 }}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                whileInView={{ rotate: 0, scale: 1 }}
                initial={{ rotate: -30, scale: 0.8 }}
              >
                <Button
                  variant="ghost"
                  className="text-green-500 border rounded-full p-5 hover:bg-green-100 cursor-pointer"
                >
                  <FaWhatsapp size={20} />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </li>
  );
};

export default CarCard;
