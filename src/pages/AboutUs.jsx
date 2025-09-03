import { useTranslation } from "react-i18next";
import { Hero } from "@/components/AboutUs/Hero";
import Legacy from "@/components/AboutUs/Legacy";
import WhyUs from "@/components/AboutUs/WhyUs";
import Roadmap from "@/components/AboutUs/Roadmap";
import { NumberFact } from "@/components/AboutUs/NumberFact";
import Vision from "@/components/AboutUs/Vision";

const AboutUs = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <div className={`mx-auto pb-12 ${isRTL ? "text-right" : "text-left"}`}>
      <Hero />
      <Legacy />
      <NumberFact />
      <div className="mx-4">
        <WhyUs />
        <Roadmap />
        <Vision />
      </div>
    </div>
  );
};

export default AboutUs;
