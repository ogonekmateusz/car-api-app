import { useState } from "react";
import CarList from "./components/CarList";

function App() {
  return (
    <main className="w-full flex h-screen justify-center items-center bg-linear-to-tr from-blue-100 to-blue-500">
      <section className="container mx-auto px-3 md:px-0">
        <CarList />
      </section>
    </main>
  );
}

export default App;
