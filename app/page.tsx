import Link from "next/link";
import ProductCard from "@/components/ProductCard";

const featuredProducts = [
  {
    id: 1,
    name: "Kaju Katli",
    price: 450,
    image: "/images/products/kaju-katli.jpg",
  },
  {
    id: 2,
    name: "Mysore Pak",
    price: 380,
    image: "/images/products/mysore-pak.jpg",
  },
  {
    id: 3,
    name: "Badam Halwa",
    price: 520,
    image: "/images/products/badam-halwa.jpg",
  },
  {
    id: 4,
    name: "Gulab Jamun",
    price: 320,
    image: "/images/products/gulab-jamun.jpg",
  },
];


export default function HomePage() {
  return (
    <div className="bg-zinc-950 text-white overflow-hidden">

      {/* ================= HERO (KEEPED YOUR STYLE) ================= */}
      <section className="relative min-h-screen flex items-center px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-transparent"></div>

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 animate-fadeUp">
            <div className="inline-block bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-2 text-amber-400 text-sm">
              ● Since 1985 • Hyderabad
            </div>

            <h1 className="text-6xl lg:text-7xl font-black leading-tight">
              Taste the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">
                Tradition
              </span>
            </h1>

            <p className="text-gray-400 text-lg max-w-xl">
              Handcrafted authentic Indian sweets made with pure desi ghee,
              premium ingredients, and generations of expertise.
            </p>

            <div className="flex gap-6">
              <Link
                href="/shop"
                className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-8 py-4 rounded-lg font-bold hover:scale-105 transition"
              >
                Order Now
              </Link>

              <Link
                href="/shop"
                className="border border-amber-500 px-8 py-4 rounded-lg hover:bg-amber-500 hover:text-black transition"
              >
                View Menu
              </Link>
            </div>

            <div className="flex gap-16 pt-8 text-amber-400">
              <div>
                <p className="text-3xl font-bold">35+</p>
                <p className="text-xs text-gray-500">YEARS</p>
              </div>
              <div>
                <p className="text-3xl font-bold">100+</p>
                <p className="text-xs text-gray-500">PRODUCTS</p>
              </div>
              <div>
                <p className="text-3xl font-bold">10k+</p>
                <p className="text-xs text-gray-500">CUSTOMERS</p>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ================= PREMIUM COLLECTION ================= */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-amber-400 font-bold uppercase text-sm tracking-wider">
            Our Collection
          </p>

          <h2 className="text-5xl font-black mt-4">
            Premium{" "}
            <span className="text-amber-400">Selection</span>
          </h2>

          <p className="text-gray-400 mt-4 mb-16">
            Handcrafted daily with the finest ingredients
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="transform hover:-translate-y-2 transition duration-500"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="mt-16">
            <Link
              href="/shop"
              className="text-amber-400 font-bold hover:text-amber-300"
            >
              View All Products →
            </Link>
          </div>
        </div>
      </section>


      {/* ================= FEATURES (MATCH YOUR DESIGN) ================= */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-6xl mx-auto px-6 space-y-8">

          {[
            { icon: "🏆", title: "Premium Quality", desc: "100% pure ingredients" },
            { icon: "🎯", title: "Traditional", desc: "Authentic recipes since 1985" },
            { icon: "🚚", title: "Fast Delivery", desc: "Same-day delivery available" },
          ].map((item, i) => (
            <div
              key={i}
              className="p-10 bg-zinc-900 rounded-2xl border border-amber-500/10 hover:border-amber-500/30 transition duration-500 hover:shadow-[0_0_40px_rgba(251,191,36,0.1)]"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="relative py-28 bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-transparent text-center">
        <h2 className="text-5xl font-black">
          Ready to{" "}
          <span className="text-amber-400">Order?</span>
        </h2>

        <p className="text-gray-400 mt-6 mb-10">
          Get fresh, authentic sweets delivered to your doorstep.
        </p>

        <Link
          href="/shop"
          className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-10 py-4 rounded-lg font-bold hover:scale-105 transition"
        >
          Shop Now
        </Link>
      </section>

    </div>
  );
}
