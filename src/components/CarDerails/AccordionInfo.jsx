import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import CarInfo from "./CarInfo";
import MoreInfo from "./MoreInfo";
import OwnerInfo from "./OwnerInfo";
import { useTranslation } from "react-i18next";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const AccordionInfo = ({ carDetails }) => {
  const { t } = useTranslation();

  const accordionItems = [
    {
      value: "vehicle-info",
      title: t("vehicle.info"),
      content: <CarInfo carDetails={carDetails} />,
    },
    {
      value: "more-info",
      title: t("vehicle.moreInfo"),
      content: <MoreInfo features={carDetails.features || []} />,
    },
    {
      value: "owner-info",
      title: t("vehicle.ownerInfo"),
      content: <OwnerInfo ownerDetails={carDetails} />,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full space-y-4 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <Accordion type="single" collapsible className="w-full">
        {accordionItems.map((item, index) => (
          <motion.div
            key={item.value}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {index > 0 && <hr className="border-gray-100" />}
            <AccordionItem value={item.value}>
              <AccordionTrigger className="px-6 py-4 hover:no-underline text-lg font-semibold hover:bg-gray-50 transition-colors">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </motion.div>
  );
};

export default AccordionInfo;
