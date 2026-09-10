import React, { useContext, useState } from "react";
import { MyShop } from "../context/MyShop";

const CartDrawer = ({
  
}) => {
let {cart,
  setCart,
  isCartOpen,
  setIsCartOpen,}=useContext(MyShop);
  const deleteCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((product) => product.id !== id)
    );
  };
  const increment = (id) => {
    setCart((prevCart) =>
      prevCart.map((product) => {
        if (product.id === id) {
          return {
            ...product,
            quantity: product.quantity + 1,
          };
        }

        return product;
      })
    );
  };


  const decrement = (id) => {
    setCart((prevCart) =>
      prevCart.map((product) => {
        if (product.id === id) {
          return {
            ...product,
            quantity: Math.max(1, product.quantity - 1),
          };
        }

        return product;
      })
    );
  };


  
  const total = cart.reduce((sum, product) => {
    const discountPrice =
      product.price -
      (product.price * product.discountPercentage) / 100;

    return sum + discountPrice * product.quantity;
  }, 0);


  return (
    <>

      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-40 bg-black/40"
        />
      )}

      <div
        className={`fixed right-0 top-0 z-50 h-screen w-full max-w-md bg-white shadow-2xl transition-transform duration-300 ${
          isCartOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >


        <div className="flex items-center justify-between border-b px-6 py-5">

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Shopping Cart
            </h2>

            <p className="text-sm text-gray-500">
              {cart.length}{" "}
              {cart.length === 1 ? "item" : "items"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-700 transition hover:bg-red-100 hover:text-red-500"
          >
            ×
          </button>

        </div>


        <div className="h-[calc(100vh-190px)] overflow-y-auto px-6 py-5">


          {cart.length === 0 ? (

            <div className="flex h-full flex-col items-center justify-center text-center">

              <div className="mb-4 text-6xl">
                🛒
              </div>

              <h3 className="mb-2 text-xl font-bold text-gray-900">
                Your cart is empty
              </h3>

              <p className="mb-6 text-gray-500">
                Add some products to your cart.
              </p>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-purple-600"
              >
                Continue Shopping
              </button>

            </div>

          ) : (

            /* CART PRODUCTS */

      <div className="space-y-5">
          {cart.map((product) => {

                const discountPrice =
                  product.price -
                  (product.price *
                    product.discountPercentage) /
                    100;

                return (
                  <div
                    key={product.id}
                    className="rounded-2xl border border-gray-200 p-4"
                  >

                    <div className="flex gap-4">

                      {/* IMAGE */}

                      <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-xl bg-gray-100">

                        <img
                          src={product.images?.[0]}
                          alt={product.title}
                          className="h-20 w-20 object-contain"
                        />

                      </div>


                      {/* DETAILS */}

                      <div className="min-w-0 flex-1">

                        {/* TITLE + DELETE */}

                        <div className="flex items-start justify-between gap-2">

                          <h3 className="line-clamp-2 font-semibold text-gray-900">
                            {product.title}
                          </h3>

                          <button
                            type="button"
                            onClick={() =>
                              deleteCart(product.id)
                            }
                            className="text-lg text-gray-400 transition hover:text-red-500"
                          >
                            🗑
                          </button>

                        </div>


                        {/* PRICE */}

                        <p className="mt-1 font-bold text-purple-600">
                          ${discountPrice.toFixed(2)}
                        </p>


                        {/* QUANTITY + TOTAL */}

                        <div className="mt-3 flex items-center justify-between">

                          {/* QUANTITY */}

                          <div className="flex items-center overflow-hidden rounded-lg border">

                            <button
                              type="button"
                              onClick={() =>
                                decrement(product.id)
                              }
                              className="flex h-8 w-8 items-center justify-center bg-gray-100 text-lg transition hover:bg-gray-200"
                            >
                              −
                            </button>

                            <span className="flex h-8 w-10 items-center justify-center font-semibold">
                              {product.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                increment(product.id)
                              }
                              className="flex h-8 w-8 items-center justify-center bg-gray-100 text-lg transition hover:bg-gray-200"
                            >
                              +
                            </button>

                          </div>


                          <span className="font-bold text-gray-900">
                            $
                            {(
                              discountPrice *
                              product.quantity
                            ).toFixed(2)}
                          </span>

                        </div>

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>
          )}

        </div>


        {/* =========================
            CART FOOTER
        ========================= */}

        {cart.length > 0 && (

          <div className="absolute bottom-0 left-0 right-0 border-t bg-white px-6 py-5">

            <div className="mb-4 flex items-center justify-between">

              <span className="text-lg font-semibold text-gray-600">
                Total
              </span>

              <span className="text-2xl font-bold text-gray-900">
                ${total.toFixed(2)}
              </span>

            </div>

            <button
              type="button"
              className="w-full rounded-2xl bg-black py-4 font-bold text-white transition hover:bg-purple-600"
            >
              Checkout
            </button>

          </div>

        )}

      </div>
    </>
  );
};

export default CartDrawer;