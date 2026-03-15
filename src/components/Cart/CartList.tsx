"use client";

import { useEffect, useState } from "react";
import { useCartState } from "@/hooks/UseCartState";
import { Button } from "@/components/ui/button";
import { Minus } from "lucide-react";
import { ProductCard } from "@/components/ItemCard/ItemCard";
import { supabase, Product } from "@/lib/supabase";

export function CartList() {
  const items = useCartState((state) => state.items);
  const decreaseItem = useCartState((state) => state.decreaseItem);
  const [products, setProducts] = useState<Record<string, Product>>({});

  useEffect(() => {
    async function fetchProducts() {
      const ids = items.map((item) => item.product_id);
      if (ids.length === 0) {
        setProducts({});
        return;
      }
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .in("id", ids);
      if (!error && data) {
        const map: Record<string, Product> = {};
        data.forEach((p: Product) => {
          map[p.id] = p;
        });
        setProducts(map);
      }
    }
    fetchProducts();
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">Your cart is empty 🛒</div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      {items.map((item) => {
        const product = products[item.product_id];
        if (!product) return null;
        return (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 border rounded-lg shadow-sm"
          >
            <div className="w-64">
              <ProductCard product={product} />
            </div>
            <div className="text-lg font-semibold">
              Quantity: {item.quantity}
            </div>
            <Button
              variant="destructive"
              size="icon"
              onClick={() => decreaseItem(item.product_id)}
            >
              <Minus className="h-4 w-4" />
            </Button>
          </div>
        );
      })}
    </div>
  );
}
