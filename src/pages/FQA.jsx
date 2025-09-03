import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Title } from "@/components/Home/Header/Title";
import { Button } from "@/components/ui/button";
import useGetTranslation from "@/utils/useGetTranslation";
import { useTranslation } from "react-i18next";
import { useGetFAQ } from "@/apis/useGetFAQ";
import Loader from "@/components/Loader";

const FAQ = () => {
  const { getTranslation2 } = useGetTranslation();
  const { t } = useTranslation();
  const currentPage = 1;

  const carsPerPage = 12;

  const { data, isLoading, isError } = useGetFAQ({
    page: currentPage,
    per_page: carsPerPage,
  });
  if (isLoading) return <Loader />;
  if (isError) return <p>Failed to load car details.</p>;

  const FAQ = data?.data.data || [];
  // const totalPages = data?.data.pagination?.last_page || 1;

  return (
    <div className="max-w-4xl mx-auto px-4 pb-12">
      <Title title="section_titles.faq" />

      <Accordion type="multiple" collapsible className="w-full space-y-1">
        {FAQ.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border border-gray-200 rounded-lg bg-white shadow-sm transition-all"
          >
            <AccordionTrigger className="px-6 py-4 text-md font-medium text-gray-800 hover:no-underline">
              {getTranslation2(faq, "question")}
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4 text-md font-semibold text-gray-600">
              {getTranslation2(faq, "answer")}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-10 text-center">
        <p className="text-gray-600 mb-4">{t("faq.find")}</p>
        <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg shadow">
          {t("btn.contact_us")}
        </Button>
      </div>
    </div>
  );
};

export default FAQ;
