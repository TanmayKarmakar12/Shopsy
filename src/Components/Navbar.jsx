import React, { useState } from "react";
import Logo from "../assets/logo.png";
import { IoMdSearch } from "react-icons/io";
import { FaCartShopping, FaBars, FaXmark } from "react-icons/fa6";
import { FaCaretDown } from "react-icons/fa";
import DarkMode from "./DarkMode";

const Menu = [
  { id: 1, name: "Home", link: "/" },
  { id: 2, name: "Our Products", link: "#our-products" },
  { id: 3, name: "Best Products", link: "#best-products" },
  { id: 4, name: "Offer", link: "#offer" },
  { id: 5, name: "Reviews", link: "#reviews" },
  { id: 6, name: "About Us", link: "#about" },
];



const Navbar = ({ handleOrderPopup }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40">
      {/* upper Navbar */}
      <div className="bg-primary/40 py-2">
        <div className="container flex justify-between items-center px-4 mx-auto">
          <div>
            <a href="#" className="font-bold text-2xl sm:text-3xl flex gap-2 items-center">
              <img src={Logo} alt="Logo" className="w-10" />
              Shopsy
            </a>
          </div>

          {/* right side items */}
          <div className="flex justify-between items-center gap-4">
            {/* search bar */}
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="search"
                className="w-50 group-hover:w-75 transition-all duration-300 rounded-full border border-gray-300 px-3 py-1 focus:outline-none focus:border-primary dark:border-gray-500 dark:bg-gray-800"
              />
              <IoMdSearch className="text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
            </div>

            {/* order button */}
            <button
              onClick={handleOrderPopup}
              className="bg-linear-to-r from-primary to-secondary transition-all duration-200 text-black dark:text-white py-1 px-4 rounded-full flex items-center gap-3 group"
            >
              <span className="group-hover:block hidden transition-all duration-200">
                Order
              </span>
              <FaCartShopping className="text-xl text-black dark:text-white drop-shadow-sm cursor-pointer" />
            </button>

            {/* Darkmode Switch */}
            <div>
              <DarkMode />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="sm:hidden text-2xl p-1 focus:outline-none z-50 relative"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <FaXmark /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* lower Navbar (Desktop Menu) */}
      <div data-aos="zoom-in" className="hidden sm:flex justify-center py-2">
        <ul className="flex items-center gap-4">
          {Menu.map((data) => (
            <li key={data.id}>
              <a
                href={data.link}
                className="inline-block px-4 hover:text-primary duration-200 font-semibold"
              >
                {data.name}
              </a>
            </li>
          ))}
          {/* Simple Dropdown and Links */}
        
        </ul>
      </div>

      {/* Mobile Desktop Menu Drawer */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white dark:bg-gray-900 transition-all duration-300 transform ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } sm:hidden z-40 flex flex-col justify-center items-center`}
      >
        <ul className="flex flex-col gap-6 text-xl text-center">
          {Menu.map((data) => (
            <li key={data.id}>
              <a
                href={data.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 hover:text-primary duration-200 font-medium"
              >
                {data.name}
              </a>
            </li>
          ))}
    
        </ul>
      </div>
    </div>
  );
};

export default Navbar;