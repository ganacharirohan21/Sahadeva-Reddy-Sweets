"use client";

import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartSidebar() {
  const { cart, removeFromCart, showCart, setShowCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      {showCart && (
        <div className="fixed inset-0 bg-black/50 z-40"
             onClick={() => setShowCart(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-screen w-80 bg-zinc-900 p-6
        transform transition-transform duration-300 z-50
        ${showCart ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-bold">Cart</h2>
          <button onClick={() => setShowCart(false)}>
            <X />
          </button>
        </div>

        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} className="mb-4 border-b border-zinc-700 pb-3">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-400">
                  Qty: {item.quantity}
                </p>
                <button
                  className="text-red-400 text-sm mt-1"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="mt-6 font-bold text-amber-400">
              Total: ₹{total}
            </div>
          </>
        )}
      </div>
    </>
  );
}