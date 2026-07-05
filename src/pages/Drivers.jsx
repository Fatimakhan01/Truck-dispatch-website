import React from 'react'

import { FaCheckCircle } from "react-icons/fa";

const Drivers = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900"
            alt="Truck Driver"
            className="w-full rounded-xl shadow-lg"
          />
        </div>

        <div className="flex-1">
          <p className="text-blue-700 font-semibold uppercase tracking-widest">
            For Drivers
          </p>

          <h1 className="text-4xl font-bold mt-4 mb-6">
            Drive More. Earn More.
          </h1>

          <p className="text-gray-600 mb-8">
            Our experienced dispatchers help owner-operators secure the best
            freight, negotiate competitive rates, and reduce downtime so you can
            stay focused on the road.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-700" />
              <span>High-paying loads</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-700" />
              <span>24/7 dispatch support</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-700" />
              <span>Fast paperwork processing</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-700" />
              <span>Nationwide freight network</span>
            </div>
          </div>

          <button className="mt-8 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
            Join Our Network
          </button>
        </div>
      </div>
    </section>
  );
};

export default Drivers;
