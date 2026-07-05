import React from 'react';
const TestimonialsCard = ({ name, role, review }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition duration-300">

      <p className="text-gray-600 leading-7 italic">
        "{review}"
      </p>

      <div className="mt-6">
        <h3 className="text-lg font-bold">
          {name}
        </h3>

        <p className="text-gray-500">
          {role}
        </p>
      </div>

    </div>
  );
};

export default TestimonialsCard;