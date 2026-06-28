import React from "react";
import BannerImg from "../assets/women/women2.jpg";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";
import { MdOutlineLocalOffer } from "react-icons/md"; // Swapped out duplicate icon for variety

const Banner = () => {
  return (
    <div id="offer" className="min-h-137.5 flex justify-center items-center py-12 sm:py-0 bg-gray-50 dark:bg-gray-950 dark:text-white transition-colors duration-200">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Image Section */}
          <div data-aos="zoom-in" className="flex justify-center">
            <img
              src={BannerImg}
              alt="Winter Sale"
              className="max-w-100 w-full h-87.5 md:h-112.5 rounded-2xl mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,0.3)] object-cover"
            />
          </div>

          {/* Text Details Section */}
          <div className="flex flex-col justify-center gap-6 text-center md:text-left pt-6 md:pt-0">
            <h1 data-aos="fade-up" className="text-3xl sm:text-4xl font-bold leading-tight">
              Winter Sale up to 50% Off
            </h1>
            <p
              data-aos="fade-up"
              className="text-sm text-gray-500 dark:text-gray-400 tracking-wide leading-6 max-w-md mx-auto md:mx-0"
            >
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque
              reiciendis inventore iste ratione ex alias quis magni at optio.
            </p>
            
            {/* Grid Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 max-w-md mx-auto md:mx-0 text-left">
              <div data-aos="fade-up" className="flex items-center gap-4">
                <GrSecure className="text-4xl h-12 w-12 shadow-md p-3 rounded-full bg-violet-100 dark:bg-violet-500 dark:text-white text-violet-700" />
                <span className="font-medium text-sm sm:text-base">Quality Products</span>
              </div>
              <div data-aos="fade-up" className="flex items-center gap-4">
                <IoFastFood className="text-4xl h-12 w-12 shadow-md p-3 rounded-full bg-orange-100 dark:bg-orange-500 dark:text-white text-orange-700" />
                <span className="font-medium text-sm sm:text-base">Fast Delivery</span>
              </div>
              <div data-aos="fade-up" className="flex items-center gap-4">
                <GiFoodTruck className="text-4xl h-12 w-12 shadow-md p-3 rounded-full bg-green-100 dark:bg-green-500 dark:text-white text-green-700" />
                <span className="font-medium text-sm sm:text-base">Easy Payment</span>
              </div>
              <div data-aos="fade-up" className="flex items-center gap-4">
                <MdOutlineLocalOffer className="text-4xl h-12 w-12 shadow-md p-3 rounded-full bg-yellow-100 dark:bg-yellow-500 dark:text-white text-yellow-700" />
                <span className="font-medium text-sm sm:text-base">Get Offers</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Banner;