"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: any) {

  const { addToCart } = useCart();
  const [qty, setQty] = useState(0);

  const flyToCart = (event: any) => {

    const card = event.currentTarget.closest(".product-card");
    if (!card) return;

    const img = card.querySelector("img");
    const cart = document.getElementById("cart-icon");

    if (!img || !cart) return;

    const imgRect = img.getBoundingClientRect();
    const cartRect = cart.getBoundingClientRect();

    const flyingImg = img.cloneNode(true) as HTMLElement;

    flyingImg.style.position = "fixed";
    flyingImg.style.left = imgRect.left + "px";
    flyingImg.style.top = imgRect.top + "px";
    flyingImg.style.width = imgRect.width + "px";
    flyingImg.style.height = imgRect.height + "px";
    flyingImg.style.transition = "all 0.8s cubic-bezier(.4,-0.3,.5,1)";
    flyingImg.style.zIndex = "9999";
    flyingImg.style.borderRadius = "12px";
    flyingImg.style.pointerEvents = "none";

    document.body.appendChild(flyingImg);

    requestAnimationFrame(() => {
      flyingImg.style.left = cartRect.left + "px";
      flyingImg.style.top = cartRect.top + "px";
      flyingImg.style.width = "20px";
      flyingImg.style.height = "20px";
      flyingImg.style.opacity = "0.5";
    });

    setTimeout(() => {

  flyingImg.remove();

  const cart = document.getElementById("cart-icon");

  if (cart) {

    const rect = cart.getBoundingClientRect();

    createSparkles(
      rect.left + rect.width/2,
      rect.top + rect.height/2
    );

    cart.classList.remove("cart-bounce");
    cart.classList.remove("cart-glow");

    void cart.offsetWidth;

    cart.classList.add("cart-bounce");
    cart.classList.add("cart-glow");

    setTimeout(() => {
      cart.classList.remove("cart-glow");
    }, 700);

  }

}, 900);

  }

  const createSparkles = (x:number, y:number) => {

  for (let i = 0; i < 8; i++) {

    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";

    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";

    const angle = Math.random() * Math.PI * 2;
    const distance = 30 + Math.random() * 20;

    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    sparkle.style.setProperty("--x", dx + "px");
    sparkle.style.setProperty("--y", dy + "px");

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 700);

  }
};

  const handleAdd = (event: any) => {
    flyToCart(event);
    addToCart(product);
    setQty(1);
  };

  const increase = (event: any) => {
    flyToCart(event);
    addToCart(product);
    setQty((prev) => prev + 1);
  };

  const decrease = () => {
    setQty((prev) => (prev > 1 ? prev - 1 : 0));
  };

  return (
    <div className="product-card bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">

      {/* IMAGE */}
      <div className="relative overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover transition duration-500 hover:scale-110"
        />

        <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2 py-1 rounded">
          Bestseller
        </div>

      </div>


      {/* CONTENT */}
      <div className="p-4 space-y-2">

        <h3 className="text-lg font-semibold text-zinc-800">
          {product.name}
        </h3>

        {/* RATING */}
        <div className="text-yellow-500 text-sm">
          ⭐⭐⭐⭐☆
        </div>

        <p className="text-sm text-zinc-500">
          Traditional sweet made with premium ingredients
        </p>

        <div className="flex items-center justify-between pt-2">

          <p className="text-orange-500 font-bold text-lg">
            ₹{product.price}
          </p>

          {qty === 0 ? (

            <button
              onClick={handleAdd}
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg font-medium"
            >
              Add
            </button>

          ) : (

            <div className="flex items-center gap-3 bg-orange-50 border border-orange-300 px-3 py-1 rounded-lg">

              <button
                onClick={decrease}
                className="text-orange-600 font-bold text-lg"
              >
                −
              </button>

              <span className="font-medium text-zinc-800">
                {qty}
              </span>

              <button
                onClick={increase}
                className="text-orange-600 font-bold text-lg"
              >
                +
              </button>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}