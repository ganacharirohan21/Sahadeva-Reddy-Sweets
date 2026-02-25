"use client";

import { ShoppingBag, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { cartCount, setShowCart } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-amber-500/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="relative group flex items-center">

          <div className="relative w-[180px] h-[55px]">

            {/* Default Gold */}
            <Image
              src="/logo-gold.png"
              alt="Sahadeva Reddy Logo"
              fill
              className="object-contain transition-opacity duration-500 group-hover:opacity-0"
              priority
            />

            {/* Hover Outline */}
            <Image
              src="/logo-outline.png"
              alt="Sahadeva Reddy Logo Outline"
              fill
              className="object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

          </div>

        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {["Home", "Shop", "About", "Contact"].map((item) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="text-gray-400 hover:text-amber-400 transition relative group"
            >
              {item}
              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-amber-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-6">
          <Search className="hidden md:block text-gray-400 hover:text-amber-400 cursor-pointer transition" />

          <button
            onClick={() => setShowCart(true)}
            className="relative"
          >
            <ShoppingBag className="text-gray-400 hover:text-amber-400 transition" />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}