import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Title } from "@/components/Home/Header/Title";
import { FaHistory, FaUsers, FaAward } from "react-icons/fa";

const WhyUs = () => {
  const { t } = useTranslation();

  return (
    <section className="mb-2">
      <Title title="about.whyChooseUs" />
      <div className="grid md:grid-cols-3 gap-6">
        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-white p-6 rounded-xl shadow-md border border-gray-100"
        >
          <div className="flex gap-2">
            <div className="text-red-500 mb-4">
              <FaHistory size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              {t("about.experienceTitle")}
            </h3>
          </div>

          <p className="text-gray-600">{t("about.experienceDesc")}</p>
        </motion.div>

        {/* Customer Care */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white p-6 rounded-xl shadow-md border border-gray-100"
        >
          <div className="flex gap-2">
            <div className="text-red-500 mb-4">
              <FaUsers size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              {t("about.customerTitle")}
            </h3>
          </div>
          <p className="text-gray-600">{t("about.customerDesc")}</p>
        </motion.div>

        {/* Quality Promise */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white p-6 rounded-xl shadow-md border border-gray-100"
        >
          <div className="flex gap-2">
            <div className="text-red-500 mb-4">
              <FaAward size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              {t("about.qualityTitle")}
            </h3>
          </div>
          <p className="text-gray-600">{t("about.qualityDesc")}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUs;
