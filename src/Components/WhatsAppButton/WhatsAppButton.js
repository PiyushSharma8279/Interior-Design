import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import siteConfig from "../../config/siteConfig";

function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[60] flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-transform duration-300"
    >
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-60 animate-ping"></span>
      <FaWhatsapp className="relative text-white text-3xl sm:text-4xl" />
    </a>
  );
}

export default WhatsAppButton;
