import React from "react";
import Image1 from "../assets/hero/women.png";
import Image2 from "../assets/hero/shopping.png";
import Image3 from "../assets/hero/sale.png";
import Slider from "react-slick";

const SliderComponent = Slider.default || Slider;

const ImageList = [
    {
        id: 1,
        img: Image1,
        title: "Upto 50% off on all Men's Wear",
        description: "lorem His Life will forever be Changed dolor sit amet..."
    },
];

const Hero = ({ handleOrderPopup }) => {
    var settings = {
        dots: false,
        arrows: false,
        infinite: true,
        speed: 800,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        cssEase: "ease-in-out",
        pauseOnHover: false,
        pauseOnFocus: true,
    };

    return (
        <div id="products" className="relative overflow-hidden min-h-137.5 sm:min-h-162.5 bg-gray-100 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200 ">
            <div className="h-175 w-175 bg-primary/40 absolute -top-1/2 right-0 rounded-3xl rotate-45 -z-10"></div>
            
            {/* 👇 FIX: Added mx-auto to center it and px-4/sm:px-8 to provide left & right spacing */}
            <div className="container mx-auto px-4 sm:px-8 pb-8 sm:pb-0">

                <SliderComponent {...settings}>
                    {ImageList.map((data) => (
                        <div key={data.id}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10">
                                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">{data.title}</h1>
                                    <p className="text-sm max-w-md mx-auto sm:mx-0">{data.description}</p>
                                    <div>
                                        <button
                                            onClick={handleOrderPopup}
                                            className="bg-linear-to-r from-primary to-secondary hover:scale-105 duration-200 text-black dark:text-white py-2 px-4 rounded-full font-medium"
                                        >
                                            Order Now
                                        </button>
                                    </div>
                                </div>
                                <div className="order-1 sm:order-2 flex justify-center items-center">
                                    <div className="relative z-10">
                                        <img src={data.img} alt="" className="w-75 h-75 sm:h-112.5 sm:w-112.5 sm:scale-105 lg:scale-110 object-contain mx-auto" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </SliderComponent>

            </div>
        </div>
    );
};

export default Hero;