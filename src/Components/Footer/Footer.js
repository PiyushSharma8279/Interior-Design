import React from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaCheckCircle,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import siteConfig from "../../config/siteConfig";
import blogPosts from "../../data/blogPosts";

function Footer() {
  const recentPosts = blogPosts.slice(0, 2);

  return (
    <footer className="bg-[#1c1c1c] text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-5">

        {/* 1️⃣ LET'S CONNECT */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">LET’S CONNECT</h3>
          <span className="block w-12 h-[2px] bg-[#a4895b] mb-6"></span>
          <p className="text-sm mb-5 leading-relaxed">
            {siteConfig.tagline}
          </p>

          <div className="space-y-4 text-sm">
            <p className="flex items-start gap-2">
              <FaMapMarkerAlt className="text-[#a4895b] mt-1" />
              {siteConfig.address.line1}
            </p>
            <p className="flex items-start gap-2">
              <FaPhoneAlt className="text-[#a4895b] mt-1" />
              <a href={siteConfig.telLink} className="hover:text-[#a4895b]">
                {siteConfig.phoneDisplay}
              </a>
            </p>
            <p className="flex items-start gap-2">
              <FaEnvelope className="text-[#a4895b] mt-1" />
              <a href={siteConfig.mailLink} className="hover:text-[#a4895b]">
                {siteConfig.email}
              </a>
            </p>
            <p className="flex items-start gap-2">
              <FaClock className="text-[#a4895b] mt-1" />
              {siteConfig.hours}
            </p>
          </div>
        </div>

        {/* 2️⃣ RECENT POSTS */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">RECENT POSTS</h3>
          <span className="block w-12 h-[2px] bg-[#a4895b] mb-6"></span>

          <div className="space-y-6">
            {recentPosts.map((post) => (
              <Link to={`/blog/${post.slug}`} key={post.slug} className="flex gap-4">
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-20 h-16 object-cover rounded flex-shrink-0"
                />
                <div>
                  <p className="text-sm hover:text-[#a4895b] cursor-pointer font-medium">
                    {post.title}
                  </p>
                  <span className="text-xs text-gray-400">{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 3️⃣ OUR SERVICES */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">OUR SERVICES</h3>
          <span className="block w-12 h-[2px] bg-[#a4895b] mb-6"></span>

          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/interior-design" className="flex items-center gap-2 hover:text-[#a4895b]">
                <FaCheckCircle className="text-[#a4895b]" /> Interior Design
              </Link>
            </li>
            <li>
              <Link to="/architect-design" className="flex items-center gap-2 hover:text-[#a4895b]">
                <FaCheckCircle className="text-[#a4895b]" /> Architecture
              </Link>
            </li>
            <li>
              <Link to="/commercial-design" className="flex items-center gap-2 hover:text-[#a4895b]">
                <FaCheckCircle className="text-[#a4895b]" /> Commercial Design
              </Link>
            </li>
            <li>
              <Link to="/residental-design" className="flex items-center gap-2 hover:text-[#a4895b]">
                <FaCheckCircle className="text-[#a4895b]" /> Residential Design
              </Link>
            </li>
            <li>
              <Link to="/hospital-design" className="flex items-center gap-2 hover:text-[#a4895b]">
                <FaCheckCircle className="text-[#a4895b]" /> Hospital Design
              </Link>
            </li>
            <li>
              <Link to="/engineering-works" className="flex items-center gap-2 hover:text-[#a4895b]">
                <FaCheckCircle className="text-[#a4895b]" /> Engineering Works
              </Link>
            </li>
          </ul>
        </div>

        {/* 4️⃣ FOLLOW US */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">OUR GALLERY</h3>
          <span className="block w-12 h-[2px] bg-[#a4895b] mb-6"></span>

          <Link to="/portfolio" className="grid grid-cols-3 gap-2 mb-6">
            {[
              "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&h=100&fit=crop",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsA3sBS3IHPY3kpFjDbXUwdBalgVKclR3PTJUh9EV9lg&s=10",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQjOBHRhtbVoxWCrcPiBMg5KDlqOE6-hcXU5mbGI18pA&s=10",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIrYczyyFMfvYjRSc9wVHJ3p7nV5pGcfpSLYoGAYRFOg&s=10",
              "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=100&h=100&fit=crop",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIrYczyyFMfvYjRSc9wVHJ3p7nV5pGcfpSLYoGAYRFOg&s=10",
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Gallery ${i + 1}`}
                className="w-20 h-20 object-cover rounded hover:opacity-75 transition"
              />
            ))}
          </Link>

          <div className="flex gap-4 text-gray-400">
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-600 hover:border-[#a4895b] hover:text-[#a4895b] transition"
            >
              <FaInstagram />
            </a>
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-600 hover:border-[#a4895b] hover:text-[#a4895b] transition"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        <div className="flex flex-col sm:flex-row justify-between items-center max-w-7xl mx-auto px-5 gap-3">
          <p>
            © {new Date().getFullYear()} {siteConfig.businessName}. All Rights Reserved.
          </p>
          <p>
            <Link to="/terms" className="hover:text-[#a4895b]">Terms of Use</Link> |{" "}
            <Link to="/privacy-policy" className="hover:text-[#a4895b]">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
