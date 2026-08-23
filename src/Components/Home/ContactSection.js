import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaUser,
  FaMobileAlt,
  FaCommentDots,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import siteConfig from "../../config/siteConfig";

function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0A%0AMessage:%0A${form.message}`;
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      form.subject || "New Enquiry from Website"
    )}&body=${body}`;
    setSent(true);
  };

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
              {siteConfig.address.line1}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <FaPhoneAlt className="text-[#a4895b]" /> Let's Talk
            </h3>
            <p className="text-gray-300">
              <a href={siteConfig.telLink} className="hover:text-[#a4895b]">
                Phone / WhatsApp: {siteConfig.phoneDisplay}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <FaEnvelope className="text-[#a4895b]" /> E-mail Us
            </h3>
            <p className="text-gray-300">
              <a href={siteConfig.mailLink} className="hover:text-[#a4895b]">
                {siteConfig.email}
              </a>
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-5 text-gray-400">
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-[#a4895b] transition text-xl"
            >
              <FaInstagram />
            </a>
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-[#a4895b] transition text-xl"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="p-10">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <FaWhatsapp className="text-5xl text-green-500 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Almost done!</h3>
              <p className="text-gray-600">
                Your email app should have opened with your message. Prefer
                WhatsApp?{" "}
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 font-semibold underline"
                >
                  Chat with us instantly
                </a>
                .
              </p>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Top Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative">
                  <FaUser className="absolute left-3 top-3 text-[#a4895b]" />
                  <input
                    required
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name..."
                    className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-[#a4895b] outline-none"
                  />
                </div>
                <div className="relative">
                  <FaMobileAlt className="absolute left-3 top-3 text-[#a4895b]" />
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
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
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address..."
                    className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-[#a4895b] outline-none"
                  />
                </div>
                <div className="relative">
                  <FaCommentDots className="absolute left-3 top-3 text-[#a4895b]" />
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Subject..."
                    className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-[#a4895b] outline-none"
                  />
                </div>
              </div>

              {/* Message Box */}
              <div className="relative">
                <FaCommentDots className="absolute left-3 top-3 text-[#a4895b]" />
                <textarea
                  required
                  rows="5"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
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
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
