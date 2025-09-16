"use client"
import React, { useState } from "react";

const APP_LOGO_URL =
  "http://dev.jobsnprofiles.com/static/media/jnp-main-logo.6f6ffd559de1f5978c2e.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={APP_LOGO_URL} alt="Logo" className="h-10 w-auto" />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <a href="/" className="hover:text-orange-500 transition">
            Home
          </a>
          <a href="/companies" className="hover:text-orange-500 transition">
            H1-B Companies
          </a>
          <a href="/jobfair" className="hover:text-orange-500 transition">
            Upcoming Job Fair
          </a>
          <a href="/layoff-data" className="hover:text-orange-500 transition">
            Layoff Data
          </a>
          <a href="/jobseekers" className="hover:text-orange-500 transition">
            Job Seekers
          </a>
          <a href="/employers" className="hover:text-orange-500 transition">
            Employers
          </a>
          <a href="/bench-sales" className="hover:text-orange-500 transition">
            Bench Sales
          </a>
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="/book-demo"
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-semibold shadow transition"
          >
            Book Your Demo
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col space-y-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <nav className="flex flex-col space-y-4 p-6 text-gray-700 font-medium">
            <a href="/" className="hover:text-orange-500">
              Home
            </a>
            <a href="/companies" className="hover:text-orange-500">
              H1-B Companies
            </a>
            <a href="/jobfair" className="hover:text-orange-500">
              Upcoming Job Fair
            </a>
            <a href="/layoff-data" className="hover:text-orange-500">
              Layoff Data
            </a>
            <a href="/jobseekers" className="hover:text-orange-500">
              Job Seekers
            </a>
            <a href="/employers" className="hover:text-orange-500">
              Employers
            </a>
            <a href="/bench-sales" className="hover:text-orange-500">
              Bench Sales
            </a>
            <a
              href="/book-demo"
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-semibold text-center"
            >
              Book Your Demo
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
