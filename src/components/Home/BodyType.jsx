import React from "react";
import { body_type } from "../../data/body_type";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import useGetTranslation from "@/utils/useGetTranslation";
import { useNavigate } from "react-router";

const BodyType = () => {
  const { getTranslation2 } = useGetTranslation();
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        when: "beforeChildren",
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  return (
    <div className="container mx-auto lg:px-16 py-5">
      <motion.div
        className="grid grid-cols-3 lg:flex lg:justify-between gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {body_type.map((type) => (
          <motion.div
            key={type.id}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="cursor-pointer flex flex-col items-center text-center"
            onClick={() => {
              navigate(`/carsSearch?bodyType=${type.id}`);
            }}
          >
            <motion.img
              src={type.image}
              alt={type.name}
              className="w-[5rem] h-[5rem]"
              whileHover={{ rotate: 10 }}
            />
            <p className="uppercase text-[calc(100%-1px)] font-medium text-gray-600">
              {getTranslation2(type, "name")}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default BodyType;
