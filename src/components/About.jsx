import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-20"
    >
      <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
        <div className="flex-1">
          <img
            src="https://plus.unsplash.com/premium_vector-1722935289253-c5860497caf2?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Truck Dispatch Team"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

        <div className="flex-1">
          <p className="text-blue-700 font-semibold uppercase tracking-widest mb-3">
            About Us
          </p>

          <h2 className="text-4xl font-bold text-gray-900 leading-tight mb-6">
            Your Trusted Partner in Truck Dispatch Services
          </h2>

          <p className="text-gray-600 leading-8 mb-8">
            At DispatchPro, we are committed to helping owner-operators and
            fleet owners maximize their earnings through reliable dispatch
            solutions. From finding high-paying loads to handling paperwork and
            broker communication, our experienced team takes care of everything
            so you can stay focused on driving.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-700 text-xl" />
              <p>24/7 Dedicated Dispatch Support</p>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-700 text-xl" />
              <p>High-Paying Loads Across the USA</p>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-700 text-xl" />
              <p>Fast Paperwork & Broker Communication</p>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-700 text-xl" />
              <p>Helping Drivers Maximize Profit</p>
            </div>
          </div>

          <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition duration-300">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;