import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaClock,
} from "react-icons/fa";
import siteConfig from "../../config/siteConfig";

function Header() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const goTo = (path) => {
    navigate(path);
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  return (
    <>

      <div className="fixed top-0 left-0 w-full bg-gray-800 text-gray-200 text-xs sm:text-sm z-40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-2 sm:gap-6 px-4 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
            <a href={siteConfig.mailLink} className="flex items-center gap-2 hover:text-yellow-400">
              <FaEnvelope className="text-yellow-400" /> {siteConfig.email}
            </a>
            <a href={siteConfig.telLink} className="flex items-center gap-2 hover:text-yellow-400">
              <FaPhoneAlt className="text-yellow-400" /> {siteConfig.phoneDisplay}
            </a>
            <span className="hidden sm:flex items-center gap-2">
              <FaClock className="text-yellow-400" /> {siteConfig.hours}
            </span>
          </div>
        </div>
      </div>


      <div className="fixed top-[40px] left-0 right-0 bg-black flex items-center justify-between px-6 sm:px-12 py-4 z-50 shadow-md">

        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => goTo("/")}
        >
          <span className="font-extrabold text-xl sm:text-2xl tracking-wide text-white leading-tight">
            {siteConfig.shortName}
            <span className="text-yellow-500">.</span>
          </span>
        </div>


        <ul className="hidden lg:flex gap-8 text-gray-200 font-medium relative">
          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => goTo("/")}
          >
            HOME
          </li>


          <li
            className="relative cursor-pointer hover:text-yellow-400 transition group"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            SERVICES
            {dropdownOpen && (
              <ul className="absolute  left-0 bg-black text-white shadow-lg rounded-md py-3 w-56 flex flex-col gap-2 transition-all duration-200">
                <li
                  onClick={() => goTo("/interior-design")}
                  className="px-5 py-2 hover:bg-yellow-500 hover:text-black cursor-pointer transition"
                >
                  Interior Design
                </li>
                <li
                  onClick={() => goTo("/architect-design")}
                  className="px-5 py-2 hover:bg-yellow-500 hover:text-black cursor-pointer transition"
                >
                  Architecture
                </li>
                <li
                  onClick={() => goTo("/residental-design")}
                  className="px-5 py-2 hover:bg-yellow-500 hover:text-black cursor-pointer transition"
                >
                  Residential Design
                </li>
                <li
                  onClick={() => goTo("/commercial-design")}
                  className="px-5 py-2 hover:bg-yellow-500 hover:text-black cursor-pointer transition"
                >
                  Commercial Design
                </li>
                <li
                  onClick={() => goTo("/hospital-design")}
                  className="px-5 py-2 hover:bg-yellow-500 hover:text-black cursor-pointer transition"
                >
                  Hospital Design
                </li>
                <li
                  onClick={() => goTo("/engineering-works")}
                  className="px-5 py-2 hover:bg-yellow-500 hover:text-black cursor-pointer transition"
                >
                  Engineering Works
                </li>
              </ul>
            )}
          </li>

          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => goTo("/portfolio")}
          >
            PORTFOLIO
          </li>
          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => goTo("/blog")}
          >
            BLOG
          </li>
          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => goTo("/about")}
          >
            ABOUT
          </li>
          <li
            className="cursor-pointer hover:text-yellow-400 transition"
            onClick={() => goTo("/contact")}
          >
            CONTACT US
          </li>
        </ul>


        <div className="hidden lg:flex items-center gap-6">
          <div
            className="flex items-center gap-2 bg-yellow-500 text-black font-semibold px-4 py-2 rounded-md cursor-pointer hover:bg-yellow-400 transition"
            onClick={() => goTo("/contact")}
          >
            <p>Get a Free Quote</p>
          </div>
        </div>


        <button
          className="lg:hidden text-white text-2xl ml-4"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>


      {menuOpen && (
        <div className="lg:hidden bg-black text-white font-semibold flex flex-col gap-4 px-6 py-6 fixed top-[92px] sm:top-[100px] z-50 left-0 right-0 shadow-lg max-h-[80vh] overflow-y-auto">
          <p onClick={() => goTo("/")} className="cursor-pointer ">
            HOME
          </p>


          <details className="group">
            <summary className="cursor-pointer list-none">SERVICES</summary>
            <div className="flex flex-col gap-2 mt-2 ml-4">
              <p
                onClick={() => goTo("/interior-design")}
                className="cursor-pointer hover:text-yellow-400"
              >
                Interior Design
              </p>
              <p
                onClick={() => goTo("/architect-design")}
                className="cursor-pointer hover:text-yellow-400"
              >
                Architecture
              </p>
              <p
                onClick={() => goTo("/residental-design")}
                className="cursor-pointer hover:text-yellow-400"
              >
                Residential Design
              </p>
              <p
                onClick={() => goTo("/commercial-design")}
                className="cursor-pointer hover:text-yellow-400"
              >
                Commercial Design
              </p>
              <p
                onClick={() => goTo("/hospital-design")}
                className="cursor-pointer hover:text-yellow-400"
              >
                Hospital Design
              </p>
              <p
                onClick={() => goTo("/engineering-works")}
                className="cursor-pointer hover:text-yellow-400"
              >
                Engineering Works
              </p>
            </div>
          </details>

          <p onClick={() => goTo("/portfolio")} className="cursor-pointer ">
            PORTFOLIO
          </p>
          <p onClick={() => goTo("/blog")} className="cursor-pointer ">
            BLOG
          </p>
          <p onClick={() => goTo("/about")} className="cursor-pointer ">
            ABOUT
          </p>
          <p onClick={() => goTo("/contact")} className="cursor-pointer">
            CONTACT US
          </p>

          <a
            href={siteConfig.telLink}
            className="flex items-center gap-2 bg-black text-yellow-400 px-4 py-2 rounded-lg mt-2 border border-yellow-500"
          >
            <FaPhoneAlt />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
        </div>
      )}
    </>
  );
}

export default Header;
