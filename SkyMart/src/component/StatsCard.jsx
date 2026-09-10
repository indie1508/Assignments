import React, { useContext } from "react";
import {
  Box,
  TrendingUp,
  Star,
  Tag,
} from "lucide-react";

import { MyShop } from "../context/MyShop";

const StatsCards = () => {
  const { cart } = useContext(MyShop);

  // Total quantity of products
  const totalItems = cart.reduce((sum, product) => {
    return sum + product.quantity;
  }, 0);

  // Total cart value after discount
  const totalValue = cart.reduce((sum, product) => {
    const discountPrice =
      product.price -
      (product.price * product.discountPercentage) / 100;

    return sum + discountPrice * product.quantity;
  }, 0);

  // Number of unique products
  const totalProducts = cart.length;

  // Number of unique categories
  const totalCategories = new Set(
    cart.map((product) => product.category)
  ).size;

  const stats = [
    {
      value: totalItems,
      title: "Cart Items",
      subtitle: "In your bag",
      icon: Box,
      iconStyle: "bg-lime-950 text-lime-400",
    },

    {
      value: `$${totalValue.toFixed(2)}`,
      title: "Cart Value",
      subtitle: "Ready to checkout",
      icon: TrendingUp,
      iconStyle: "bg-blue-950 text-blue-400",
    },

    {
      value: totalProducts,
      title: "Products",
      subtitle: "In your cart",
      icon: Star,
      iconStyle: "bg-yellow-950 text-yellow-400",
    },

    {
      value: totalCategories,
      title: "Categories",
      subtitle: "In your cart",
      icon: Tag,
      iconStyle: "bg-purple-950 text-purple-400",
    },
  ];

  return (
    <div className="w-full bg-[#111111] px-6 py-10">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="
                flex items-center gap-6
                rounded-4xl
                border border-gray-300
                bg-[#111111]
                px-9 py-8
                transition-all duration-300
                hover:border-gray-500
                hover:-translate-y-1
              "
            >

              {/* Icon */}
              <div
                className={`
                  flex h-18 w-18 shrink-0
                  items-center justify-center
                  rounded-[22px]
                  ${item.iconStyle}
                `}
              >
                <Icon size={32} strokeWidth={2} />
              </div>

              {/* Content */}
              <div>
                <h2 className="text-3xl font-bold tracking-wide text-white">
                  {item.value}
                </h2>

                <p className="mt-1 text-xl text-gray-400">
                  {item.title}
                </p>

                <p className="mt-1 text-base text-gray-600">
                  {item.subtitle}
                </p>
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
};

export default StatsCards;