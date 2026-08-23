import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

function HomeSlider() {
    const slides = [
        {
            img: "https://wpbim.themescamp.com/wp-content/uploads/2020/07/sq-img-07-1.jpg",
            title: "Innovative Modern Design And Work",
            desc: " The final design package as per latest approval and client dreams. The final design package as per latest approval and client dreams and art work requirements to acceptance. ",
        },
        {
            img: "https://images.homify.com/v1581784267/p/photo/image/3349737/Masterbedroom.jpg",
            title: "Innovative Modern Design And Work",
            desc: " The final design package as per latest approval and client dreams. The final design package as per latest approval and client dreams and art work requirements to acceptance. ",
        },
        {
            img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?cs=srgb&dl=pexels-fotoaibe-1571460.jpg&fm=jpg",
            title: "Innovative Modern Design And Work",
            desc: " The final design package as per latest approval and client dreams. The final design package as per latest approval and client dreams and art work requirements to acceptance. ",
        },
        {
            img: "https://media.designcafe.com/wp-content/uploads/2023/01/31151510/contemporary-interior-design-ideas-for-your-home.jpg",
            title: "Innovative Modern Design And Work",
            desc: " The final design package as per latest approval and client dreams. The final design package as per latest approval and client dreams and art work requirements to acceptance. ",
        },
    ];

    return (
        <div className="relative mt-24">
            <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop={true}
                pagination={{ clickable: true }}
                className="h-[80vh] md:h-[90vh]"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="h-full flex items-center  text-white px-4"
                            style={{
                                backgroundImage: `url(${slide.img})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                        >
                            <div className="bg-black/40 w-full h-full absolute top-0 left-0" />
                            <div className="relative z-10 max-w-3xl">
                                {/* Heading */}
                                <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold leading-snug drop-shadow-lg">
                                    {slide.title}
                                </h1>

                                {/* Subtext */}
                                <p className="mt-4 text-base sm:text-lg md:text-2xl drop-shadow-md">
                                    {slide.desc}
                                </p>

                                <p className=" gap-4 flex ">
                                    <Link
                                        to="/contact"
                                        className="inline-block mt-6 hover:text-black hover:bg-white border border-white text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold  transition w-full sm:w-auto text-center"
                                    >
                                        Get Started
                                    </Link>
                                    <Link
                                        to="/about"
                                        className="inline-block mt-6 border hover:text-black hover:bg-white border-white text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold  transition w-full sm:w-auto text-center"
                                    >
                                        Learn More
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default HomeSlider;
