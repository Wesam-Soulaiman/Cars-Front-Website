import React from "react";

export const Feature = ({ title, description, icon: Icon }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
      <div className="flex items-start gap-4 p-6">
        <div className="shrink-0">
          <Icon className="text-red-500 w-12 h-12" />
        </div>
        <div>
          <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">
            {title}
          </h4>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
