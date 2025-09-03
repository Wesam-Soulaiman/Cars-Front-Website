import React from "react";

const red500 = "#EF4444"; // Tailwind red-500
const gray300 = "#D1D5DB"; // Tailwind gray-300

const CustomRadio = ({ name, value, checked, onChange, label }) => {
  return (
    <label className="cursor-pointer flex items-center gap-2 text-md">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="hidden"
      />
      <div
        className={`w-5 h-5 rounded-full border-2 border-${gray300} relative flex items-center justify-center ${
          checked ? "bg-red-500" : "bg-white"
        }`}
      >
        {checked && <div className={`w-3 h-3 rounded-full bg-${red500}`}></div>}
      </div>
      <span>{label}</span>
    </label>
  );
};

export default CustomRadio;
