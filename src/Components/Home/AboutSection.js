import React from "react";
import { Link } from "react-router-dom";

function AboutSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between py-16 px-6 md:px-16 lg:px-24 bg-white">
      {/* LEFT SIDE IMAGE CARD */}
      <div className="relative w-full md:w-1/2 h-[400px] md:h-[500px] mb-10 md:mb-0">
        {/* Background Image */}
        <img
          src="https://wpbim.themescamp.com/wp-content/uploads/2020/07/sq-img-07-1.jpg"
          alt="Experience"
          className="w-full h-full object-cover rounded-lg"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-white/60 flex flex-col justify-center items-center text-center p-8 rounded-lg">
          <p className="text-sm uppercase tracking-widest text-[#a4895b] mb-2">
            Homespace Interiors & Designs
          </p>
          <h1 className="text-[70px] sm:text-[100px] font-bold text-black leading-none">12.6K+</h1>
          <p className="text-gray-600 text-lg font-medium tracking-wide">
            Happy Followers & Clients
          </p>
        </div>
      </div>

      {/* RIGHT SIDE CONTENT */}
      <div className="w-full md:w-1/2 md:pl-12">
        <p className="text-[#a4895b] uppercase tracking-widest mb-3">
          About the Company
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-snug mb-6">
          The Best Interior <br /> Designers for your next project.
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-8">
          Homespace Interiors & Designs is a Hyderabad-based studio delivering
          interiors, exteriors, commercial fit-outs, architecture,
          landscaping, construction, renovation, fabrication and 3D design —
          all under one roof, from concept to handover.
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-4 mb-8">
          <span className="uppercase text-sm tracking-wider text-gray-700 border-b border-gray-300 hover:text-[#a4895b] cursor-pointer transition">
            Architecture
          </span>
          <span className="uppercase text-sm tracking-wider text-gray-700 border-b border-gray-300 hover:text-[#a4895b] cursor-pointer transition">
            Interior Design
          </span>
          <span className="uppercase text-sm tracking-wider text-gray-700 border-b border-gray-300 hover:text-[#a4895b] cursor-pointer transition">
            Renovation
          </span>
          <span className="uppercase text-sm tracking-wider text-gray-700 border-b border-gray-300 hover:text-[#a4895b] cursor-pointer transition">
            3D Design
          </span>
        </div>

        {/* Button */}
        <Link
          to="/about"
          className="inline-block bg-[#a4895b] text-white px-8 py-3 rounded-md font-medium hover:bg-[#8c744d] transition"
        >
          Read More
        </Link>
      </div>
    </section>
  );
}

export default AboutSection;
