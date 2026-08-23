import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaAward,
  FaUsers,
  FaDraftingCompass,
  FaHandshake,
} from "react-icons/fa";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import siteConfig from "../../config/siteConfig";

const values = [
  {
    icon: <FaDraftingCompass className="text-yellow-500 text-4xl mb-3" />,
    title: "Thoughtful Design",
    desc: "Every layout is planned around how you actually live, work, or heal — not just how it photographs.",
  },
  {
    icon: <FaAward className="text-yellow-500 text-4xl mb-3" />,
    title: "Quality Execution",
    desc: "From material selection to final finishing, our site teams follow the design brief to the last detail.",
  },
  {
    icon: <FaHandshake className="text-yellow-500 text-4xl mb-3" />,
    title: "Honest Process",
    desc: "Transparent quotes, clear timelines, and regular updates — no surprises mid-project.",
  },
  {
    icon: <FaUsers className="text-yellow-500 text-4xl mb-3" />,
    title: "Client First",
    desc: "12.6K+ followers and counting trust us with their homes, offices, and healthcare spaces.",
  },
];

const process = [
  { step: "01", title: "Consultation", desc: "We understand your space, budget, and vision." },
  { step: "02", title: "Design & 3D View", desc: "Detailed layouts, moodboards, and 3D visualizations." },
  { step: "03", title: "Execution", desc: "Fabrication, civil, electrical & finishing handled end-to-end." },
  { step: "04", title: "Handover", desc: "Final walkthrough and handover, on schedule." },
];

function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      <div className="bg-white text-gray-800">
        {/* Hero */}
        <section
          className="h-[60vh] bg-cover bg-center flex items-center justify-center text-white relative mt-24"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
          <div className="text-center relative z-10 max-w-3xl px-4">
            <p className="uppercase tracking-widest text-yellow-400 mb-3 text-sm">
              About Us
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              {siteConfig.businessName}
            </h1>
            <p className="text-base sm:text-lg opacity-90">
              {siteConfig.tagline}
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-yellow-600 uppercase tracking-widest mb-3 text-sm font-medium">
              Who We Are
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Based in {siteConfig.address.city}, designing spaces people love.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              {siteConfig.shortName} is an interior design and architecture
              studio delivering interiors, exteriors, commercial fit-outs,
              landscaping, renovation, fabrication and 3D design services for
              homes, offices, and healthcare spaces.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Our in-house team manages design, 3D visualization and on-site
              execution together, so what you approve on paper is exactly what
              gets built.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-lg transition"
            >
              Start Your Project
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
              alt="Interior work"
              className="rounded-2xl h-64 object-cover w-full"
            />
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80"
              alt="Interior work"
              className="rounded-2xl h-64 object-cover w-full mt-8"
            />
          </div>
        </section>

        {/* Values */}
        <section className="bg-gray-50 py-20 px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-14">
            Why Clients Choose Us
          </h2>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {values.map((v, i) => (
              <div
                key={i}
                className="p-8 bg-white shadow-md rounded-2xl hover:shadow-xl transition"
              >
                {v.icon}
                <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-14">
            How We Work
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <div
                key={i}
                className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition text-center"
              >
                <div className="text-4xl font-bold text-yellow-500 mb-3">
                  {p.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-yellow-500 text-black text-center px-6">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Let's Design Your Next Space Together
          </h2>
          <p className="text-lg mb-8 max-w-xl mx-auto">
            Tell us about your project and our team will get back to you
            within 24 hours.
          </p>
          <Link
            to="/contact"
            className="bg-black text-yellow-500 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-900 transition inline-block"
          >
            Get in Touch
          </Link>
        </section>
      </div>
      <Footer />
    </>
  );
}

export default About;
