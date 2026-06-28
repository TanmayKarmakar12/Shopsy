import React from "react";
import footerLogo from "../assets/logo.png";
import Banner from "../assets/website/footer-pattern.jpg";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

const BannerImg = {
  backgroundImage: `url(${Banner})`,
  backgroundPosition: "bottom center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  minHeight: "400px", // Gives the city outline vector background appropriate breathing space
  width: "100%",
};

const FooterLinks = [
  { title: "Home", link: "/#" },
  { title: "About", link: "/#about" },
  { title: "Contact", link: "/#contact" },
  { title: "Blog", link: "/#blog" },
];

const Footer = () => {
  return (
    <div id="about" style={BannerImg} className="text-white flex items-center relative backend-footer">
      <div className="container mx-auto px-4 w-full">
        {/* Simplified and robust 4-column layout on medium/large devices */}
        <div 
          data-aos="zoom-in" 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-12 pb-32 md:pb-40"
        >
          
          {/* Column 1: Company Info */}
          <div className="flex flex-col gap-3 px-2">
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <img src={footerLogo} alt="Shopsy" className="w-10 h-10 object-contain" />
              Shopsy
            </h1>
            <p className="text-sm text-gray-300 leading-relaxed max-w-xs">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum in
              beatae ea recusandae blanditiis veritatis.
            </p>
          </div>

          {/* Column 2: Important Links */}
          <div className="md:pl-10 px-2">
            <h1 className="text-xl font-bold mb-4 tracking-wide">Important Links</h1>
            <ul className="flex flex-col gap-3">
              {FooterLinks.map((link) => (
                <li
                  className="cursor-pointer hover:text-primary hover:translate-x-1 duration-300 text-gray-300 text-sm"
                  key={`important-${link.title}`}
                >
                  <a href={link.link}>{link.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Links */}
          <div className="md:pl-6 px-2">
            <h1 className="text-xl font-bold mb-4 tracking-wide">Links</h1>
            <ul className="flex flex-col gap-3">
              {FooterLinks.map((link) => (
                <li
                  className="cursor-pointer hover:text-primary hover:translate-x-1 duration-300 text-gray-300 text-sm"
                  key={`links-${link.title}`}
                >
                  <a href={link.link}>{link.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Socials */}
          <div className="flex flex-col gap-6 px-2 md:items-start">
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-primary transition-colors duration-200">
                <FaInstagram className="text-2xl" />
              </a>
              <a href="#" className="hover:text-primary transition-colors duration-200">
                <FaFacebook className="text-2xl" />
              </a>
              <a href="#" className="hover:text-primary transition-colors duration-200">
                <FaLinkedin className="text-2xl" />
              </a>
            </div>
            
            {/* Updated Address Info */}
            <div className="flex flex-col gap-3 text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <FaLocationArrow className="shrink-0 text-primary" />
                <p>Kolkata, West Bengal</p>
              </div>
              <div className="flex items-center gap-3">
                <FaMobileAlt className="shrink-0 text-primary" />
                <p>+91 7908836189</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Footer;