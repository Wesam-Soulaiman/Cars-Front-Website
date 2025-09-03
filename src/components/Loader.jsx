import React from "react";
import loader from "../assets/loader.gif";

const Loader = () => {
  return (
    <div className="flex items-center justify-center h-screen w-full">
      <div className="w-[120px] sm:w-[150px] md:w-[180px] lg:w-[200px] aspect-square">
        <img
          src={loader}
          alt="Loading..."
          className="w-full h-full object-contain animate-pulse"
        />
      </div>
    </div>
  );
};

export default Loader;
