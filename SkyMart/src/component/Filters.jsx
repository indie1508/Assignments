import React from "react";

const Filters = () => {
  return (
    <div className="w-full px-4 py-4 bg-gray-100 border-b">

      <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-lg shadow-sm border">

        {/* Search Section */}
        <div className="flex w-full md:flex-1 gap-2">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg 
                       outline-none focus:border-black focus:ring-1 focus:ring-black"
          />

          <button
            className="px-6 py-2.5 bg-black text-white rounded-lg 
                       hover:bg-gray-800 transition"
          >
            Search
          </button>
        </div>

        {/* Category Section */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
            Category
          </label>

          <select
            className="w-full md:w-44 px-3 py-2.5 bg-white border border-gray-300 
                       rounded-lg outline-none cursor-pointer
                       focus:border-black focus:ring-1 focus:ring-black"
          >
            <option value="all">All Categories</option>
            <option value="groceries">Groceries</option>
            <option value="beauty">Beauty</option>
            <option value="furniture">Furniture</option>
          </select>
        </div>

      </div>
    </div>
  );
};

export default Filters;