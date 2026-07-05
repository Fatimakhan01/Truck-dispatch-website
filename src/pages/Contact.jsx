import React from 'react'

import {
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaClock,
} from "react-icons/fa6";

const Contact = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <div className="text-center mb-16">
        <p className="text-blue-700 font-semibold uppercase tracking-widest">
          Contact Us
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mt-4">
          Let's Get In Touch
        </h1>

        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
          Whether you're an owner-operator or managing a fleet, we're ready to
          help you find better loads and grow your business.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="bg-white shadow-lg rounded-xl p-8">

          <h2 className="text-2xl font-bold mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-700"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-700"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-700"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-700 resize-none"
            ></textarea>

            <button
              className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition"
            >
              Send Message
            </button>

          </form>
        </div>

        <div className="bg-blue-700 text-white rounded-xl p-8">

          <h2 className="text-2xl font-bold mb-8">
            Contact Information
          </h2>

          <div className="space-y-8">

            <div className="flex items-start gap-4">
              <FaPhone className="text-2xl mt-1" />

              <div>
                <h3 className="font-semibold">Phone</h3>
                <p>+1 (234) 567-8901</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaEnvelope className="text-2xl mt-1" />

              <div>
                <h3 className="font-semibold">Email</h3>
                <p>info@dispatchpro.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaLocationDot className="text-2xl mt-1" />

              <div>
                <h3 className="font-semibold">Office</h3>
                <p>Dallas, Texas, USA</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaClock className="text-2xl mt-1" />

              <div>
                <h3 className="font-semibold">Working Hours</h3>
                <p>Monday - Friday</p>
                <p>10:00 AM - 7:00 PM</p>
              </div>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
};

export default Contact;
