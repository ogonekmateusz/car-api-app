import React, { useState, useEffect } from "react";
import CarCard from "./CarCard";

export default function CarList() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true); 

  const fetchCars = async () => {
    try {
      setLoading(true);
      const url = `http://localhost:5005/api/cars`;
      const response = await fetch(url);
      const data = await response.json();

      if (data && data.results) {
        setCars(data.results);
      } else if (Array.isArray(data)) {
        setCars(data);
      }
    } catch (err) {
      console.error("Błąd pobierania:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  if (loading) return <p>Ładowanie samochodów...</p>;
  if (cars.length === 0) return <p>Nie znaleziono żadnych samochodów.</p>;

  return (
    <div className="carList grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cars.map((car) => (
        <CarCard car={car} />
      ))}
    </div>
  );
}
