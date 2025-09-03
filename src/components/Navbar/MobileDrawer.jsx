import React, { useState } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTrigger,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { nav_items } from "@/components/Navbar/nav-items";
import { IoMdMenu } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";

const MobileDrawer = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <IoMdMenu size={40} className="cursor-pointer transition text-white" />
      </DrawerTrigger>
      <DrawerContent className="text-center bg-gray-900 border-t border-gray-800">
        <DrawerHeader>
          <DrawerTitle className="text-red-500">Move Goal</DrawerTitle>
          <DrawerDescription className="text-red-500 font-semibold">
            Discover our features
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex-col pb-4">
          {nav_items.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`font-bold p-4 block text-md ${
                pathname === item.path ? "text-red-500" : "text-white"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.title}
            </Link>
          ))}
        </div>
        {/* <DrawerFooter>
          <DrawerClose asChild>
            <Button
              variant="outline"
              className="bg-red-500 text-white border-gray-700 hover:bg-gray-700"
            >
              Close
            </Button>
          </DrawerClose>
        </DrawerFooter> */}
      </DrawerContent>
    </Drawer>
  );
};

export default MobileDrawer;
