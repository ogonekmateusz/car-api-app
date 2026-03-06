import { useState, useEffect } from "react";
import CarList from "./components/CarList";
import CarForm from "./components/CarForm";
import Navbar from "./components/Navbar";
import { fetchCars, deleteCar, addCar, updateSearchQuery, filterCars } from "./utils/queryHelpers";

function App() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [searchQuery, setSearchQuery] = useState("");

  const refreshCars = () => fetchCars({ setLoading, setCars });

  useEffect(() => {
    refreshCars();
  }, []);

  const onDeleteCar = (id) => deleteCar({ id, setCars });

  const onAddCar = (carData) => addCar({ carData, refreshCars });

  const onSearch = (query) => updateSearchQuery({ query, setSearchQuery });

  const filteredCars = filterCars({ cars, searchQuery });

  return (
    <main className="flex w-full justify-center bg-linear-to-tr from-blue-100 to-blue-500 min-h-dvh">
      <section className="container mx-auto w-full px-3 py-4 md:px-0 md:py-8">
        <Navbar onSearch={onSearch} />
        <CarForm onAddCar={onAddCar} />
        <CarList cars={filteredCars} loading={loading} onDeleteCar={onDeleteCar} />
      </section>
    </main>
  );
}

export default App;
