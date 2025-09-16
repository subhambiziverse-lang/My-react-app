import React from "react";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const Cricketer = ({ image, names, title, description }) => {
  return (
    <div className="bg-white shadow-xl rounded-xl p-8 max-w-xl text-center relative">
      <div className="flex justify-center mb-4">
        <img
          src={image}
          alt={names}
          className="w-24 h-24 rounded-full object-cover border-4 border-purple-500"
        />
      </div>
      <h2 className="text-xl font-bold">{names}</h2>
      <h4 className="text-sm text-gray-500 mb-4">{title}</h4>
      <div>
              <FaQuoteLeft className="absolute text-purple-400 text-lg" />
      </div>
      <div className="text-gray-700 text-md italic relative px-4">
        <p className="mt-4 mb-4">{description}</p>
        <FaQuoteRight className="absolute right-2 bottom-0 text-purple-400 text-lg" />
      </div>
    </div>
  );
};

export default Cricketer;