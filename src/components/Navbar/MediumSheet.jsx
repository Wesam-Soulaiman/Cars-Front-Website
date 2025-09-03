import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { nav_items } from "@/components/Navbar/nav-items";
import { IoMdMenu } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";

const MediumSheet = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <IoMdMenu
          size={40}
          className="cursor-pointer hover:text-red-500 transition text-white"
        />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="bg-gray-900 text-white border-l border-gray-800 w-[300px]"
      >
        <SheetHeader>
          <SheetTitle className="text-red-500 mt-5">Menu</SheetTitle>
          <SheetDescription className="text-red-500 font-semibold">
            Discover our features
          </SheetDescription>
        </SheetHeader>
        <div className="flex-col py-4  text-center">
          {nav_items.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`font-bold p-2 hover:text-red-500 block text-lg ${
                pathname === item.path ? "text-red-500" : "text-white"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.title}
            </Link>
          ))}
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <SheetClose asChild>
            <Button
              variant="outline"
              className="w-full bg-gray-800 text-white border-gray-700 hover:bg-gray-700"
            >
              Close
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MediumSheet;
