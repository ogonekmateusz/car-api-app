import React from "react";

export default function CarCard({ car, onDeleteCar }) {
  return (
    <div
      className="carCard min-h-[500px] flex flex-col justify-between rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="card body">
        <img
          className="h-56 w-full rounded-xl object-cover"
          src={car.img}
          alt={`${car.brand} ${car.model}`}
        />
        <h3 className="mt-4 text-2xl font-bold text-gray-900 md:text-3xl">{`${car.brand} ${car.model}`}</h3>
        <p className="mt-1 text-base font-medium text-gray-500 md:text-lg">Rok: {car.year}</p>
        <p className="mt-3 line-clamp-3 text-gray-700">{car.description}</p>
      </div>
      <div className="downSection mt-5 flex items-center justify-between border-t border-gray-200 pt-4">
        <p className="text-2xl font-extrabold text-blue-600">Cena: {car.price}</p>
        <button
          className="cursor-pointer rounded-xl bg-red-500 px-3 py-2 font-bold text-white transition-colors duration-200 hover:bg-red-600"
          onClick={() => onDeleteCar(car.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
