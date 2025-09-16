import React, { useState } from "react";
import Cricketer from "./card";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function Card({ Data }) {
  const [index, setIndex] = useState(0);

  function backHandler() {
    setIndex(index === 0 ? Data.length - 1 : index - 1);
  }

  function nextHandler() {
    setIndex(index === Data.length - 1 ? 0 : index + 1);
  }

  function randomHandler() {
    let randomIndex = Math.floor(Math.random() * Data.length);
    while (randomIndex === index) {
      randomIndex = Math.floor(Math.random() * Data.length);
    }
    setIndex(randomIndex);
  }

  return (
    <div className="flex flex-col items-center gap-6 mt-10">
      <Cricketer
        image={Data[index].image}
        names={Data[index].names}
        title={Data[index].title}
        description={Data[index].description}
      />
      <div className="flex gap-6">
        <button
          onClick={backHandler}
          className="bg-purple-500 text-white p-3 rounded-full hover:bg-purple-600"
        >
          <FaArrowLeft />
        </button>
        <button
          onClick={nextHandler}
          className="bg-purple-500 text-white p-3 rounded-full hover:bg-purple-600"
        >
          <FaArrowRight />
        </button>
      </div>
      <button
        onClick={randomHandler}
        className="mt-4 px-6 py-2 bg-purple-700 text-white rounded-full hover:bg-purple-800"
      >
        Surprise Me
      </button>
    </div>
  );
}

export default Card;