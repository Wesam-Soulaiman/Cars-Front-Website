import React from "react";
import { nav_items } from "./nav-items";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const { pathname } = useLocation();

  return (
    <div className="hidden sm:flex justify-evenly items-center w-1/2 text-xl">
      {nav_items.map((item, index) => (
        <Link
          key={index}
          to={item.path}
          className={`cursor-pointer group ${
            pathname === item.path ? "text-red-500" : "text-white"
          }`}
        >
          <p className="hover:text-red-500 duration-200 ease-linear group-hover:-translate-y-1">
            {item.title}
          </p>
          <div
            className={`border-b duration-200 ease-linear ${
              pathname === item.path
                ? "border-red-500 opacity-100 w-full"
                : "opacity-0 w-0 group-hover:opacity-100 hover:border-red-500 group-hover:w-full"
            }`}
          ></div>
        </Link>
      ))}
    </div>
  );
};

export default Navigation;
