import React from 'react'

import { Link } from "react-router-dom";
import {
  FaTruck,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaLocationDot,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 text-2xl font-bold text-white mb-5">
              <FaTruck className="text-blue-500" />
              DispatchPro
            </div>

            <p className="leading-7">
              We provide professional truck dispatch services to help
              owner-operators and fleet owners maximize profits through reliable
              dispatching and dedicated support.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h2>

            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-blue-500 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/services" className="hover:text-blue-500 transition">
                  Services
                </Link>
              </li>

              <li>
                <Link to="/drivers" className="hover:text-blue-500 transition">
                  Drivers
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-blue-500 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-5">
              Contact
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-blue-500" />
                <span>info@dispatchpro.com</span>
              </div>

              <div className="flex items-start gap-3">
                <FaLocationDot className="text-blue-500 mt-1" />
                <span>Dallas, Texas, USA</span>
              </div>

            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-5">
              Follow Us
            </h2>

            <p className="mb-6">
              Stay connected with us through our social media platforms.
            </p>

            <div className="flex gap-4">

              <a
                href="#"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition"
              >
                <FaFacebookF className="text-white" />
              </a>

              <a
                href="#"
                className="bg-pink-600 p-3 rounded-full hover:bg-pink-700 transition"
              >
                <FaInstagram className="text-white" />
              </a>

              <a
                href="#"
                className="bg-blue-800 p-3 rounded-full hover:bg-blue-900 transition"
              >
                <FaLinkedinIn className="text-white" />
              </a>

            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm">
          © {new Date().getFullYear()} DispatchPro. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
