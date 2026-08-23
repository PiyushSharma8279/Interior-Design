import React from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    src: "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&auto=format&fit=crop",
    title: "2BHK",
    price: "Starting at 3.57L*",
  },
  {
    src: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&auto=format&fit=crop",
    title: "3BHK",
    price: "Starting at 4.5L*",
  },
  {
    src: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=800&auto=format&fit=crop",
    title: "4BHK",
    price: "Starting at 5.8L*",
  },
  {
    src: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=800&auto=format&fit=crop",
    title: "Modular Kitchen",
    price: "Starting at 1.37L*",
  },
  {
    src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop",
    title: "Bedroom",
    price: "Starting at 1.49L*",
  },
  {
    src: "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?w=800&auto=format&fit=crop",
    title: "Living Room",
    price: "Starting at 1.2L*",
  },
];

const InteriorPortfolio = () => {
  return (
    <div className="py-16 px-6 bg-gray-100">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">Home for Every Budget</h2>
        <p className="text-yellow-600 mt-2 text-lg font-medium">
          Interior Design Portfolio
        </p>
      </div>

      {/* Grid Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((item, index) => (
          <div
            key={index}
            className="relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 group"
          >
            {/* Background Image */}
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Price Tag */}
            <div className="absolute top-4 left-4 bg-[#4b2c2c]/90 text-white text-sm font-semibold px-4 py-2 rounded-full">
              {item.price}
            </div>

            {/* Title */}
            <div className="absolute bottom-4 left-4">
              <p className="text-white text-xl font-semibold drop-shadow-md">
                {item.title}
              </p>
            </div>

            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-500"></div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/portfolio"
          className="inline-block bg-[#4b2c2c] text-white px-8 py-3 rounded-md font-medium hover:bg-[#3a2222] transition"
        >
          View Full Portfolio
        </Link>
      </div>
    </div>
  );
};

export default InteriorPortfolio;
