import { useGetCarDetails } from "@/apis/useCarDetails";
import AccordionInfo from "@/components/CarDerails/AccordionInfo";
import CarButtons from "@/components/CarDerails/CarButtons";
import CarCarousel from "@/components/CarDerails/CarCarousel";
import CheckPrice from "@/components/CarDerails/CheckPrice";
import { Title } from "@/components/Home/Header/Title";
import HomeCars from "@/components/Home/HomeCars";
import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Loader from "@/components/Loader";
import { useParams } from "react-router";

const CarDetails = () => {
  const { t, i18n } = useTranslation();
  const { id } = useParams();
  const { data, isLoading, isError } = useGetCarDetails(id);

  if (isLoading) return <Loader />;

  if (isError)
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-4 text-red-500 text-center"
      >
        {t("error.loadingCarDetails")}
      </motion.div>
    );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={` mx-auto px-4 py-8 ${
        i18n.dir() === "rtl" ? "text-right" : "text-left"
      }`}
    >
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="lg:w-2/3 w-full space-y-8">
          <CarCarousel carImages={data.data.data.productDetail.photos} />
          <AccordionInfo carDetails={data.data.data.productDetail} />
        </div>

        {/* Sidebar */}
        <motion.div
          className="lg:w-1/3 w-full space-y-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <CarButtons car={data?.data.data.productDetail} />
          <CheckPrice check={data.data.data.checkPrice} />
        </motion.div>
      </div>

      {/* Similar Cars */}
      <motion.div
        className="mt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
      >
        <Title title={t("cars.sameBudget")} />
        <HomeCars cars={data.data.data.ProductsSimilarPrice} />
      </motion.div>
    </motion.div>
  );
};

export default CarDetails;
