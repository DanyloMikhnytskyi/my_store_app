"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/supabase";
import { useCart } from "@/context/CartContext";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1);
    setIsAdded(true);

    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <Button
      disabled={product.quantity === 0}
      onClick={handleAddToCart}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg mb-4"
    >
      {product.quantity > 0
        ? isAdded
          ? "✓ Added to Cart"
          : "Add to Cart"
        : "Out of Stock"}
    </Button>
  );
}
