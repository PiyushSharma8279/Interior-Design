import React from "react";
import { Link } from "react-router-dom";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";

function NotFound() {
  return (
    <>
      <Header />
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 mt-24">
        <h1 className="text-7xl sm:text-8xl font-extrabold text-yellow-500">404</h1>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mt-4">
          Page Not Found
        </h2>
        <p className="text-gray-500 mt-3 max-w-md">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-lg transition"
        >
          Back to Home
        </Link>
      </div>
      <Footer />
    </>
  );
}

export default NotFound;
