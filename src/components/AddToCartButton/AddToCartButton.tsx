"use client";

import { Button } from "@/components/ui/button";
import { Product } from "@/lib/supabase";
import { useCartState } from "@/hooks/UseCartState";
interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCartState();

  const handleAddToCart = () => {
    addItem(product.id);
  };

  return (
    <Button className="w-full" onClick={handleAddToCart}>
      Add to Cart
    </Button>
  );
}
