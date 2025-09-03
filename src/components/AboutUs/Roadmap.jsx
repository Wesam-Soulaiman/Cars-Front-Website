import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaCar, FaHistory, FaMapMarkedAlt, FaChartLine } from "react-icons/fa";
import { Title } from "../Home/Header/Title";

const Roadmap = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="mb-2"
    >
      <Title title="about.roadmapTitle" />
      <div className="relative">
        {/* Timeline line */}
        <div
          className={`absolute h-full w-1 bg-red-500 ${
            isRTL ? "right-0" : "left-0"
          } top-0`}
        ></div>

        {/* Timeline items */}
        <div
          className={`space-y-12 ${isRTL ? "pr-8 md:pr-12" : "pl-8 md:pl-12"}`}
        >
          {/* Past Experience */}
          <div className="relative">
            <div
              className={`absolute w-6 h-6 rounded-full bg-red-500 border-4 border-white -translate-y-1/2 ${
                isRTL ? "-right-9" : "-left-9"
              }`}
            ></div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-xl font-semibold mb-2">
                {t("about.roadmap1Title")}
              </h3>
              <p className="text-gray-600 mb-2">{t("about.roadmap1Desc")}</p>
              <div className="flex items-center text-red-500 gap-2">
                <FaHistory />
                <span className="font-medium">1983-{t("about.present")}</span>
              </div>
            </div>
          </div>

          {/* Dealership Launch */}
          <div className="relative">
            <div
              className={`absolute w-6 h-6 rounded-full bg-red-500 border-4 border-white -translate-y-1/2 ${
                isRTL ? "-right-9" : "-left-9"
              }`}
            ></div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-xl font-semibold mb-2">
                {t("about.roadmap2Title")}
              </h3>
              <p className="text-gray-600 mb-2">{t("about.roadmap2Desc")}</p>
              <div className="flex items-center text-red-500 gap-2">
                <FaMapMarkedAlt />
                <span className="font-medium">2025</span>
              </div>
            </div>
          </div>

          {/* Current Goals */}
          <div className="relative">
            <div
              className={`absolute w-6 h-6 rounded-full bg-red-500 border-4 border-white -translate-y-1/2 ${
                isRTL ? "-right-9" : "-left-9"
              }`}
            ></div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-xl font-semibold mb-2">
                {t("about.roadmap3Title")}
              </h3>
              <p className="text-gray-600 mb-2">{t("about.roadmap3Desc")}</p>
              <div className="flex items-center text-red-500 gap-2">
                <FaCar />
                <span className="font-medium">2025</span>
              </div>
            </div>
          </div>

          {/* Future Vision */}
          <div className="relative">
            <div
              className={`absolute w-6 h-6 rounded-full bg-red-500 border-4 border-white -translate-y-1/2 ${
                isRTL ? "-right-9" : "-left-9"
              }`}
            ></div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-xl font-semibold mb-2">
                {t("about.roadmap4Title")}
              </h3>
              <p className="text-gray-600 mb-2">{t("about.roadmap4Desc")}</p>
              <div className="flex items-center text-red-500 gap-2">
                <FaChartLine />
                <span className="font-medium">2025+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Roadmap;
