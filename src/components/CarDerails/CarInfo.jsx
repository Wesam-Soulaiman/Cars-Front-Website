import React from "react";
import {
  FaCarSide,
  FaCalendarAlt,
  FaRoad,
  FaCogs,
  FaGasPump,
} from "react-icons/fa";
import { TbEngine } from "react-icons/tb";
import { GiCarDoor, GiGearStickPattern } from "react-icons/gi";
import { MdAirlineSeatReclineExtra } from "react-icons/md";
import { GiCarSeat } from "react-icons/gi";
import { BsPaintBucket } from "react-icons/bs";
import { IoIosPricetag } from "react-icons/io";
import { LuNotebookText } from "react-icons/lu";
import { GiCarWheel } from "react-icons/gi";
import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import useGetLabel from "@/utils/useGetLabel";
import { body_type } from "@/data/body_type";
import { gearsTypesData } from "@/data/gearsTypesData";
import { seatsTypeData } from "@/data/seatsTypeData";
import { fuelData } from "@/data/fuelData";
import { driveTypeData } from "@/data/driveTypeData";
import { MdOutlineWbTwilight } from "react-icons/md";
import { lightsTypeData } from "@/data/lightsData";
import { typeData } from "@/data/typeData";

const CarInfo = ({ carDetails }) => {
  const { t } = useTranslation();
  const { getDataLabel } = useGetLabel();

  const details = [
    {
      icon: <FaCarSide size={25} className="text-red-500" />,
      label: t("vehicle.bodyType"),
      value:
        getDataLabel(body_type, carDetails.structure_id) ||
        t("vehicle.notSpecified"),
    },
    {
      icon: <FaCalendarAlt size={25} className="text-red-500" />,
      label: t("vehicle.yearManufacture"),
      value: carDetails.year_of_construction || t("vehicle.notSpecified"),
    },
    {
      icon: <FaCalendarAlt size={25} className="text-red-500" />,
      label: t("vehicle.yearRegistration"),
      value: carDetails.register_year || t("vehicle.notSpecified"),
    },
    {
      icon: <FaRoad size={25} className="text-red-500" />,
      label: t("vehicle.mileage"),
      value: carDetails.mileage
        ? `${carDetails.mileage} km`
        : t("vehicle.notSpecified"),
    },
    {
      icon: <FaCogs size={25} className="text-red-500" />,
      label: t("vehicle.cylinders"),
      value: carDetails.cylinders || t("vehicle.notSpecified"),
    },
    {
      icon: <TbEngine size={25} className="text-red-500" />,
      label: t("vehicle.engineCC"),
      value: carDetails.cylinder_capacity || t("vehicle.notSpecified"),
    },
    {
      icon: <GiGearStickPattern size={25} className="text-red-500" />,
      label: t("vehicle.transmission"),
      value:
        getDataLabel(gearsTypesData, carDetails.gears) ||
        t("vehicle.notSpecified"),
    },
    {
      icon: <GiCarDoor size={25} className="text-red-500" />,
      label: t("vehicle.doors"),
      value: carDetails.doors || t("vehicle.notSpecified"),
    },
    {
      icon: <MdAirlineSeatReclineExtra size={25} className="text-red-500" />,
      label: t("vehicle.seatsType"),
      value:
        getDataLabel(seatsTypeData, carDetails.seat_type) ||
        t("vehicle.notSpecified"),
    },
    {
      icon: <MdAirlineSeatReclineExtra size={25} className="text-red-500" />,
      label: t("vehicle.seats"),
      value: carDetails.number_of_seats || t("vehicle.notSpecified"),
    },
    {
      icon: <FaGasPump size={25} className="text-red-500" />,
      label: t("vehicle.fuelType"),
      value:
        getDataLabel(fuelData, carDetails.fuel_type) ||
        t("vehicle.notSpecified"),
    },
    {
      icon: <BsPaintBucket size={25} className="text-red-500" />,
      label: t("vehicle.color"),
      value: carDetails.color ? (
        <div
          className="w-6 h-6 rounded-full border border-gray-300"
          style={{ backgroundColor: carDetails.color }}
          title={carDetails.color}
        />
      ) : (
        t("vehicle.notSpecified")
      ),
    },
    {
      icon: <GiCarWheel size={25} className="text-red-500" />,
      label: t("vehicle.driveType"),
      value:
        getDataLabel(driveTypeData, carDetails.drive_type) ||
        t("vehicle.notSpecified"),
    },
    {
      icon: <MdOutlineWbTwilight size={25} className="text-red-500" />,
      label: t("vehicle.lightType"),
      value:
        getDataLabel(lightsTypeData, carDetails.lights) ||
        t("vehicle.notSpecified"),
    },
    {
      icon: <IoIosPricetag size={25} className="text-red-500" />,
      label: t("vehicle.price"),
      value: carDetails.price
        ? `$${carDetails.price.toLocaleString()}`
        : t("vehicle.notSpecified"),
    },
    {
      icon: <LuNotebookText size={25} className="text-red-500" />,
      label: t("vehicle.status"),
      value:
        getDataLabel(typeData, carDetails.type) || t("vehicle.notSpecified"),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {details.map((detail, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="flex justify-between items-center p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-200"
        >
          <span className="flex items-center gap-3 font-medium text-gray-700">
            {detail.icon}
            <span>{detail.label}</span>
          </span>
          <span className="text-gray-900 font-semibold truncate max-w-[150px]">
            {detail.value}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default CarInfo;
