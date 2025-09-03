import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Title } from "@/components/Home/Header/Title";
import image from "../../assets/aboutVision.png";

const Vision = () => {
  const { t } = useTranslation();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="grid md:grid-cols-2 gap-8 items-center mt-6">
        <div>
          <Title title="about.visionTitle" />
          <p className="text-lg text-gray-600 mb-4">{t("about.visionPart1")}</p>
          <p className="text-lg text-gray-600">{t("about.visionPart2")}</p>
        </div>
        <div className="bg-gray-100 rounded-xl h-64 md:h-80 w-full flex items-center justify-center">
          <img
            src={image}
            alt="image"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>
    </motion.section>
  );
};

export default Vision;
