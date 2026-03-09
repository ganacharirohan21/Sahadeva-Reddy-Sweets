import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-amber-50 border-t border-orange-200">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-orange-600 mb-4">
            SAHADEVA REDDY
          </h2>

          <p className="text-zinc-600 leading-relaxed">
            Authentic Indian sweets made with tradition and love since 1985.
          </p>
        </div>


        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-zinc-800 mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-zinc-600">

            <li>
              <Link href="/" className="hover:text-orange-500">
                Home
              </Link>
            </li>

            <li>
              <Link href="/shop" className="hover:text-orange-500">
                Shop
              </Link>
            </li>

            <li>
              <Link href="/about" className="hover:text-orange-500">
                About
              </Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-orange-500">
                Contact
              </Link>
            </li>

          </ul>
        </div>


        {/* Contact */}
        <div>
          <h3 className="font-semibold text-zinc-800 mb-4">
            Contact
          </h3>

          <p className="text-zinc-600">
            Banjara Hills, Road No. 12
          </p>

          <p className="text-zinc-600">
            Hyderabad 500034
          </p>

          <p className="text-zinc-600 mt-2">
            +91 40 2355 1234
          </p>

          <p className="text-zinc-600">
            info@sahadevaredysweets.com
          </p>
        </div>


        {/* Social */}
        <div>
          <h3 className="font-semibold text-zinc-800 mb-4">
            Follow Us
          </h3>

          <div className="flex gap-4">

            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center hover:bg-orange-200 cursor-pointer">
              📷
            </div>

            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center hover:bg-orange-200 cursor-pointer">
              👍
            </div>

            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center hover:bg-orange-200 cursor-pointer">
              ▶
            </div>

          </div>
        </div>

      </div>


      {/* Bottom */}
      <div className="border-t border-orange-200 py-6 text-center text-zinc-600 text-sm">
        © {new Date().getFullYear()} Sahadeva Reddy Sweets & Snacks. All rights reserved.
      </div>

    </footer>
  );
}