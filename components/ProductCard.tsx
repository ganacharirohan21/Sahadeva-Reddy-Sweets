"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="luxury-card relative rounded-3xl overflow-hidden bg-zinc-900 border border-amber-500/10">

      {/* GOLD AMBIENT GLOW */}
      <div className="absolute -top-20 -right-20 w-60 h-60 bg-amber-500/20 rounded-full blur-3xl opacity-50"></div>

      {/* IMAGE */}
      <div className="relative h-72 w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-700 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      </div>

      {/* CONTENT */}
      <div className="p-6 backdrop-blur-md bg-black/40">
        <h3 className="text-2xl font-bold">{product.name}</h3>
        <p className="text-amber-400 text-lg font-bold mt-2">
          ₹{product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-5 bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:scale-105 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
