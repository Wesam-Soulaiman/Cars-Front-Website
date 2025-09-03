import React from "react";
import Select from "react-select";
import { X } from "lucide-react"; // Import the X icon

const red500 = "#EF4444"; // Tailwind red-500
const red300 = "#FCA5A5"; // Tailwind red-300
const gray300 = "#D1D5DB"; // Tailwind gray-300

const customStyles = {
  control: (base, state) => ({
    ...base,
    borderColor: state.isFocused ? red500 : gray300,
    "&:hover": { borderColor: red500 },
    boxShadow: state.isFocused ? `0 0 0 2px ${red300}` : "none",
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected ? red500 : "white",
    color: state.isSelected ? "white" : "black",
    "&:hover": { backgroundColor: red300, color: "black" },
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: red500,
    "&:hover": {
      color: red300,
    },
  }),
  clearIndicator: (base) => ({
    ...base,
    color: red500,
    "&:hover": {
      color: red300,
    },
  }),
};

const CustomSelect = ({ isClearable = true, ...props }) => {
  return <Select {...props} styles={customStyles} isClearable={isClearable} />;
};

export default CustomSelect;
