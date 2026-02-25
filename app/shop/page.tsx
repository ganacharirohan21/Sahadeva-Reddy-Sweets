"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";

const products = [
  {
    id: 1,
    name: "Kaju Katli",
    price: 450,
    category: "Dry Fruit Sweets",
    image: "/images/products/kaju-katli.jpg",
  },
  {
    id: 2,
    name: "Mysore Pak",
    price: 380,
    category: "Ghee Sweets",
    image: "/images/products/mysore-pak.jpg",
  },
  {
    id: 3,
    name: "Badam Halwa",
    price: 520,
    category: "Milk Sweets",
    image: "/images/products/badam-halwa.jpg",
  },
  {
    id: 4,
    name: "Gulab Jamun",
    price: 320,
    category: "Milk Sweets",
    image: "/images/products/gulab-jamun.jpg",
  },
  {
    id: 5,
    name: "Rasgulla",
    price: 300,
    category: "Bengali Sweets",
    image: "/images/products/rasgulla.jpg",
  },
  {
    id: 6,
    name: "Sugar Free Kaju",
    price: 600,
    category: "Sugar Free Sweets",
    image: "/images/products/sugarfree.jpg",
  },
  {
    id: 7,
    name: "Murukku",
    price: 220,
    category: "Namkeen",
    image: "/images/products/murukku.jpg",
  },
];

const categories = [
  "All",
  "Milk Sweets",
  "Ghee Sweets",
  "Dry Fruit Sweets",
  "Namkeen",
  "Bengali Sweets",
  "Sugar Free Sweets",
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      {/* ================= HERO HEADER ================= */}
      <section className="relative py-32 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent"></div>

        <div className="relative max-w-4xl mx-auto px-6">
          <h1 className="text-6xl font-black">
            Our <span className="text-amber-400">Collection</span>
          </h1>
          <p className="text-gray-400 mt-6 text-lg">
            Discover handcrafted sweets made with tradition and premium ingredients.
          </p>
        </div>
      </section>


      {/* ================= CATEGORY NAV ================= */}
      <section className="border-t border-b border-amber-500/10 py-6 sticky top-0 bg-zinc-950/80 backdrop-blur-lg z-30">
        <div className="overflow-x-auto hide-scrollbar">
          <div className="flex gap-10 justify-center min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative font-semibold transition ${
                  selectedCategory === cat
                    ? "text-amber-400"
                    : "text-gray-400 hover:text-amber-300"
                }`}
              >
                {cat}

                {selectedCategory === cat && (
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-amber-500 to-yellow-500"></span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>


      {/* ================= PRODUCTS ================= */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {filteredProducts.map((product) => (
            <div key={product.id} className="fade-up">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-500 mt-20">
            No products available in this category.
          </p>
        )}
      </section>

    </div>
  );
}
