import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Title } from "../Home/Header/Title";

const Legacy = () => {
  const { t } = useTranslation();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="mb-2 mx-4"
    >
      <div className="text-center">
        <Title title="about.legacyTitle" />
        <p className="text-lg text-gray-600 mb-4">{t("about.legacyPart1")}</p>
        <p className="text-lg text-gray-600">{t("about.legacyPart2")}</p>
      </div>
    </motion.section>
  );
};

export default Legacy;
