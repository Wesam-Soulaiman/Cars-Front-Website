import { useEffect, useMemo } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue, animate } from "framer-motion";
import { useTranslation } from "react-i18next";

const CheckPrice = ({ check }) => {
  const { t } = useTranslation();

  // Calculate all derived values once when check changes
  const { min, max, carPrice, isSinglePrice, priceDiff, progress } =
    useMemo(() => {
      if (!check)
        return {
          min: 0,
          max: 0,
          carPrice: 0,
          isSinglePrice: false,
          priceDiff: { percent: 0, amount: 0 },
          progress: 0,
        };

      const minPrice = parseFloat(check.minPrice);
      const maxPrice = parseFloat(check.maxPrice);
      const price = parseFloat(check.price);
      const allSame = minPrice === maxPrice;

      const avg = allSame ? minPrice : (minPrice + maxPrice) / 2;
      const amount = price - avg;
      const percent = allSame ? 0 : ((price - avg) / avg) * 100;

      let calculatedProgress;
      if (allSame) {
        calculatedProgress = 50;
      } else if (maxPrice < minPrice || price < minPrice) {
        calculatedProgress = 0;
      } else if (price >= maxPrice) {
        calculatedProgress = 100;
      } else {
        calculatedProgress = ((price - minPrice) / (maxPrice - minPrice)) * 100;
      }

      return {
        min: minPrice,
        max: maxPrice,
        carPrice: price,
        isSinglePrice: allSame,
        priceDiff: { percent, amount },
        progress: calculatedProgress,
      };
    }, [check]);

  const progressValue = useMotionValue(0);
  const displayPrice = useMotionValue(0);

  // Single animation effect
  useEffect(() => {
    const controls = [
      animate(progressValue, progress, { duration: 1.4, ease: "easeInOut" }),
      animate(displayPrice, carPrice, {
        duration: 1.2,
        ease: "easeInOut",
        onUpdate: (v) => displayPrice.set(Math.round(v)),
      }),
    ];

    return () => controls.forEach((c) => c.stop());
  }, [progress, carPrice, progressValue, displayPrice]);

  const roundedPrice = Math.round(displayPrice.get());
  const absPercentDiff = Math.abs(priceDiff.percent);
  const isSignificantDiff = absPercentDiff > 5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="w-full"
    >
      <div className="text-black shadow-2xl rounded-2xl p-6 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-red-400 rounded-full"></div>
        <div className="absolute -left-5 -bottom-5 w-24 h-24 -z-2 bg-red-400 rounded-full"></div>

        <h2 className="text-xl font-bold mb-6 text-center relative z-10">
          {t("price.indicator")}
        </h2>

        {/* Current Price with Market Position */}
        <div className="flex flex-col items-center mb-8 relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <motion.div className="text-4xl font-bold">
              {carPrice.toLocaleString()}$
            </motion.div>
            {!isSinglePrice && priceDiff.amount !== 0 && (
              <motion.div
                className={`text-sm px-2 py-1 rounded-full ${
                  priceDiff.amount > 0
                    ? "bg-red-600/90 text-amber-100"
                    : "bg-green-600/90 text-white"
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                {absPercentDiff.toFixed(1)}%{" "}
                {priceDiff.amount > 0 ? " + " : " - "}
                {t(priceDiff.amount > 0 ? "price.aboveAvg" : "price.belowAvg")}
              </motion.div>
            )}
          </div>
          <div className="text-md font-semibold text-black/90">
            {isSinglePrice
              ? t("price.fixedPrice")
              : `${progress.toFixed(1)}% ${t("price.ofRange")}`}
          </div>
        </div>

        {/* Enhanced Linear Progress Bar */}
        <div className="relative h-3 mb-10 mx-2">
          <div className="absolute inset-0 bg-black/20 rounded-full"></div>

          {!isSinglePrice && (
            <>
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-300 to-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <div
                className="absolute top-0 h-3 w-0.5 bg-black -ml-px"
                style={{ left: "50%" }}
              >
                <div className="absolute top-5 left-1/2 transform -translate-x-1/2 text-xs text-black/80">
                  {t("price.avg")}
                </div>
              </div>
            </>
          )}

          <motion.div
            className="absolute -top-3 h-8 w-8 -ml-4 -mt-3 flex flex-col items-center z-20"
            initial={{ left: 0 }}
            animate={{ left: `${progress}%` }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <div className="relative">
              <div className="w-3 h-3 bg-red-500 rotate-45 transform origin-bottom-left absolute -bottom-1 left-1/2 -translate-x-1/2 shadow-sm"></div>
              <div className="bg-white text-red-600 text-xs font-bold px-2 py-1 rounded whitespace-nowrap shadow-md">
                {roundedPrice.toLocaleString()}$
              </div>
            </div>
          </motion.div>

          <div className="absolute -bottom-6 left-0 text-sm font-medium">
            {min.toLocaleString()}$
          </div>
          <div className="absolute -bottom-6 right-0 text-sm font-medium">
            {max.toLocaleString()}$
          </div>
        </div>

        {/* Enhanced Price Comparison Cards */}
        <div className="grid grid-cols-2 gap-4 mt-10 relative z-10">
          <div className="bg-white/10 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
            <div className="text-black/80 text-sm mb-1">{t("price.max")}</div>
            <div className="font-bold text-xl text-red-500">
              {max.toLocaleString()}$
            </div>
            <div className="text-sm text-black/60 mt-1">
              {t(isSinglePrice ? "price.marketPrice" : "price.highEnd")}
            </div>
          </div>
          <div className="bg-white/10 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
            <div className="text-black/80 text-sm mb-1">{t("price.min")}</div>
            <div className="font-bold text-xl text-amber-300">
              {min.toLocaleString()}$
            </div>
            <div className="text-sm text-black/60 mt-1">
              {t(isSinglePrice ? "price.marketPrice" : "price.bestDeal")}
            </div>
          </div>
        </div>

        {/* Market Position Summary */}
        {!isSinglePrice && isSignificantDiff && (
          <motion.div
            className="mt-6 p-3 rounded-lg bg-white/5 text-center text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {priceDiff.amount > 0 ? (
              <>
                <span className="text-red-500 font-medium">
                  {t("price.expensiveWarning")}{" "}
                </span>
                <span className="text-black/90">
                  {absPercentDiff.toFixed(1)}% {t("price.aboveMarketAvg")}
                </span>
              </>
            ) : (
              <>
                <span className="text-green-300 font-medium">
                  {t("price.goodDeal")}{" "}
                </span>
                <span className="text-black/90">
                  {absPercentDiff.toFixed(1)}% {t("price.belowMarketAvg")}
                </span>
              </>
            )}
          </motion.div>
        )}

        {isSinglePrice && (
          <motion.div
            className="mt-6 p-3 rounded-lg bg-red-100/50 text-center text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span className="text-black font-medium">
              {t("price.fixedPriceNote")}
            </span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default CheckPrice;
