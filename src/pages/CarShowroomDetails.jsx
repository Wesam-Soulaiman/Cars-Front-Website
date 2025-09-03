import Showroom from "@/components/ShowroomDetails/Showroom";
import { Title } from "@/components/Home/Header/Title";
import ShowroomCars from "@/components/ShowroomDetails/ShowroomCars";

import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Loader from "@/components/Loader";
import { useGetShowroomDetails } from "@/apis/useShowroomDetails";

const CarShowroomDetails = () => {
  const { t } = useTranslation();
  const { data, isLoading, isError } = useGetShowroomDetails();

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <p className="text-center text-red-500 py-8">
        {t("errors.showroomDetails")}
      </p>
    );
  const showroom = data?.data.data;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-8 max-w-7xl"
    >
      {/* Showroom Header Section */}
      <div className="flex flex-col sm:flex-row gap-8 bg-white p-6 rounded-2xl shadow-lg">
        {/* Image Container - Takes full width on mobile, 40% on xl screens */}
        <div className="md:w-2/5 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative h-64 lg:h-96 w-full rounded-xl overflow-hidden shadow-md"
          >
            <img
              src={showroom.photo}
              alt={showroom.name}
              className="w-full h-full object-fill hover:scale-105 transition-transform duration-300"
            />
          </motion.div>
        </div>

        {/* Info Container - Takes full width on mobile, 60% on xl screens */}
        <div className="md:w-3/5 w-full flex items-center">
          <Showroom showroom={showroom} />
        </div>
      </div>

      {/* Cars Section */}
      <Title title={t("showroom.ourCars")} className="my-10" />
      <ShowroomCars showroomId={showroom.id} />
    </motion.div>
  );
};

export default CarShowroomDetails;
