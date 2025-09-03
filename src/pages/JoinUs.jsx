import { useState } from "react";
import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

export default function JoinUs() {
  const { t, i18n } = useTranslation();
  const [selectedOption, setSelectedOption] = useState(null);
  const isRTL = i18n.language === "ar";

  // Enhanced data structure with icons and features
  const optionsData = {
    individual: {
      title: t("join.individualTitle"),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
          />
        </svg>
      ),
      steps: [
        { text: t("join.individualStep1"), icon: "📝", duration: "5 min" },
        { text: t("join.individualStep2"), icon: "📸", duration: "2 min" },
        { text: t("join.individualStep3"), icon: "🔍", duration: "30 min" },
        { text: t("join.individualStep4"), icon: "💰", duration: "24h" },
        { text: t("join.individualStep5"), icon: "🚗", duration: "1 day" },
      ],
      features: [
        t("join.individualFeature1"),
        t("join.individualFeature2"),
        t("join.individualFeature3"),
        t("join.individualFeature4"),
      ],
    },
    dealer: {
      title: t("join.dealerTitle"),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
      steps: [
        { text: t("join.dealerStep1"), icon: "🏢", duration: "10 min" },
        { text: t("join.dealerStep2"), icon: "📊", duration: "15 min" },
        { text: t("join.dealerStep3"), icon: "💎", duration: "5 min" },
        { text: t("join.dealerStep4"), icon: "👥", duration: "Instant" },
        { text: t("join.dealerStep5"), icon: "📈", duration: "Ongoing" },
      ],
      features: [
        t("join.dealerFeature1"),
        t("join.dealerFeature2"),
        t("join.dealerFeature3"),
        t("join.dealerFeature4"),
      ],
    },
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8 ${
        isRTL ? "text-right" : "text-left"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {!selectedOption ? (
            <motion.div
              key="selection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              {/* Hero Section */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="mb-16"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  {t("join.mainTitle")}
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {t("join.subtitle")}
                </p>
              </motion.div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {/* Individual Option */}
                <motion.div
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedOption("individual")}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="h-2 bg-gradient-to-r from-red-500 to-red-600"></div>
                  <div className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mr-4 text-red-600">
                        {optionsData.individual.icon}
                      </div>
                      <h2 className="text-xl font-bold text-gray-800">
                        {t("join.individualOption")}
                      </h2>
                    </div>
                    <p className="text-gray-600 mb-6">
                      {t("join.individualDescription")}
                    </p>

                    <div className="space-y-3 mb-6">
                      {optionsData.individual.features.map((feature, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 mt-1">
                            <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                              <svg
                                className="w-3 h-3 text-red-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </div>
                          </div>
                          <p className="ml-3 text-gray-700">{feature}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <button className="px-6 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors duration-200 inline-flex items-center">
                        {t("join.learnMore")}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 ml-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </motion.div>

                {/* Dealer Option */}
                <motion.div
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedOption("dealer")}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="h-2 bg-gradient-to-r from-red-500 to-red-600"></div>
                  <div className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mr-4 text-red-600">
                        {optionsData.dealer.icon}
                      </div>
                      <h2 className="text-xl font-bold text-gray-800">
                        {t("join.dealerOption")}
                      </h2>
                    </div>
                    <p className="text-gray-600 mb-6">
                      {t("join.dealerDescription")}
                    </p>

                    <div className="space-y-3 mb-6">
                      {optionsData.dealer.features.map((feature, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 mt-1">
                            <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                              <svg
                                className="w-3 h-3 text-red-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </div>
                          </div>
                          <p className="ml-3 text-gray-700">{feature}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <button className="px-6 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors duration-200 inline-flex items-center">
                        {t("join.learnMore")}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 ml-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-6xl mx-auto"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 text-white">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setSelectedOption(null)}
                    className="flex items-center hover:opacity-80 transition-opacity"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="ml-2 font-medium">
                      {t("join.backButton")}
                    </span>
                  </button>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center mr-3">
                      {optionsData[selectedOption].icon}
                    </div>
                    <h2 className="text-xl font-bold">
                      {optionsData[selectedOption].title}
                    </h2>
                  </div>
                  <div className="w-10"></div> {/* Spacer for alignment */}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-10">
                {/* Process Steps */}
                <div className="mb-16">
                  <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                    {t("join.howItWorks")}
                  </h3>

                  <div className="relative">
                    {/* Timeline line */}
                    <div
                      className={`absolute h-full w-1 bg-gradient-to-b from-red-500 to-red-600 ${
                        isRTL ? "right-0" : "left-0"
                      } top-0`}
                    ></div>

                    {/* Steps */}
                    <div className={`space-y-8 ${isRTL ? "pr-10" : "pl-10"}`}>
                      {optionsData[selectedOption].steps.map((step, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="relative"
                        >
                          <div
                            className={`absolute w-6 h-6 rounded-full bg-red-600 border-4 border-white -translate-y-1/2 ${
                              isRTL ? "-right-11" : "-left-11"
                            }`}
                          >
                            <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
                              {index + 1}
                            </span>
                          </div>
                          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-red-300 transition-colors duration-200">
                            <div className="flex items-start">
                              <span className="text-2xl mr-4">{step.icon}</span>
                              <div className="flex-1">
                                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                                  {step.text}
                                </h4>
                                <div className="flex items-center text-gray-500 text-sm">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 mr-1"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                  </svg>
                                  {step.duration}
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="text-center">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-gradient-to-r from-red-600 to-red-700 text-white font-bold py-4 px-10 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center"
                  >
                    {t("join.getStartedButton")}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 ml-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </motion.button>

                  <p className="text-gray-500 text-sm mt-4">
                    {t("join.ctaSubtext")}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
