import React from "react";

export default function CarCard({ car }) {
  return (
    <div
      key={car.id}
      className="carCard min-h-125 flex flex-col shadow-lg justify-between rounded-lg bg-linear-to-tr from-white to-gray-50 p-5"
    >
      <div className="card body">
        <img
          className="w-full h-75"
          src={car.img}
          alt={`${car.brand} ${car.model}`}
        />
        <h3 className="text-2xl md:text-3xl font-bold mt-2">{`${car.brand} ${car.model}`}</h3>
        <p className="text-lg md:text-xl text-gray-500 mt-2">Rok: {car.year}</p>
        <p className="text-lg text-gray-700">{car.description}</p>
      </div>
      <div className="downSection flex justify-between items-center">
        <p className="text-2xl font-bold text-blue-500">Cena: {car.price}</p>
        <button className="cursor-pointer p-2 rounded-xl bg-red-500 font-bold">
          🗑️
        </button>
      </div>
    </div>
  );
}
