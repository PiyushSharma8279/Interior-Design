import React, { useEffect } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { FaCouch, FaPaintRoller, FaLightbulb, FaHome } from "react-icons/fa";
import Footer from "../../Components/Footer/Footer";
import Header from "../../Components/Header/Header";

const services = [
    {
        icon: <FaCouch className="text-yellow-600 text-5xl mb-4" />,
        title: "Luxury Furniture Design",
        desc: "Custom-made furniture designed to complement your interior aesthetics and functionality.",
    },
    {
        icon: <FaPaintRoller className="text-yellow-600 text-5xl mb-4" />,
        title: "Wall & Texture Finishes",
        desc: "Premium textures and modern finishes that redefine your living space.",
    },
    {
        icon: <FaLightbulb className="text-yellow-600 text-5xl mb-4" />,
        title: "Lighting & Ambience",
        desc: "Strategic lighting solutions that elevate comfort and highlight your space’s character.",
    },
    {
        icon: <FaHome className="text-yellow-600 text-5xl mb-4" />,
        title: "Complete Home Makeover",
        desc: "From planning to execution, we deliver stunning, personalized interiors.",
    },
];

const stats = [
    { number: 500, suffix: "+", label: "Projects Completed" },
    { number: 250, suffix: "+", label: "Happy Clients" },
    { number: 50, suffix: "+", label: "Design Experts" },
    { number: 12, suffix: "+", label: "Years Experience" },
];

const InteriorDesignPage = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
     useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
        <Header/>
            <div className="bg-white text-gray-800">

                {/* 🌟 Hero Section */}
                <section
                    className="h-[80vh] bg-cover bg-center flex items-center justify-center text-white relative mt-24"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&q=80')",
                    }}
                >
                    <div className="absolute inset-0 bg-black bg-opacity-60"></div>
                    <div className="text-center relative z-10 max-w-2xl px-4">
                        <h1 className="text-5xl font-bold mb-4">Interior Design that Inspires</h1>
                        <p className="text-lg mb-6">
                            Transforming spaces into artful environments that reflect your personality and lifestyle.
                        </p>
                        <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg text-lg transition">
                            Discover More
                        </button>
                    </div>
                </section>

                {/* 🏡 About Section */}
                <section className="py-20 px-6 max-w-6xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-6">About Our Studio</h2>
                    <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                        We are a passionate team of interior designers creating beautiful, functional, and timeless
                        spaces. Our mission is to bring your vision to life with creativity and precision — turning
                        every corner into a masterpiece.
                    </p>
                </section>

                {/* 🪑 Services Section */}
                <section className="bg-gray-50 py-16 px-6">
                    <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
                    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="p-8 bg-white shadow-md rounded-2xl hover:shadow-xl transition"
                            >
                                {service.icon}
                                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                                <p className="text-gray-600">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 📊 Statistics Section */}
                <section ref={ref} className="py-16 bg-white">
                    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 text-center gap-10">
                        {stats.map((item, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <h2 className="text-5xl font-bold text-yellow-600">
                                    {inView ? <CountUp end={item.number} duration={3} /> : "0"}
                                    {item.suffix}
                                </h2>
                                <p className="text-gray-700 mt-2 text-lg">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 🖼️ Projects Section */}
                <section className="py-20 px-6 bg-gray-50">
                    <h2 className="text-4xl font-bold text-center mb-12">Recent Projects</h2>
                    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            "https://ansainteriors.com/wp-content/uploads/2020/06/BEDROOM-11-584x400.jpg",
                            "https://ansainteriors.com/wp-content/uploads/2020/06/luxury-bathroom-interiors-by-ANSA-720x800.jpg",
                            "https://ansainteriors.com/wp-content/uploads/2020/06/ansaint281__a5027d60-c42e-4567-b800-d1b25f1feffd-400x400.png",
                        ].map((src, i) => (
                            <div
                                key={i}
                                className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition"
                            >
                                <img
                                    src={src}
                                    alt="project"
                                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* 📞 Contact Section */}
                <section className="py-20 bg-yellow-600 text-white text-center">
                    <h2 className="text-4xl font-bold mb-4">Let’s Design Your Dream Space</h2>
                    <p className="text-lg mb-8">Contact our experts today to get started on your next project.</p>
                    <button className="bg-white text-yellow-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition">
                        Get in Touch
                    </button>
                </section>
                <Footer/>
            </div>
        </>
    );
};

export default InteriorDesignPage;
