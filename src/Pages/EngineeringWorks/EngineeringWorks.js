import React, { useEffect } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  FaTools,
  FaCogs,
  FaIndustry,
  FaWrench,
  FaRegLightbulb,
  FaProjectDiagram,
} from "react-icons/fa";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";

const services = [
  {
    icon: <FaCogs className="text-yellow-500 text-5xl mb-4" />,
    title: "Mechanical Engineering",
    desc: "Precision engineering for HVAC, machinery, and industrial systems ensuring efficiency and reliability.",
  },
  {
    icon: <FaIndustry className="text-yellow-500 text-5xl mb-4" />,
    title: "Civil & Structural Engineering",
    desc: "Innovative and durable structural designs built for longevity and performance.",
  },
  {
    icon: <FaRegLightbulb className="text-yellow-500 text-5xl mb-4" />,
    title: "Electrical Engineering",
    desc: "Intelligent energy solutions, automation systems, and sustainable power management.",
  },
  {
    icon: <FaWrench className="text-yellow-500 text-5xl mb-4" />,
    title: "Maintenance & Fabrication",
    desc: "Custom metal fabrication and preventive maintenance for industrial excellence.",
  },
];

const stats = [
  { number: 850, suffix: "+", label: "Projects Delivered" },
  { number: 300, suffix: "+", label: "Industrial Clients" },
  { number: 100, suffix: "+", label: "Engineers & Technicians" },
  { number: 18, suffix: "+", label: "Years Experience" },
];

const EngineeringWorksPage = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      <div className="bg-gray-900 text-gray-100">
        {/* ⚙️ Hero Section */}
        <section
          className="h-[90vh] bg-cover bg-center flex items-center justify-center relative mt-24"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?auto=format&fit=crop&w=1600&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-70"></div>
          <div className="relative text-center z-10 px-6">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 text-yellow-500 tracking-wide">
              Engineering Works
            </h1>
            <p className="text-lg max-w-2xl mx-auto text-gray-200 mb-8">
              Delivering reliable, efficient, and future-ready engineering
              solutions across industries.
            </p>
            <button className="bg-yellow-500 text-black font-semibold px-8 py-3 rounded-lg text-lg hover:bg-yellow-600 transition">
              Learn More
            </button>
          </div>
        </section>

        {/* 🏭 About Section */}
        <section className="py-20 px-6 max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-yellow-500">
            Engineering the Future
          </h2>
          <p className="text-gray-300 max-w-4xl mx-auto text-lg">
            We provide end-to-end engineering services — from design and
            prototyping to construction and maintenance. Our solutions are built
            for precision, durability, and innovation, ensuring that every
            project exceeds performance standards.
          </p>
        </section>

        {/* 🧰 Services Section */}
        <section className="py-20 px-6 bg-gray-800">
          <h2 className="text-4xl font-bold text-center mb-12 text-yellow-500">
            Our Expertise
          </h2>
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 bg-gray-900 rounded-2xl shadow-lg hover:shadow-yellow-500/20 transition"
              >
                {service.icon}
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 📈 Statistics Section */}
        <section ref={ref} className="py-16 bg-black">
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

        {/* 🧩 Workflow Section */}
        <section className="py-20 px-6 bg-gray-800">
          <h2 className="text-4xl font-bold text-center mb-12 text-yellow-500">
            Our Work Process
          </h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
            {[
              { step: "01", title: "Consultation" },
              { step: "02", title: "Design & Planning" },
              { step: "03", title: "Implementation" },
              { step: "04", title: "Quality Assurance" },
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 bg-gray-900 rounded-2xl shadow-md hover:shadow-yellow-500/20 transition"
              >
                <div className="text-4xl font-bold text-yellow-500 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* 🏗️ Project Gallery */}
        <section className="py-20 px-6 bg-gray-100">
          <h2 className="text-4xl font-bold text-center mb-12 text-yellow-500">
            Our Industrial Projects
          </h2>
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
              "https://ansainteriors.com/wp-content/uploads/2020/06/ansa2024_Jewelry_shop_interior_design_white_walls_with_arched_w_583882d2-b2bb-4009-a977-ac0a91df19b8-608x800.png",
            ].map((src, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl shadow-lg hover:shadow-yellow-500/30 transition"
              >
                <img
                  src={src}
                  alt="Engineering Project"
                  className="w-full h-72 object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </section>

        {/* 👷 Testimonials */}
        <section className="py-20 bg-gray-800 text-white text-center">
          <h2 className="text-4xl font-bold mb-12 text-yellow-500">
            Client Testimonials
          </h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 px-6">
            {[
              {
                name: "Rajesh Singh",
                quote:
                  "Their engineering precision is unmatched. The project was delivered before time with zero technical issues.",
              },
              {
                name: "Anita Deshmukh",
                quote:
                  "Exceptional service quality and engineering expertise. Highly recommend for industrial construction and maintenance.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-gray-900 p-8 rounded-2xl shadow-md">
                <p className="text-gray-300 italic mb-4">“{item.quote}”</p>
                <h4 className="text-yellow-500 font-semibold">{item.name}</h4>
              </div>
            ))}
          </div>
        </section>

        {/* 📞 Call To Action */}
        <section className="py-20 bg-yellow-500 text-black text-center">
          <h2 className="text-4xl font-bold mb-4">
            Let’s Engineer Something Great
          </h2>
          <p className="text-lg mb-8">
            Connect with our experts for reliable and advanced engineering
            solutions.
          </p>
          <button className="bg-black text-yellow-500 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-900 transition">
            Contact Us
          </button>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default EngineeringWorksPage;
