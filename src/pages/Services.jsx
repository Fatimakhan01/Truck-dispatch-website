import React from "react";
import ServiceCard from "../components/ServiceCard";
import {
  FaTruckMoving,
  FaFileInvoiceDollar,
  FaHeadset,
  FaMapMarkedAlt,
} from "react-icons/fa";
const services = [
  {
    icon: <FaTruckMoving className="text-5xl text-blue-700" />,
    title: "Load Dispatching",
    description:
      "We find high-paying freight and negotiate the best rates to maximize your earnings.",
  },
  {
    icon: <FaFileInvoiceDollar className="text-5xl text-blue-700" />,
    title: "Paperwork Management",
    description:
      "We handle broker packets, invoices, and documentation so you can focus on driving.",
  },
  {
    icon: <FaHeadset className="text-5xl text-blue-700" />,
    title: "24/7 Driver Support",
    description:
      "Our dispatch team is available around the clock whenever you need assistance.",
  },
  {
    icon: <FaMapMarkedAlt className="text-5xl text-blue-700" />,
    title: "Route Planning",
    description:
      "Efficient route planning helps reduce fuel costs and improve delivery times.",
  },
];

const Services = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <p className="text-blue-700 font-semibold uppercase tracking-widest">
          Our Services
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mt-4">
          Truck Dispatch Solutions
        </h1>

        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
          We provide reliable dispatch solutions designed to help owner-operators
          and fleet owners increase profits while reducing stress.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

        {services.map((service, index) => (

          <ServiceCard
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />

        ))}

      </div>
    </section>
  );
};
export default Services;