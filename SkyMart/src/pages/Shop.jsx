import React, { useContext, useState } from "react";

import { MyShop } from "../context/MyShop";

import ProductCart from "../component/ProductCart";
import CartDrawer from "../component/CartDrawer";
import Filters from "../component/Filters";

const Shop = () => {
  // Products are still coming from your MyShop Context
  const { productsData,isCartOpen, setIsCartOpen,cart, setCart } = useContext(MyShop);
   console.log(cart);
   

  // =========================
  // ADD TO CART
  // =========================
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => item.id === product.id
      );

      // Product already exists
      if (existingProduct) {
        return prevCart.map((item) => {
          if (item.id === product.id) {
            return {
              ...item,
              quantity: item.quantity + 1,
            };
          }

          return item;
        });
      }

      // New product
      return [
        ...prevCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    // Open drawer after adding
    setIsCartOpen(true);
  };

  return (
    <>
      {/* =========================
          PRODUCTS
      ========================= */}
      <div>
          
     <Filters/>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {productsData?.map((product) => {
          return (
            <ProductCart
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          );
        })}
      </div>

      {/* =========================
          CART DRAWER
      ========================= */}

      <CartDrawer/>
    </>
  );
};

export default Shop;