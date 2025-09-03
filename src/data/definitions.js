import { FaCar, FaTags } from "react-icons/fa";
import { IoSearchSharp } from "react-icons/io5";
import { BiSupport } from "react-icons/bi";
import rent from "../assets/services/rent.png.webp";
import maintenance from "../assets/services/maintenance.png.webp";
import buy from "../assets/services/buy.png.webp";
import sale from "../assets/services/sale.png";
import parts from "../assets/services/parts.png";
import type1 from "../assets/BodyTypes/coupe.svg";
import type2 from "../assets/BodyTypes/sedan.svg";
import type3 from "../assets/BodyTypes/suv.svg";
import type4 from "../assets/BodyTypes/wagon.svg";
import type5 from "../assets/BodyTypes/pickup.svg";
import type6 from "../assets/BodyTypes/hatch.svg";
import type7 from "../assets/BodyTypes/minivan.svg";
import type8 from "../assets/BodyTypes/commercial.svg";
import type9 from "../assets/BodyTypes/other.svg";
const featuresData = [
  {
    title: "features.inventory.title",
    description: "features.inventory.description",
    icon: FaCar,
  },
  {
    title: "features.search.title",
    description: "features.search.description",
    icon: IoSearchSharp,
  },
  {
    title: "features.value.title",
    description: "features.value.description",
    icon: FaTags,
  },
  {
    title: "features.support.title",
    description: "features.support.description",
    icon: BiSupport,
  },
];
const ServicesData = [
  {
    imageSrc: buy,
    title: "services.buy.title",
    description: "services.buy.description",
    link: "/carsSearch",
  },
  {
    imageSrc: sale,
    title: "services.sell.title",
    description: "services.sell.description",
    link: "/joinUs",
  },
  {
    imageSrc: maintenance,
    title: "services.maintenance.title",
    description: "services.maintenance.description",
    link: "/joinUs",
  },
  {
    imageSrc: rent,
    title: "services.rent.title",
    description: "services.rent.description",
    link: "#",
  },
  {
    imageSrc: parts,
    title: "services.parts.title",
    description: "services.parts.description",
    link: "#",
  },
];
const fuelType = [
  {
    value: "petrol",
    label: "بانزين",
  },
  {
    value: "diesel",
    label: "مازوت",
  },
  {
    value: "hybrid",
    label: "هايبرد",
  },
  {
    value: "electric",
    label: "كهرباء",
  },
];

const body_type = [
  {
    value: 1,
    label: "coupe",
    image: type1,
  },
  {
    value: 2,
    label: "sedan",
    image: type2,
  },
  {
    value: 3,
    label: "suv",
    image: type3,
  },
  {
    value: 4,
    label: "wagon",
    image: type4,
  },
  {
    value: 5,
    label: "pickup",
    image: type5,
  },
  {
    value: 6,
    label: "hatch",
    image: type6,
  },
  {
    value: 7,
    label: "minivan",
    image: type7,
  },
  {
    value: 8,
    label: "commercial",
    image: type8,
  },
  {
    value: 9,
    label: "other",
    image: type9,
  },
];
const statusOptions = [
  {
    value: "new",
    label: "New",
  },
  {
    value: "used",
    label: "Used",
  },
];

export { featuresData, statusOptions, ServicesData, fuelType, body_type };
