"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/products";
import { useState } from "react";

export default function AddToCartButton({
  product,
  isOutOfStock,
  selectedColor,
}: {
  product: Product;
  isOutOfStock: boolean;
  selectedColor?: string;
}) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    if (quantity < product.stock) setQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedColor);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {!isOutOfStock && (
        <div className="flex items-center border border-gray-700 w-32 mb-2">
          <button
            onClick={handleDecrement}
            className="px-4 py-3 text-gray-400 hover:text-offwhite transition"
          >
            -
          </button>
          <span className="flex-1 text-center font-display text-offwhite">{quantity}</span>
          <button
            onClick={handleIncrement}
            className="px-4 py-3 text-gray-400 hover:text-offwhite transition"
          >
            +
          </button>
        </div>
      )}

      <button
        disabled={isOutOfStock}
        onClick={handleAddToCart}
        className={`w-full font-display tracking-widest py-4 transition-colors ${
          isOutOfStock
            ? "bg-gray-800 text-gray-500 cursor-not-allowed"
            : "bg-red-main text-offwhite hover:bg-red-glow"
        }`}
      >
        {isOutOfStock ? "OUT OF STOCK" : "ADD TO CART"}
      </button>
    </div>
  );
}