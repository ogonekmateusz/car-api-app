import React from 'react'

export default function Navbar({ onSearch }) {
  return (
   <div className='mb-6 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-md backdrop-blur-sm md:p-6'>
    <h1 className="text-xl font-bold mb-2 text-gray-900 md:text-2xl">Szukaj samochodów</h1>
    <input 
      type="text" 
      placeholder="Wyszukaj samochód..." 
      className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-gray-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100" 
      onChange={(e) => onSearch(e.target.value)}
    />
   </div>
  )
}
