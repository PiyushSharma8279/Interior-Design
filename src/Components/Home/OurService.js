import React from "react";
import { FaRulerCombined, FaLightbulb, FaCubes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const services = [
  {
    title: "Architecture Studio",
    description:
      "We design spaces and ambiances to best meet clients’ functional and reasonable standards.",
    icon: <FaRulerCombined className="text-5xl text-[#b8966b]" />,
    img: "https://wpbim.themescamp.com/wp-content/uploads/2020/07/sq-img-07-1.jpg",
    path: "/architect-design"

  },
  {
    title: "Interior Design",
    description:
      "The interior dynamics of built spaces and reasonable standards to be greeting and welcoming.",
    icon: <FaLightbulb className="text-5xl text-[#b8966b]" />,
    img: "https://wpbim.themescamp.com/wp-content/uploads/2020/07/img-01-1.jpg",
    path: "/interior-design"
  },
  {
    title: "Engineering Works",
    description:
      "To cover reasonable standards in structure, mechanical, electrical, and plumbing for (MEP).",
    icon: <FaCubes className="text-5xl text-[#b8966b]" />,
    img: "https://wpbim.themescamp.com/wp-content/uploads/2020/07/sq-img-12-1.jpg",
    path: "/engineering-works"
  },
];

function OurServices() {
  const navigate = useNavigate()
  return (
    <section className="bg-[#f9f9f9] py-20">
      {/* Heading */}
      <div className="text-center mb-14 px-6">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">OUR SERVICES</h2>
        <p className="text-gray-500 max-w-3xl mx-auto">
          This includes consulting multidisciplinary work with design and
          engineering, our world branches giving full support for executing
          professional work.
        </p>
      </div>

      {/* Service Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
          >
            {/* Background Image */}
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-[380px] object-cover transform group-hover:scale-110 transition duration-700"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-white/95 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-center items-center text-center px-6 py-8">
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <button className="bg-[#b8966b] text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-[#a88757] transition"
              onClick={()=> navigate("/interior-design")}>
                Show More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurServices;
