export default function AboutPage() {
  return (
    <div className="bg-zinc-950 text-white">

      {/* HERO */}
      <section className="relative py-32 px-6 text-center overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 to-transparent opacity-30"></div>

        <p className="text-amber-400 tracking-widest text-sm mb-4">
          ESTABLISHED WITH PASSION
        </p>

        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          A Legacy of <span className="text-amber-400">Sweet Excellence</span>
        </h1>

        <p className="max-w-2xl mx-auto text-gray-400 text-lg">
          Sahadeva Reddy Sweets & Snacks is built on tradition,
          purity, and the joy of sharing authentic Indian flavors.
        </p>
      </section>

      {/* STORY SECTION */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <div>
          <h2 className="text-3xl font-bold mb-6">
            From Family Kitchen to Trusted Brand
          </h2>

          <p className="text-gray-400 mb-6 leading-relaxed">
            What began as a humble family kitchen has grown into
            a name associated with quality and authenticity.
            Every recipe is crafted with care, preserving
            the richness of tradition.
          </p>

          <p className="text-gray-400 leading-relaxed">
            We believe sweets are not just food — they are
            part of celebrations, emotions, and memories.
          </p>

          <div className="mt-8 flex gap-6">
            <div>
              <h3 className="text-3xl font-bold text-amber-400">25+</h3>
              <p className="text-gray-500 text-sm">Years of Trust</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-amber-400">10K+</h3>
              <p className="text-gray-500 text-sm">Happy Customers</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-2xl border border-amber-500/10">
          <img
            src="/images/premium-sweets.png"
            alt="Premium sweets"
            className="w-full h-full object-cover"
          />
        </div>

      </section>

      {/* VALUES */}
      <section className="py-24 px-6 bg-zinc-900">

        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">
            Our Core <span className="text-amber-400">Values</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

          {[
            {
              title: "Purity",
              desc: "Only premium ingredients, pure ghee, and authentic preparation."
            },
            {
              title: "Craftsmanship",
              desc: "Every sweet is handcrafted with precision and care."
            },
            {
              title: "Trust",
              desc: "Generations of families celebrate their moments with us."
            }
          ].map((item, index) => (
            <div
              key={index}
              className="p-8 bg-zinc-800 rounded-2xl border border-amber-500/10 hover:border-amber-500/40 transition"
            >
              <h3 className="text-xl font-semibold mb-4 text-amber-400">
                {item.title}
              </h3>
              <p className="text-gray-400">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}