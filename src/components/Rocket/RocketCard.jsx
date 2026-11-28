import React from 'react'
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

const RocketCard = ({ setCart, product }) => {
  const navigate = useNavigate()
  
  function addToCart() {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  const [isAdded, setIsAdded] = useState(false);

useEffect(() => {
  const savedCart = JSON.parse(localStorage.getItem("kupongCart") || "[]");
  setIsAdded(savedCart.some((item) => item.id === product.id));
}, [product.id]);


  return (
    <div  onClick={() => navigate(`/products/${product.id}`)}>
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative bg-gray-100">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="h-56 w-full object-cover"
        />

        <span className="absolute left-3 top-3 rounded bg-orange-500 px-2 py-1 text-xs font-bold text-white">
          🚀 ROCKET
        </span>

        {product.discount > 0 && (
          <span className="absolute right-3 top-3 rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">
            -{product.discount}%
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
          {product.brand}
        </p>

        <h2 className="mt-1 min-h-12 font-semibold text-gray-800">
          {product.title}
        </h2>

        <p className="mt-2 text-sm text-amber-600">
          ★ {product.rating}
          <span className="ml-1 text-gray-500">
            ({product.reviews?.toLocaleString()} reviews)
          </span>
        </p>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900">
            Rs. {product.price?.toLocaleString()}
          </span>

          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              Rs. {product.oldPrice.toLocaleString()}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm font-medium text-green-700">
          {product.deliveryMessage}
          {product.freeDelivery && " · Free delivery"}
        </p>

       <button
            onClick={() => {
              addToCart();
              setIsAdded(true);
            }}
            className={`mt-4 w-full rounded px-4 py-2 font-semibold text-white ${
              isAdded
                ? "bg-green-600 hover:bg-green-700"
                : "bg-orange-500 hover:bg-orange-600"
            }`}
          >
            {isAdded ? "✓ Added to Cart" : "Add to Cart"}
</button>
      </div>
    </article>
    </div>
  );
};

export default RocketCard;