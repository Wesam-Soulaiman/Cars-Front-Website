import React from "react";
import { useTranslation } from "react-i18next";

export const Title = ({ title }) => {
  const { t } = useTranslation();

  return (
    <div className="w-fit text-center uppercase mx-auto z-[3] relative group py-5">
      <div
        className="text-2xl p-1 lg:text-3xl font-bold tracking-tighter relative z-10
          bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent
          hover:text-shadow-car-hover transition-all duration-300"
      >
        <div
          className="absolute -inset-3 rounded-full bg-gradient-to-r from-red-600 to-red-800 
            opacity-0 blur-xl transition-opacity duration-300"
        />
        {t(title)}
      </div>

      {/* Animated underline */}
      <div
        className="h-1 mt-2 bg-gradient-to-r from-transparent via-red-600 to-transparent
          group-hover:via-red-500 transition-colors duration-300"
      >
        <div
          className="h-full bg-gray-900 group-hover:bg-gray-800 w-0 group-hover:w-full 
            transition-all duration-500 mx-auto"
        />
      </div>

      {/* Left Wheel */}
      <div
        className="absolute -left-10 top-1/2 -translate-y-1/2 w-8 h-8 opacity-0 
          group-hover:opacity-100 group-hover:-left-12 transition-all duration-500"
      >
        <svg
          viewBox="0 0 100 100"
          className="text-gray-800 fill-current animate-wheel-spin"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="#2d2d2d"
            stroke="#404040"
            strokeWidth="3"
          />
          <circle
            cx="50"
            cy="50"
            r="35"
            fill="url(#metalGradient)"
            stroke="#555"
            strokeWidth="2"
          />
          {[...Array(8)].map((_, i) => (
            <rect
              key={i}
              x="48"
              y="20"
              width="4"
              height="30"
              fill="#666"
              transform={`rotate(${i * 45} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="15" fill="#444" />
          <circle cx="50" cy="50" r="5" fill="#D50000" />
        </svg>
      </div>

      {/* Right Wheel */}
      <div
        className="absolute -right-10 top-1/2 -translate-y-1/2 w-8 h-8 opacity-0 
          group-hover:opacity-100 group-hover:-right-12 transition-all duration-500"
      >
        <svg
          viewBox="0 0 100 100"
          className="text-gray-800 fill-current animate-wheel-spin"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="#2d2d2d"
            stroke="#404040"
            strokeWidth="3"
          />
          <circle
            cx="50"
            cy="50"
            r="35"
            fill="url(#metalGradient)"
            stroke="#555"
            strokeWidth="2"
          />
          {[...Array(8)].map((_, i) => (
            <rect
              key={i}
              x="48"
              y="20"
              width="4"
              height="30"
              fill="#666"
              transform={`rotate(${i * 45} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="15" fill="#444" />
          <circle cx="50" cy="50" r="5" fill="#D50000" />
        </svg>
      </div>

      {/* Gradient definition */}
      <svg className="hidden">
        <defs>
          <linearGradient
            id="metalGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#666" />
            <stop offset="50%" stopColor="#444" />
            <stop offset="100%" stopColor="#666" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
