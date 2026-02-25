"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/supabase";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/product/${product.id}`} className="block">
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={product.image_url || "/placeholder.png"}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </Link>
      </CardHeader>

      <CardContent className="p-4">
        <Link href={`/product/${product.id}`}>
          <TypographyH3 className="line-clamp-1 mb-2">
            {product.name}
          </TypographyH3>
        </Link>

        <div className="flex items-center justify-between gap-2">
          <TypographyP className="text-2xl font-bold text-primary m-0">
            ${product.price.toFixed(2)}
          </TypographyP>

          {product.quantity > 0 ? (
            <Badge
              variant="outline"
              className="text-green-600 border-green-600"
            >
              In Stock ({product.quantity})
            </Badge>
          ) : (
            <Badge variant="destructive">Out of Stock</Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button className="w-full" asChild>
          <Link href={`/product/${product.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
