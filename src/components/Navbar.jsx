import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaTruck } from "react-icons/fa";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Drivers", path: "/drivers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-blue-700"
        >
          <FaTruck className="text-3xl" />
          DispatchPro
        </Link>
        <ul className="hidden lg:flex items-center gap-8 font-semibold">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className="hover:text-blue-700 transition duration-300"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <button className="hidden lg:block bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition">
          Get Started
        </button>

        <button
          className="lg:hidden text-3xl text-blue-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <IoClose /> : <HiMenuAlt3 />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white shadow-md">
          <ul className="flex flex-col items-center gap-6 py-6 font-semibold">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="hover:text-blue-700 transition duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="px-6 pb-6">
            <Link
              to="/services"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
