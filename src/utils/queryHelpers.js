const API_URL = "http://localhost:5005/api/cars";

export const fetchCars = async ({ setLoading, setCars }) => {
  try {
    setLoading(true);
    const response = await fetch(API_URL);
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

export const deleteCar = async ({ id, setCars }) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (response.ok) {
      setCars((prevCars) => prevCars.filter((car) => car.id !== id));
    } else {
      console.error("Błąd usuwania:", response.statusText);
    }
  } catch (err) {
    console.error("Błąd usuwania:", err);
  }
};

export const addCar = async ({ carData, refreshCars }) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(carData),
    });

    if (response.ok) {
      await refreshCars();
      return true;
    }

    let errorDetails = response.statusText;
    try {
      const errorData = await response.json();
      errorDetails = errorData?.message || JSON.stringify(errorData);
    } catch {
      const errorText = await response.text();
      if (errorText) {
        errorDetails = errorText;
      }
    }
    console.error("Błąd dodawania:", errorDetails);
    return false;
  } catch (err) {
    console.error("Błąd dodawania:", err);
    return false;
  }
};

export const updateSearchQuery = ({ query, setSearchQuery }) => {
  setSearchQuery(query);
};

export const filterCars = ({ cars, searchQuery }) => {
  const lowerQuery = searchQuery.toLowerCase().trim();
  if (!lowerQuery) return cars;

  return cars.filter((car) =>
    `${car.brand} ${car.model}`.toLowerCase().includes(lowerQuery)
  );
};