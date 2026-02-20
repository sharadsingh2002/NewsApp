import React from 'react'


export const Header = () => {


  return (
        <header className="w-full bg-white shadow-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600 tracking-wide">
          CodeTak<span className="text-black">News</span>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 w-full max-w-sm">
          <input
            type="text"
            placeholder="Search news..."
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Search
          </button>
        </div>

      </div>
    </header>

  )
}
