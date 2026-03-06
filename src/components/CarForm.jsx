import React, { useState } from "react";

export default function CarForm({ onAddCar }) {
  const [isOpen, setIsOpen] = useState(true);
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    price: "",
    img: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isAdded = await onAddCar(formData);

    if (isAdded) {
      setFormData({
        brand: "",
        model: "",
        year: "",
        price: "",
        img: "",
        description: "",
      });
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <div className="mb-6 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-md backdrop-blur-sm md:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Dodaj nowy samochód</h2>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-lg border cursor-pointer border-gray-200 px-3 py-1.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100"
        >
          {isOpen ? "Zwiń" : "Rozwiń"}
        </button>
      </div>

      {isOpen && (
      <form className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700" htmlFor="brand">
            Marka
          </label>
          <input
            className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-gray-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            id="brand"
            type="text"
            placeholder="Marka samochodu"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700" htmlFor="model">
            Model
          </label>
          <input
            className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-gray-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            id="model"
            type="text"
            placeholder="Model samochodu"
            name="model"
            value={formData.model}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700" htmlFor="year">
            Rok produkcji
          </label>
          <input
            className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-gray-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            id="year"
            type="number"
            placeholder="Rok produkcji"
            name="year"
            value={formData.year}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700" htmlFor="price">
            Cena
          </label>
          <input
            className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-gray-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            id="price"
            type="number"
            placeholder="Cena samochodu"
            name="price"
            value={formData.price}
            onChange={handleChange}
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-gray-700" htmlFor="img">
            URL zdjęcia
          </label>
          <input
            className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-gray-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            id="img"
            type="url"
            placeholder="https://..."
            name="img"
            value={formData.img}
            onChange={handleChange}
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-gray-700" htmlFor="description">
            Opis
          </label>
          <textarea
            className="min-h-28 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-gray-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            id="description"
            placeholder="Opis samochodu"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        <button
          className="md:col-span-2 w-full cursor-pointer rounded-xl bg-blue-500 px-4 py-2.5 font-bold text-white transition-colors hover:bg-blue-600"
          type="submit"
        >
          Dodaj samochód
        </button>
      </form>
      )}
    </div>
  );
}
