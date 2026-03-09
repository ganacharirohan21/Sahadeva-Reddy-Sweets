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
    <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50">

      {/* ================= HERO ================= */}
      <section className="min-h-screen flex items-center px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT TEXT */}
          <div className="space-y-8">

            <div className="inline-block bg-orange-100 border border-orange-200 rounded-full px-4 py-2 text-orange-600 text-sm font-semibold">
              Since 1985 • Hyderabad
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-zinc-800">
              Taste the <span className="text-orange-500">Tradition</span>
            </h1>

            <p className="text-zinc-600 text-lg max-w-xl">
              Handcrafted authentic Indian sweets made with pure desi ghee,
              premium ingredients and generations of expertise.
            </p>

            <div className="flex gap-6">

              <Link
                href="/shop"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold shadow-md transition"
              >
                Order Now
              </Link>

              <Link
                href="/shop"
                className="border border-orange-400 text-orange-600 px-8 py-4 rounded-lg font-semibold hover:bg-orange-50 transition"
              >
                View Menu
              </Link>

            </div>

            <div className="flex gap-16 pt-8 text-orange-600">

              <div>
                <p className="text-3xl font-bold">35+</p>
                <p className="text-xs text-zinc-500">YEARS</p>
              </div>

              <div>
                <p className="text-3xl font-bold">100+</p>
                <p className="text-xs text-zinc-500">PRODUCTS</p>
              </div>

              <div>
                <p className="text-3xl font-bold">10k+</p>
                <p className="text-xs text-zinc-500">CUSTOMERS</p>
              </div>

            </div>
          </div>


          {/* RIGHT IMAGE */}
          <div className="hidden lg:block">
            <img
              src="/images/products/kaju-katli.jpg"
              className="rounded-3xl shadow-2xl"
            />
          </div>

        </div>
      </section>


      {/* ================= PRODUCTS ================= */}
      <section className="py-24 bg-gradient-to-b from-amber-50 to-white">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="text-orange-500 font-bold uppercase text-sm tracking-wider">
            Our Collection
          </p>

          <h2 className="text-5xl font-extrabold mt-4 text-zinc-800">
            Premium <span className="text-orange-500">Sweets</span>
          </h2>

          <p className="text-zinc-500 mt-4 mb-16">
            Freshly prepared with traditional recipes
          </p>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}

          </div>


          <div className="mt-16">

            <Link
              href="/shop"
              className="text-orange-500 font-semibold hover:text-orange-600"
            >
              View All Products →
            </Link>

          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}
     <section className="py-24 bg-gradient-to-b from-amber-50 to-orange-50">

  <div className="max-w-6xl mx-auto px-6">

    <div className="text-center mb-16">
      <p className="text-orange-500 font-semibold tracking-widest text-sm uppercase">
        Why Choose Us
      </p>

      <h2 className="text-4xl font-extrabold text-zinc-800 mt-3">
        Crafted with <span className="text-orange-500">Tradition</span>
      </h2>
    </div>


    <div className="grid md:grid-cols-3 gap-10">


      {/* CARD */}
      <div className="group bg-white rounded-2xl p-10 shadow-md hover:shadow-xl transition border border-orange-100 hover:-translate-y-2">

        <div className="text-5xl mb-6">🏆</div>

        <h3 className="text-xl font-bold text-zinc-800 mb-3">
          Premium Quality
        </h3>

        <p className="text-zinc-500 leading-relaxed">
          We use only the finest ingredients and pure desi ghee to
          craft sweets that deliver rich authentic flavor.
        </p>

        <div className="w-10 h-1 bg-orange-400 mt-6 group-hover:w-16 transition-all"></div>

      </div>



      {/* CARD */}
      <div className="group bg-white rounded-2xl p-10 shadow-md hover:shadow-xl transition border border-orange-100 hover:-translate-y-2">

        <div className="text-5xl mb-6">🥄</div>

        <h3 className="text-xl font-bold text-zinc-800 mb-3">
          Authentic Recipes
        </h3>

        <p className="text-zinc-500 leading-relaxed">
          Traditional sweets prepared using recipes passed down
          through generations since 1985.
        </p>

        <div className="w-10 h-1 bg-orange-400 mt-6 group-hover:w-16 transition-all"></div>

      </div>



      {/* CARD */}
      <div className="group bg-white rounded-2xl p-10 shadow-md hover:shadow-xl transition border border-orange-100 hover:-translate-y-2">

        <div className="text-5xl mb-6">🚚</div>

        <h3 className="text-xl font-bold text-zinc-800 mb-3">
          Fast Delivery
        </h3>

        <p className="text-zinc-500 leading-relaxed">
          Freshly prepared sweets delivered quickly so you enjoy
          them at their best taste and texture.
        </p>

        <div className="w-10 h-1 bg-orange-400 mt-6 group-hover:w-16 transition-all"></div>

      </div>


    </div>

  </div>

</section>

    </div>
  );
}