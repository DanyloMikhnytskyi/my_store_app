"use client";

import Link from "next/link";
import { ShoppingCart, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Cart() {
  return (
    <div className="fixed bottom-8 right-8 z-50">
      <Link href="/cart">
        <Button className="w-16 h-16 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition">
          <ShoppingCart size={28} className="text-blue-600" />
        </Button>
      </Link>
    </div>
  );
}
