import React, { useEffect } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  FaBuilding,
  FaDraftingCompass,
  FaHardHat,
  FaProjectDiagram,
  FaCity,
  FaTools,
  FaCubes,
} from "react-icons/fa";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";

const services = [
  {
    icon: <FaBuilding className="text-yellow-500 text-5xl mb-4" />,
    title: "Commercial Architecture",
    desc: "Innovative designs for offices, malls, and corporate spaces that define modern infrastructure.",
  },
  {
    icon: <FaHardHat className="text-yellow-500 text-5xl mb-4" />,
    title: "Residential Architecture",
    desc: "Crafting homes that balance elegance, comfort, and contemporary design.",
  },
  {
    icon: <FaDraftingCompass className="text-yellow-500 text-5xl mb-4" />,
    title: "Urban Planning",
    desc: "Comprehensive urban development projects integrating sustainability and functionality.",
  },
  {
    icon: <FaProjectDiagram className="text-yellow-500 text-5xl mb-4" />,
    title: "Structural Design",
    desc: "Safe and efficient structures designed to perfection by expert engineers and architects.",
  },
];

const stats = [
  { number: 1200, suffix: "+", label: "Architectural Projects" },
  { number: 40, suffix: "+", label: "Cities Covered" },
  { number: 80, suffix: "+", label: "Architects & Engineers" },
  { number: 15, suffix: "+", label: "Years of Excellence" },
];

const ArchitecturePage = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      <div className="bg-gray-50 text-gray-800">
        {/* 🏙️ Hero Section */}
        <section
          className="h-[90vh] bg-cover bg-center flex items-center justify-center relative mt-24"
          style={{
            backgroundImage:
              "url('https://sculptdesignstudio.com/wp-content/uploads/2023/09/Elevation_Cam-1_01-2-2048x1536.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-70"></div>
          <div className="relative text-center text-white z-10 px-6">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-wide">
              Architectural Brilliance
            </h1>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Shaping skylines and redefining modern architecture with creativity, technology, and precision.
            </p>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-lg text-lg transition">
              Explore Our Projects
            </button>
          </div>
        </section>

        {/* 🏗️ About Section */}
        <section className="py-20 px-6 max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Building Dreams into Reality</h2>
          <p className="text-gray-600 max-w-4xl mx-auto text-lg">
            Our architectural philosophy blends innovation, sustainability, and timeless design. We collaborate with
            clients to create impactful spaces that stand as landmarks. From concept to construction — our team brings
            visions to life with precision and purpose.
          </p>
        </section>

        {/* 🧱 Services Section */}
        <section className="bg-white py-20 px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Our Core Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 text-center bg-gray-50 shadow-md rounded-2xl hover:shadow-2xl transition"
              >
                {service.icon}
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 📊 Statistics */}
        <section ref={ref} className="py-16 bg-black text-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 text-center gap-10">
            {stats.map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                <h2 className="text-5xl font-bold text-yellow-500">
                  {inView ? <CountUp end={item.number} duration={3} /> : "0"}
                  {item.suffix}
                </h2>
                <p className="text-gray-300 mt-2 text-lg">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 🧩 Design Process Section */}
        <section className="py-20 px-6 bg-gray-100">
          <h2 className="text-4xl font-bold text-center mb-12">Our Design Process</h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
            {[
              { step: "01", title: "Concept & Research" },
              { step: "02", title: "3D Visualization" },
              { step: "03", title: "Planning & Documentation" },
              { step: "04", title: "Execution & Handover" },
            ].map((item, index) => (
              <div key={index} className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition">
                <div className="text-4xl font-bold text-yellow-500 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* 🏢 Featured Projects */}
        <section className="py-20 px-6 bg-white">
          <h2 className="text-4xl font-bold text-center mb-12">Featured Projects</h2>
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1529429617124-95b109e86bb8?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
            ].map((src, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={src}
                  alt="Architecture project"
                  className="w-full h-72 object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </section>

        {/* 🧑‍💼 Testimonials */}
        <section className="py-20 bg-gray-900 text-white text-center">
          <h2 className="text-4xl font-bold mb-12">What Our Clients Say</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 px-6">
            {[
              {
                name: "Rahul Verma",
                quote:
                  "The architectural design exceeded our expectations. The attention to detail and innovative layout were phenomenal.",
              },
              {
                name: "Priya Kapoor",
                quote:
                  "Their team transformed our commercial building into a modern landmark. Highly professional and creative minds!",
              },
            ].map((item, i) => (
              <div key={i} className="bg-gray-800 p-8 rounded-2xl shadow-md">
                <p className="text-gray-300 italic mb-4">“{item.quote}”</p>
                <h4 className="text-yellow-500 font-semibold">{item.name}</h4>
              </div>
            ))}
          </div>
        </section>

        {/* 📞 Call To Action */}
        <section className="py-20 bg-yellow-500 text-black text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Build the Future?</h2>
          <p className="text-lg mb-8">
            Partner with us for your next architectural masterpiece.
          </p>
          <button className="bg-black text-yellow-500 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-900 transition">
            Contact Us Today
          </button>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default ArchitecturePage;
