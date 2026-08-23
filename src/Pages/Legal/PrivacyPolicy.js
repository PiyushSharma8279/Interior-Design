import React, { useEffect } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import siteConfig from "../../config/siteConfig";

function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      <div className="max-w-3xl mx-auto px-6 py-24 mt-16 text-gray-700 leading-relaxed">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">Privacy Policy</h1>
        <p className="mb-4">
          {siteConfig.businessName} ("we", "our", "us") respects your privacy.
          This page explains what information we collect through this website
          and how we use it.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-3 text-gray-900">Information We Collect</h2>
        <p className="mb-4">
          When you contact us through our enquiry form, WhatsApp, phone, or
          email, we collect the details you choose to share — such as your
          name, phone number, email address, and project requirements —
          solely to respond to your enquiry.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-3 text-gray-900">How We Use It</h2>
        <p className="mb-4">
          We use this information only to get in touch with you about your
          project. We do not sell or share your personal information with
          third parties for marketing purposes.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-3 text-gray-900">Contact</h2>
        <p>
          Questions about this policy can be sent to{" "}
          <a href={siteConfig.mailLink} className="text-yellow-600 underline">
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
      <Footer />
    </>
  );
}

export default PrivacyPolicy;
