"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/BackButton";
import { Product } from "@/lib/supabase";

interface ProductPageProps {
  product: Product;
}

export default function ProductPage({ product }: ProductPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex items-center justify-center bg-white rounded-lg p-8">
            {product.image_url ? (
              <Image
                src={product.image_url}
                alt={product.name}
                width={400}
                height={400}
                className="w-full h-auto"
              />
            ) : (
              <div className="w-96 h-96 bg-gray-200 flex items-center justify-center rounded">
                <span className="text-gray-500">Немає зображення</span>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg p-8 flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

            <div className="mb-6">
              <span className="text-gray-600 text-lg">Ціна:</span>
              <p className="text-3xl font-bold text-green-600 mt-2">
                ${Number(product.price).toFixed(2)}
              </p>
            </div>

            <div className="mb-8">
              <span className="text-gray-600 text-lg">Доступна кількість:</span>
              <p className="text-2xl font-semibold mt-2">
                {product.quantity > 0 ? product.quantity : "Немає в наявності"}
              </p>
            </div>

            <Button
              disabled={product.quantity === 0}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg mb-4"
            >
              {product.quantity > 0 ? "Додати в кошик" : "Немає в наявності"}
            </Button>

            <BackButton />

            <div className="mt-8 pt-8 border-t">
              <p className="text-gray-500 text-sm">
                Додано:{" "}
                {new Date(product.created_at).toLocaleDateString("uk-UA")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
