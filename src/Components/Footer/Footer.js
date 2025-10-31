import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaCheckCircle } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#1c1c1c] text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-5">
        
        {/* 1️⃣ LET'S CONNECT */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">LET’S CONNECT</h3>
          <span className="block w-12 h-[2px] bg-[#a4895b] mb-6"></span>
          <p className="text-sm mb-5 leading-relaxed">
            Luctus nec ullamcorper mattis:
          </p>

          <div className="space-y-4 text-sm">
            <p className="flex items-start gap-2">
              <FaMapMarkerAlt className="text-[#a4895b] mt-1" /> 
              2659 Autostrad St, London, UK
            </p>
            <p className="flex items-start gap-2">
              <FaPhoneAlt className="text-[#a4895b] mt-1" /> 
              +12 3 1462 2249, 2248
            </p>
            <p className="flex items-start gap-2">
              <FaEnvelope className="text-[#a4895b] mt-1" /> 
              Support@company.com
            </p>
            <p className="flex items-start gap-2">
              <FaClock className="text-[#a4895b] mt-1" /> 
              Mon – Fri / 9:00 AM – 6:00 PM
            </p>
          </div>
        </div>

        {/* 2️⃣ RECENT POSTS */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">RECENT POSTS</h3>
          <span className="block w-12 h-[2px] bg-[#a4895b] mb-6"></span>

          <div className="space-y-6">
            <div className="flex gap-4">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&h=100&fit=crop"
                alt="Post 1"
                className="w-20 h-16 object-cover rounded"
              />
              <div>
                <p className="text-sm hover:text-[#a4895b] cursor-pointer font-medium">
                  In Good Taste: Mark Finlay Architects and Interiors
                </p>
                <span className="text-xs text-gray-400">February 26, 2020</span>
              </div>
            </div>

            <div className="flex gap-4">
              <img
                src="https://images.unsplash.com/photo-1586105251261-72a756497a12?w=100&h=100&fit=crop"
                alt="Post 2"
                className="w-20 h-16 object-cover rounded"
              />
              <div>
                <p className="text-sm hover:text-[#a4895b] cursor-pointer font-medium">
                  Five Things You Should Know About Modern Furniture.
                </p>
                <span className="text-xs text-gray-400">August 28, 2019</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3️⃣ OUR SERVICES */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">OUR SERVICES</h3>
          <span className="block w-12 h-[2px] bg-[#a4895b] mb-6"></span>

          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-[#a4895b]" /> Interior Design
            </li>
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-[#a4895b]" /> Architecture Modeling
            </li>
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-[#a4895b]" /> Rendering Buildings
            </li>
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-[#a4895b]" /> Landscape Works
            </li>
          </ul>
        </div>

        {/* 4️⃣ OUR GALLERY */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">OUR GALLERY</h3>
          <span className="block w-12 h-[2px] bg-[#a4895b] mb-6"></span>

          <div className="grid grid-cols-3 gap-2">
            {[
              "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&h=100&fit=crop",
              "https://images.unsplash.com/photo-1600585154206-4e5fe7a4f1ab?w=100&h=100&fit=crop",
              "https://images.unsplash.com/photo-1600607687126-0e3b1b2e5de3?w=100&h=100&fit=crop",
              "https://images.unsplash.com/photo-1595526114035-0f2e4b33a7b0?w=100&h=100&fit=crop",
              "https://images.unsplash.com/photo-1600607687126-0e3b1b2e5de3?w=100&h=100&fit=crop",
              "https://images.unsplash.com/photo-1600585154235-1a3588963a05?w=100&h=100&fit=crop",
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Gallery ${i + 1}`}
                className="w-20 h-20 object-cover rounded hover:opacity-75 transition"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        <div className="flex flex-col sm:flex-row justify-between items-center max-w-7xl mx-auto px-5">
          <p className="mb-3 sm:mb-0">
            © {new Date().getFullYear()} BIM. All Rights Reserved.
          </p>
          <p>
            <a href="#" className="hover:text-[#a4895b]">Terms of Use</a> |{" "}
            <a href="#" className="hover:text-[#a4895b]">Privacy Policy</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
