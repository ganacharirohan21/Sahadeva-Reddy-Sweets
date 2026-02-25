"use client";

import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-zinc-950 text-white">

      {/* HERO */}
      <section className="relative py-32 px-6 text-center overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 to-transparent opacity-40"></div>

        <h1 className="text-4xl md:text-6xl font-black mb-6">
          Let’s Create Something <span className="text-amber-400">Sweet</span>
        </h1>

        <p className="text-gray-400 max-w-xl mx-auto text-lg">
          Reach out for bulk orders, custom packaging,
          festival gifting, or any sweet inquiries.
        </p>

      </section>


      {/* CONTACT SECTION */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-20">

        {/* LEFT SIDE INFO */}
        <div className="space-y-10">

          <div className="flex items-start gap-5">
            <Phone className="text-amber-400" />
            <div>
              <h3 className="font-semibold text-lg">Call Us</h3>
              <p className="text-gray-400">+91 98765 43210</p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <Mail className="text-amber-400" />
            <div>
              <h3 className="font-semibold text-lg">Email</h3>
              <p className="text-gray-400">orders@sahadevaredy.com</p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <MapPin className="text-amber-400" />
            <div>
              <h3 className="font-semibold text-lg">Visit Us</h3>
              <p className="text-gray-400">
                Main Road, Hyderabad, Telangana
              </p>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            className="inline-block mt-8 bg-green-500 text-black px-6 py-3 rounded-full font-semibold hover:bg-green-400 transition"
          >
            Chat on WhatsApp
          </a>

        </div>


        {/* RIGHT SIDE FORM */}
        <form className="bg-zinc-900 p-10 rounded-3xl border border-amber-500/10 shadow-xl space-y-6">

          <div>
            <label className="block text-sm mb-2 text-gray-400">
              Full Name
            </label>
            <input
              type="text"
              className="w-full bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 transition"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-400">
              Email Address
            </label>
            <input
              type="email"
              className="w-full bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 transition"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-400">
              Message
            </label>
            <textarea
              rows={4}
              className="w-full bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 transition"
              placeholder="Tell us what you need..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber-500 text-black font-semibold py-4 rounded-xl hover:bg-amber-400 transition shadow-[0_0_20px_rgba(251,191,36,0.4)]"
          >
            Send Message
          </button>

        </form>

      </section>

    </div>
  );
}