"use client";

import Image from "next/image";
import { BackButton } from "@/components/BackButton/BackButton";
import { Product } from "@/lib/supabase";
import { AddToCartButton } from "@/components/AddToCartButton/AddToCartButton";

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
                <span className="text-gray-500">No image available</span>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg p-8 flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

            <div className="mb-6">
              <span className="text-gray-600 text-lg">Price:</span>
              <p className="text-3xl font-bold text-green-600 mt-2">
                ${Number(product.price).toFixed(2)}
              </p>
            </div>

            <div className="mb-8">
              <span className="text-gray-600 text-lg">Available Stock:</span>
              <p className="text-2xl font-semibold mt-2">
                {product.quantity > 0 ? product.quantity : "Out of Stock"}
              </p>
            </div>

            <AddToCartButton product={product} />

            <BackButton />

            <div className="mt-8 pt-8 border-t">
              <p className="text-gray-500 text-sm">
                Added:{" "}
                {new Date(product.created_at).toLocaleDateString("en-US")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
