import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <p className="text-blue-700 font-semibold mb-4">
            Trusted Truck Dispatch Services
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Keeping Your Trucks Loaded and Your Business Moving
          </h1>

          <p className="text-gray-600 mb-8">
            We help owner-operators and fleet owners find the best freight,
            negotiate top rates, and handle paperwork so you can focus on
            driving.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/services"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Get Started
            </Link>

            <a
              href="#about"
              className="border border-blue-700 text-blue-700 px-6 py-3 rounded-lg hover:bg-blue-700 hover:text-white transition"
            >
              About Us
            </a>
          </div>
        </div>

        <div className="flex-1">
          <img
            src="https://plus.unsplash.com/premium_vector-1723108109571-e12ee1a57d10?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Truck Dispatch"
            className="w-full rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
