import { useRef, useState, useEffect } from "react";
import { FaCar, FaUniversity } from "react-icons/fa";
import CountUp from "react-countup";
import { useInView } from "framer-motion";
import image from "../../assets/numAbout.webp";

export const NumberFact = () => {
  const ref1 = useRef(null);
  const ref2 = useRef(null);

  const isInView1 = useInView(ref1, { once: true });
  const isInView2 = useInView(ref2, { once: true });

  const [startCount1, setStartCount1] = useState(false);
  const [startCount2, setStartCount2] = useState(false);

  useEffect(() => {
    if (isInView1) setStartCount1(true);
    if (isInView2) setStartCount2(true);
  }, [isInView1, isInView2]);

  return (
    <section
      className="relative py-12 bg-center bg-cover bg-white my-6"
      style={{
        backgroundImage: `url(${image})`,
      }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center text-white">
          {/* Cars in Stock */}
          <div className="w-full md:w-1/3 p-4 text-center" ref={ref1}>
            <div className="flex flex-col  items-center">
              <FaCar className="text-4xl text-red-500 mb-4" />
              <p className="text-3xl font-bold">
                {startCount1 ? <CountUp end={250} duration={3} /> : "0"}+
              </p>
              <h4 className="uppercase mt-2">Cars in Stock</h4>
            </div>
          </div>

          {/* Offices in Cities */}
          <div className="w-full md:w-1/3 p-4 text-center" ref={ref2}>
            <div className="flex flex-col items-center">
              <FaUniversity className="text-4xl text-red-500 mb-4" />
              <p className="text-3xl font-bold">
                {startCount2 ? <CountUp end={50} duration={3} /> : "0"}+
              </p>
              <h4 className="uppercase mt-2">Offices in Cities</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
