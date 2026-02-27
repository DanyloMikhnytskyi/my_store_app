"use client";

import { Button } from "@/components/ui/button";
import { Product } from "@/lib/supabase";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  return <Button className="w-full">Add to Cart</Button>;
}
