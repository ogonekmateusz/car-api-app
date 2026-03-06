import React, { useState, useEffect } from "react";
import CarCard from "./CarCard";

export default function CarList({cars, loading, onDeleteCar}) {
  if (loading) return <p>Ładowanie samochodów...</p>;
  if (cars.length === 0) return <p>Nie znaleziono żadnych samochodów.</p>;

  return (
    <div className="carList grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cars.map((car) => (
        <CarCard car={car} onDeleteCar={onDeleteCar} />
      ))}
    </div>
  );
}
