"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";

const products = [
  { id: 1, name: "Kaju Katli", price: 450, image: "/images/products/kaju-katli.jpg", category: "Milk Sweets" },
  { id: 2, name: "Mysore Pak", price: 380, image: "/images/products/mysore-pak.jpg", category: "Ghee Sweets" },
  { id: 3, name: "Badam Halwa", price: 520, image: "/images/products/badam-halwa.jpg", category: "Dry Fruit Sweets" },
  { id: 4, name: "Gulab Jamun", price: 320, image: "/images/products/gulab-jamun.jpg", category: "Milk Sweets" },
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
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-gradient-to-b from-amber-50 to-white min-h-screen">

      {/* ================= HERO ================= */}

      <section className="text-center py-20 px-6">

        <h1 className="text-5xl font-extrabold text-zinc-800">
          Our <span className="text-orange-500">Collection</span>
        </h1>

        <p className="text-zinc-500 mt-4">
          Discover handcrafted sweets made with tradition and premium ingredients.
        </p>

      </section>


      {/* ================= CATEGORY BAR ================= */}

      <div className="flex justify-center overflow-x-auto gap-6 px-6 pb-12">

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full font-medium transition whitespace-nowrap
              ${
                activeCategory === cat
                  ? "bg-orange-500 text-white shadow-md"
                  : "bg-white text-zinc-600 border border-orange-200 hover:bg-orange-50"
              }
            `}
          >
            {cat}
          </button>
        ))}

      </div>


      {/* ================= PRODUCTS ================= */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">

          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

        </div>

      </section>

    </div>
  );
}