import React, { useState, useEffect } from "react";
import ToTopImage from "../../assets/ToTop.png";

export const ToTop = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > window.innerHeight;
      setShowButton(shouldShow);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!showButton) return null;

  return (
    <div
      className="w-10 h-10 fixed bottom-20 right-4 object-contain cursor-pointer"
      onClick={scrollToTop}
    >
      <img src={ToTopImage} alt="Scroll to top" />
    </div>
  );
};
