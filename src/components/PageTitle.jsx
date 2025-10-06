import React from "react";
import headerImg from "../assets/img/lbi-header.jpg"; // adjust path

const PageTitle = ({ title, subtitle, currentPage }) => {
  return (
    <div
      className="page-title bg-gray-900 text-white py-20 relative bg-cover bg-center"
      style={{ backgroundImage: `url(${headerImg})` }}
      data-aos="fade"
    >
      {/* green translucent overlay */}
      <div className="absolute inset-0 bg-[#0c4b21] bg-opacity-80"></div>

      {/* content */}
      <div className="container mx-auto relative z-10 text-center">
        <h1 className="text-4xl font-bold" data-aos="fade-up">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2" data-aos="fade-up" data-aos-delay="200">
            {subtitle}
          </p>
        )}
        <nav className="mt-4" data-aos="fade-up" data-aos-delay="400">
          <ol className="flex justify-center space-x-2 text-sm">
            <li>
              <a href="/" className="text-gray-200 hover:underline">
                Home
              </a>
            </li>
            <li className="text-gray-300">/</li>
            <li className="current font-semibold">{currentPage}</li>
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default PageTitle;
