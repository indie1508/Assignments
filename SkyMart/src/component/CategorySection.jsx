import React from "react";

const CategorySection = () => {
  return (
    <section className="bg-[#0d0d0d] px-8 py-8">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-semibold text-white">
          Shop by Category
        </h2>

        <button className="text-lg text-lime-400 hover:text-lime-300">
          View All →
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {/* Electronics */}
        <div className="h-48.75 cursor-pointer rounded-3xl bg-white flex flex-col items-center justify-center hover:-translate-y-1 transition">
          
          <img
            src="https://raw.githubusercontent.com/twitter/twemoji/master/assets/72x72/1f4bb.png"
            alt="Electronics"
            className="mb-5 h-14 w-18 object-contain"
          />

          <h3 className="text-xl font-semibold text-gray-800">
            Electronics
          </h3>

          <p className="mt-2 text-lg text-gray-400">
            17 items
          </p>

        </div>

        {/* Clothing */}
        <div className="h-48.75 cursor-pointer rounded-3xl bg-white flex flex-col items-center justify-center hover:-translate-y-1 transition">
          
          <img
            src="https://raw.githubusercontent.com/twitter/twemoji/master/assets/72x72/1f455.png"
            alt="Clothing"
            className="mb-5 h-14 w-18 object-contain"
          />

          <h3 className="text-xl font-semibold text-gray-800">
            Clothing
          </h3>

          <p className="mt-2 text-lg text-gray-400">
            2 items
          </p>

        </div>

        {/* Furniture */}
        <div className="h-48.75 cursor-pointer rounded-3xl bg-white flex flex-col items-center justify-center hover:-translate-y-1 transition">
          
          <img
            src="https://raw.githubusercontent.com/twitter/twemoji/master/assets/72x72/1fa91.png"
            alt="Furniture"
            className="mb-5 h-14 w-18 object-contain"
          />

          <h3 className="text-xl font-semibold text-gray-800">
            Furniture
          </h3>

          <p className="mt-2 text-lg text-gray-400">
            3 items
          </p>

        </div>

        {/* Home */}
        <div className="h-[195px] cursor-pointer rounded-[24px] bg-white flex flex-col items-center justify-center hover:-translate-y-1 transition">
          
          <img
            src="https://raw.githubusercontent.com/twitter/twemoji/master/assets/72x72/1f3e0.png"
            alt="Home"
            className="mb-5 h-14 w-14 object-contain"
          />

          <h3 className="text-xl font-semibold text-gray-800">
            Home
          </h3>

          <p className="mt-2 text-lg text-gray-400">
            14 items
          </p>

        </div>

        {/* Sports */}
        <div className="h-[195px] cursor-pointer rounded-[24px] bg-white flex flex-col items-center justify-center hover:-translate-y-1 transition">
          
          <img
            src="https://raw.githubusercontent.com/twitter/twemoji/master/assets/72x72/26bd.png"
            alt="Sports"
            className="mb-5 h-14 w-18 object-contain"
          />

          <h3 className="text-xl font-semibold text-gray-800">
            Sports
          </h3>

          <p className="mt-2 text-lg text-gray-400">
            8 items
          </p>

        </div>

        {/* Accessories */}
        <div className="h-48.75 cursor-pointer rounded-3xl bg-white flex flex-col items-center justify-center hover:-translate-y-1 transition">
          
          <img
            src="https://raw.githubusercontent.com/twitter/twemoji/master/assets/72x72/1f45c.png"
            alt="Accessories"
            className="mb-5 h-14 w-22 object-contain"
          />

          <h3 className="text-xl font-semibold text-gray-800">
            Accessories
          </h3>

          <p className="mt-2 text-lg text-gray-400">
            6 items
          </p>

        </div>

      </div>
    </section>
  );
};

export default CategorySection;