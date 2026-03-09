"use client";

import { useCart } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import BottomNav from "@/components/BottomNav";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { showCart } = useCart();

  return (
    <div className="bg-amber-50 text-zinc-800 min-h-screen flex flex-col">

      {/* Header */}
      <Header />

      {/* Content + Cart */}
      <div className="flex flex-1 pb-24 lg:pb-0">
        
        {/* Main Content */}
        <div className="flex-1">
          {children}
        </div>

        {/* Cart Sidebar (desktop only) */}
        <div
          className={`hidden lg:block transition-all duration-300 ${
            showCart ? "w-80" : "w-0"
          } overflow-hidden`}
        >
          <CartSidebar />
        </div>

      </div>

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}