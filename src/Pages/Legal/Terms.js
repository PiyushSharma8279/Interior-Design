import React, { useEffect } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import siteConfig from "../../config/siteConfig";

function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      <div className="max-w-3xl mx-auto px-6 py-24 mt-16 text-gray-700 leading-relaxed">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">Terms of Use</h1>
        <p className="mb-4">
          By using this website, you agree to the following terms. If you do
          not agree, please discontinue use of the site.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-3 text-gray-900">Website Content</h2>
        <p className="mb-4">
          Project images, pricing indications, and descriptions on this site
          are for general reference only. Final scope, materials, and pricing
          for any project are confirmed in a written quotation from{" "}
          {siteConfig.businessName}.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-3 text-gray-900">Enquiries</h2>
        <p className="mb-4">
          Submitting an enquiry through this website, WhatsApp, or phone does
          not create a binding agreement. A project begins only after mutual
          confirmation of scope and payment terms.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-3 text-gray-900">Contact</h2>
        <p>
          For any questions about these terms, reach us at{" "}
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

export default Terms;
