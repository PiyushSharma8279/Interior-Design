import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaStopwatch,
  FaSearch,
} from "react-icons/fa";

function Header() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false); // 👈 for Services hover

  return (
    <>
      {/* --- Top Contact Bar --- */}
      <div className="fixed top-0 left-0 w-full bg-gray-800 text-gray-200 text-xs sm:text-sm z-40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-2 sm:gap-6 px-4 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
            <span className="flex items-center gap-2">
              <FaEnvelope className="text-yellow-400" /> support@bim.com
            </span>
            <span className="flex items-center gap-2">
              <FaPhoneAlt className="text-yellow-400" /> +91 987654321
            </span>
            <span className="flex items-center gap-2">
              <FaStopwatch className="text-yellow-400" /> Mon–Fri 9:00 AM–6:00 PM
            </span>
          </div>
        </div>
      </div>

      {/* --- Main Navigation --- */}
      <div className="fixed top-[40px] left-0 right-0 bg-black flex items-center justify-between px-6 sm:px-12 py-4 z-50 shadow-md">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <span className="font-extrabold text-2xl sm:text-3xl tracking-wide text-white">
            BIM<span className="text-yellow-500">.</span>
          </span>
        </div>

        {/* --- Navigation Links --- */}
        <ul className="hidden lg:flex gap-8 text-gray-200 font-medium relative">
          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => navigate("/")}
          >
            HOME
          </li>

          {/* 👇 SERVICES with dropdown */}
          <li
            className="relative cursor-pointer hover:text-yellow-400 transition group"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            SERVICES
            {dropdownOpen && (
              <ul className="absolute  left-0 bg-black text-white shadow-lg rounded-md py-3 w-52 flex flex-col gap-2 transition-all duration-200">
                <li
                  onClick={() => navigate("/interior-design")}
                  className="px-5 py-2 hover:bg-yellow-500 hover:text-black cursor-pointer transition"
                >
                  Interior Design
                </li>
                <li
                  onClick={() => navigate("/architect-design")}
                  className="px-5 py-2 hover:bg-yellow-500 hover:text-black cursor-pointer transition"
                >
                  Architect
                </li>
                <li
                  onClick={() => navigate("/engineering-works")}
                  className="px-5 py-2 hover:bg-yellow-500 hover:text-black cursor-pointer transition"
                >
                  Engineering Works
                </li>
              </ul>
            )}
          </li>

          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => navigate("/portfolio")}
          >
            PORTFOLIO
          </li>
          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => navigate("/blog")}
          >
            BLOG
          </li>
          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => navigate("/shop")}
          >
            ABOUT
          </li>
          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => navigate("/contact")}
          >
            CONTACT US
          </li>
        </ul>

        {/* --- Right Section --- */}
        <div className="flex items-center gap-6">
          <FaSearch className="text-white text-lg cursor-pointer hover:text-yellow-400 transition" />
          <div className="flex items-center gap-2 bg-yellow-500 text-black font-semibold px-4 py-2 rounded-md cursor-pointer hover:bg-yellow-400 transition">
            <p>Discover More</p>
          </div>
        </div>

        {/* --- Mobile Menu Button --- */}
        <button
          className="lg:hidden text-white text-2xl ml-4"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* --- Mobile Menu --- */}
      {menuOpen && (
        <div className="lg:hidden bg-black text-white font-semibold flex flex-col gap-4 px-6 py-6 fixed top-[100px] z-50 left-0 right-0 shadow-lg">
          <p onClick={() => navigate("/")} className="cursor-pointer ">
            HOME
          </p>

          {/* Mobile Dropdown for Services */}
          <details className="group">
            <summary className="cursor-pointer list-none">SERVICES</summary>
            <div className="flex flex-col gap-2 mt-2 ml-4">
              <p
                onClick={() => navigate("/interior-design")}
                className="cursor-pointer hover:text-yellow-400"
              >
                Interior Design
              </p>
              <p
                onClick={() => navigate("/architect-design")}
                className="cursor-pointer hover:text-yellow-400"
              >
                Architect
              </p>
              <p
                onClick={() => navigate("/engineering-works")}
                className="cursor-pointer hover:text-yellow-400"
              >
                Engineering Works
              </p>
            </div>
          </details>

          <p onClick={() => navigate("/portfolio")} className="cursor-pointer ">
            PORTFOLIO
          </p>
          <p onClick={() => navigate("/blog")} className="cursor-pointer ">
            BLOG
          </p>
          <p onClick={() => navigate("/shop")} className="cursor-pointer ">
            ABOUT
          </p>
          <p onClick={() => navigate("/contact")} className="cursor-pointer">
            CONTACT US
          </p>

          <div className="flex items-center gap-2 bg-black text-yellow-400 px-4 py-2 rounded-lg mt-4">
            <FaPhoneAlt />
            <span>+91 987654321</span>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
