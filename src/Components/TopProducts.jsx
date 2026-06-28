import React from "react";
import Img1 from "../assets/shirt/shirt.png";
import Img2 from "../assets/shirt/shirt2.png";
import Img3 from "../assets/shirt/shirt3.png";
import { FaStar } from "react-icons/fa";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Casual Wear",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    img: Img2,
    title: "Printed shirt",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    img: Img3,
    title: "Women shirt",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

const TopProducts = ({ handleOrderPopup }) => {
  return (
    <div id="best-products" className="py-14 w-full flex justify-center items-center">
      <div className="container mx-auto px-4">
        
        {/* Header section */}
        <div className="text-center mb-24 max-w-150 mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            Top Rated Products for you
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Best Products
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400 mt-1">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
            asperiores modi Sit asperiores modi
          </p>
        </div>

        {/* Body section */}
        {/* 👇 Added px-4 on mobile viewports so full-width cards have breathing room from the screen edge */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-24 sm:gap-14 md:gap-5 place-items-center px-4 sm:px-0">
          {ProductsData.map((data) => (
            <div
              key={data.id}
              data-aos="zoom-in"
              /* 👇 FIX: Changed max-w-75 to w-full on mobile, allowed controlled stretching on sm+ */
              className="rounded-2xl bg-white dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group w-full sm:max-w-70 md:max-w-75 mt-16 sm:mt-0"
            >
              {/* image section */}
              <div className="h-25">
                <img
                  src={data.img}
                  alt={data.title}
                  className="max-w-35 block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
                />
              </div>
              
              {/* details section */}
              <div className="p-4 text-center">
                {/* star rating */}
                <div className="w-full flex items-center justify-center gap-1 mb-2">
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                </div>
                <h1 className="text-xl font-bold">{data.title}</h1>
                <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2 mt-1 px-2">
                  {data.description}
                </p>
                
                <button
                  className="bg-primary text-black py-1 px-4 rounded-full mt-4 duration-300 transform hover:scale-105 group-hover:bg-white group-hover:text-black font-semibold"
                  onClick={handleOrderPopup}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TopProducts;