import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaUser, FaMobileAlt, FaCommentDots } from "react-icons/fa";

function ContactSection() {
  return (
    <section className="bg-[#f5f5f5] py-20">
      {/* Title */}
      <div className="text-center mb-14">
        <p className="text-[#a4895b] uppercase tracking-widest text-sm">
          Contact Us
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
          KEEP IN TOUCH
        </h2>
      </div>

      <div className="max-w-6xl mx-auto bg-white shadow-md grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-lg">
        {/* Left Info Section */}
        <div className="bg-[#2c2c2c] text-white p-10 flex flex-col justify-center space-y-8">
          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#a4895b]" /> Our Location
            </h3>
            <p className="text-gray-300 leading-relaxed">
              2659 Autostrad Street, Mehigne Uptown, Toronto, Canada
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <FaPhoneAlt className="text-[#a4895b]" /> Let's Talk
            </h3>
            <p className="text-gray-300">Phone: +12 3 1462 2249, 2248</p>
            <p className="text-gray-300">Fax: +12 9 1462 2238, 2248</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <FaEnvelope className="text-[#a4895b]" /> E-mail Us
            </h3>
            <p className="text-gray-300">Support: info@company.com</p>
            <p className="text-gray-300">Sales: info@example.com</p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-5 text-gray-400">
            <a href="#" className="hover:text-[#a4895b] transition"> <i className="fab fa-twitter"></i> </a>
            <a href="#" className="hover:text-[#a4895b] transition"> <i className="fab fa-facebook-f"></i> </a>
            <a href="#" className="hover:text-[#a4895b] transition"> <i className="fab fa-linkedin-in"></i> </a>
            <a href="#" className="hover:text-[#a4895b] transition"> <i className="fab fa-instagram"></i> </a>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="p-10">
          <form className="space-y-6">
            {/* Top Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="relative">
                <FaUser className="absolute left-3 top-3 text-[#a4895b]" />
                <input
                  type="text"
                  placeholder="Your Name..."
                  className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-[#a4895b] outline-none"
                />
              </div>
              <div className="relative">
                <FaMobileAlt className="absolute left-3 top-3 text-[#a4895b]" />
                <input
                  type="text"
                  placeholder="Cell Phone..."
                  className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-[#a4895b] outline-none"
                />
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3 text-[#a4895b]" />
                <input
                  type="email"
                  placeholder="Email Address..."
                  className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-[#a4895b] outline-none"
                />
              </div>
              <div className="relative">
                <FaCommentDots className="absolute left-3 top-3 text-[#a4895b]" />
                <input
                  type="text"
                  placeholder="Subject..."
                  className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-[#a4895b] outline-none"
                />
              </div>
            </div>

            {/* Message Box */}
            <div className="relative">
              <FaCommentDots className="absolute left-3 top-3 text-[#a4895b]" />
              <textarea
                rows="5"
                placeholder="Your Message..."
                className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-[#a4895b] outline-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-[#a4895b] text-white px-6 py-3 rounded-md hover:bg-[#8b764d] transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
