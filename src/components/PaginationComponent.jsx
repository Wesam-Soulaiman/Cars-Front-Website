import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import {
  MdOutlineKeyboardArrowRight,
  MdOutlineKeyboardArrowLeft,
} from "react-icons/md";
import { useTranslation } from "react-i18next";

const PaginationComponent = ({ currentPage, setCurrentPage, totalPages }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const goToPage = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const generatePages = () => {
    const pages = [];
    pages.push(1);
    if (currentPage === 2) {
      pages.push(2);
    } else if (currentPage > 3) {
      pages.push("left-ellipsis");
    }
    if (currentPage !== 1 && currentPage !== totalPages) {
      pages.push(currentPage);
    }
    if (currentPage === totalPages - 1) {
      pages.push(totalPages - 1);
    } else if (currentPage < totalPages - 2) {
      pages.push("right-ellipsis");
    }
    if (totalPages !== 1) {
      pages.push(totalPages);
    }
    return [...new Set(pages)];
  };

  const pages = generatePages();

  return (
    <div className="flex justify-center my-6">
      <Pagination dir={isRTL ? "rtl" : "ltr"}>
        {" "}
        <PaginationContent className="flex items-center gap-2">
          <PaginationItem>
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-3 py-2 flex items-center gap-1 rounded cursor-pointer ${
                currentPage === 1
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:text-red-500"
              }`}
            >
              {!isRTL && <MdOutlineKeyboardArrowLeft />}{" "}
              {isRTL && <MdOutlineKeyboardArrowRight />}{" "}
              {t("pagination.previous")}
            </button>
          </PaginationItem>

          {/* Page numbers + ellipsis */}
          {pages.map((page, idx) => (
            <PaginationItem key={idx}>
              {typeof page === "string" ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  onClick={() => goToPage(page)}
                  className={`cursor-pointer ${
                    currentPage === page
                      ? "text-red-500 border border-red-500"
                      : "hover:text-red-500"
                  }`}
                >
                  {page}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}

          {/* Next Button */}
          <PaginationItem>
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-3 py-2 flex items-center gap-1 rounded cursor-pointer ${
                currentPage === totalPages
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:text-red-500"
              }`}
            >
              {!isRTL && <MdOutlineKeyboardArrowRight />} {t("pagination.next")}
              {isRTL && <MdOutlineKeyboardArrowLeft />}
            </button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};

export default PaginationComponent;
