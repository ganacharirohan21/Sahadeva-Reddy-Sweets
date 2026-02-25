"use client";

import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-amber-400">
            SAHADEVA REDDY
          </h2>
          <p className="text-gray-400 mt-4 text-sm">
            Authentic Indian sweets made with tradition and love since 1985.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/shop">Shop</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <p className="text-gray-400 text-sm">
            Banjara Hills, Road No. 12 <br />
            Hyderabad 500034 <br />
            +91 40 2355 1234 <br />
            info@sahadevareddysweets.com
          </p>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="bg-zinc-800 p-2 rounded-lg hover:bg-amber-500 hover:text-black transition">
              <Instagram size={18} />
            </a>
            <a href="#" className="bg-zinc-800 p-2 rounded-lg hover:bg-amber-500 hover:text-black transition">
              <Facebook size={18} />
            </a>
            <a href="#" className="bg-zinc-800 p-2 rounded-lg hover:bg-amber-500 hover:text-black transition">
              <Twitter size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-zinc-800 text-center py-6 text-gray-500 text-sm">
        © 2026 Sahadeva Reddy Sweets & Snacks. All rights reserved.
      </div>
    </footer>
  );
}
