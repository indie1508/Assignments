import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../feature/cartSlice";
const ProductCart = ({ product, addToCart }) => {
  
  let dispatch=useDispatch();
  return (
    <div className="bg-white border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">

      {/* Product Image */}
      <div className="w-full h-56 bg-gray-100">
        <img
          src={product.thumbnail || product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4"
        />
      </div>

      {/* Product Details */}
      <div className="p-4">

        <h2 className="text-lg font-semibold line-clamp-1">
          {product.title}
        </h2>

        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-4">

          <span className="text-xl font-bold text-green-600">
            ${product.price}
          </span>

          <span className="text-sm text-gray-500">
            ⭐ {product.rating}
          </span>

        </div>

        {/* Add To Cart */}
        <button
          onClick={() => {
            addToCart(product);
            
          }}
          className="w-full mt-4 p-2 bg-black text-white rounded hover:bg-gray-800"
        >
          Add To Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCart;
