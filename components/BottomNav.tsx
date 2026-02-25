"use client";

import { Home, ShoppingBag, Grid, Heart, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const pathname = usePathname();

  const tabs = [
    { name: "Home", icon: Home, href: "/" },
    { name: "Shop", icon: ShoppingBag, href: "/shop" },
    { name: "Categories", icon: Grid, href: "/shop" },
    { name: "Wishlist", icon: Heart, href: "#" },
    { name: "Profile", icon: User, href: "#" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black border-t border-amber-500/10 lg:hidden">

      <div className="flex justify-around items-center py-3">

        {tabs.map((tab) => {
          const isActive =
              tab.href === "/"
                ? pathname === "/"
                : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`flex flex-col items-center text-xs transition ${
                isActive
                  ? "text-amber-400"
                  : "text-gray-400 hover:text-amber-300"
              }`}
            >
              <tab.icon size={22} />
              <span className="mt-1">{tab.name}</span>
            </Link>
          );
        })}

      </div>
    </div>
  );
}
