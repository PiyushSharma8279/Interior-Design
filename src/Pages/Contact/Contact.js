import React, { useEffect, useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaUser,
  FaMobileAlt,
  FaCommentDots,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import siteConfig from "../../config/siteConfig";

function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend yet — open the visitor's email app pre-filled with their details.
    const body = `Name: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0A%0AMessage:%0A${form.message}`;
    window.location.href = `mailto:${siteConfig.email}?subject=New Enquiry from Website&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <Header />
      <div className="bg-white text-gray-800 mt-24">
        {/* Hero */}
        <section className="bg-gray-900 text-white py-16 px-6 text-center">
          <p className="text-yellow-500 uppercase tracking-widest text-sm mb-2">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold">Let's Talk About Your Space</h1>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Share your requirement below or reach us directly on WhatsApp —
            we usually respond within a few hours.
          </p>
        </section>

        {/* Quick contact cards */}
        <section className="max-w-6xl mx-auto px-6 -mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition"
          >
            <FaWhatsapp className="text-3xl text-green-500 mx-auto mb-3" />
            <h4 className="font-semibold mb-1">WhatsApp</h4>
            <p className="text-sm text-gray-500">{siteConfig.phoneDisplay}</p>
          </a>
          <a
            href={siteConfig.telLink}
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition"
          >
            <FaPhoneAlt className="text-3xl text-yellow-500 mx-auto mb-3" />
            <h4 className="font-semibold mb-1">Call Us</h4>
            <p className="text-sm text-gray-500">{siteConfig.phoneDisplay}</p>
          </a>
          <a
            href={siteConfig.mailLink}
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition"
          >
            <FaEnvelope className="text-3xl text-yellow-500 mx-auto mb-3" />
            <h4 className="font-semibold mb-1">Email</h4>
            <p className="text-sm text-gray-500 break-all">{siteConfig.email}</p>
          </a>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition"
          >
            <FaInstagram className="text-3xl text-pink-500 mx-auto mb-3" />
            <h4 className="font-semibold mb-1">Instagram</h4>
            <p className="text-sm text-gray-500">homespace_interiors_designs</p>
          </a>
        </section>

        {/* Form + Info */}
        <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-[#2c2c2c] text-white rounded-xl p-10 flex flex-col justify-center space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <FaMapMarkerAlt className="text-yellow-500" /> Our Location
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {siteConfig.address.line1}, {siteConfig.address.country}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <FaClock className="text-yellow-500" /> Working Hours
              </h3>
              <p className="text-gray-300">{siteConfig.hours}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <FaPhoneAlt className="text-yellow-500" /> Let's Talk
              </h3>
              <p className="text-gray-300">Phone / WhatsApp: {siteConfig.phoneDisplay}</p>
              <p className="text-gray-300">Email: {siteConfig.email}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-10 shadow-sm">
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="relative">
                    <FaUser className="absolute left-3 top-3 text-yellow-600" />
                    <input
                      required
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name..."
                      className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-yellow-500 outline-none"
                    />
                  </div>
                  <div className="relative">
                    <FaMobileAlt className="absolute left-3 top-3 text-yellow-600" />
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number..."
                      className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-yellow-500 outline-none"
                    />
                  </div>
                </div>

                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-3 text-yellow-600" />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address..."
                    className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-yellow-500 outline-none"
                  />
                </div>

                <div className="relative">
                  <FaCommentDots className="absolute left-3 top-3 text-yellow-600" />
                  <textarea
                    required
                    rows="5"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project (BHK/office size, city, budget)..."
                    className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-2 focus:ring-yellow-500 outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-yellow-500 text-black font-semibold px-6 py-3 rounded-md hover:bg-yellow-600 transition w-full sm:w-auto"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Map */}
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <div className="rounded-xl overflow-hidden shadow-md h-80">
            <iframe
              title="Location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                siteConfig.address.city + ", " + siteConfig.address.country
              )}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

export default Contact;
