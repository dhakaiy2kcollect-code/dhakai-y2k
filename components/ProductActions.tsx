"use client";

import { useState } from "react";
import { Product } from "@/lib/products";
import ColorSelector from "./ColorSelector";
import AddToCartButton from "./AddToCartButton";

export default function ProductActions({
  product,
  isOutOfStock,
}: {
  product: Product;
  isOutOfStock: boolean;
}) {
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const colors = product.colors || [];

  return (
    <>
      {colors.length > 0 && <ColorSelector colors={colors} onSelect={setSelectedColor} />}
      <AddToCartButton product={product} isOutOfStock={isOutOfStock} selectedColor={selectedColor} />
    </>
  );
}