import react from 'react';

const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-xl transition duration-300">
      <div className="flex justify-center mb-6 text-blue-700 text-5xl">
        {icon}
      </div>

      <h3 className="text-2xl font-bold mb-4">
        {title}
      </h3>

      <p className="text-gray-600 leading-7">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;