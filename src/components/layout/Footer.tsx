import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-300 mt-24 py-16 bg-[#f5f0e4]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">
        <div>
          <p className="font-bold mb-4 tracking-widest uppercase text-xs">
            Shop
          </p>
          {[
            "New In",
            "Best Sellers",
            "Home Decor",
            "Lighting",
            "Textiles",
            "Tableware",
          ].map((l) => (
            <Link
              key={l}
              href="#"
              className="block text-stone-500 hover:text-stone-800 mb-2"
            >
              {l}
            </Link>
          ))}
        </div>
        <div>
          <p className="font-bold mb-4 tracking-widest uppercase text-xs">
            Help
          </p>
          {["Shipping & Returns", "FAQ", "Contact Us", "Track Order"].map(
            (l) => (
              <Link
                key={l}
                href="#"
                className="block text-stone-500 hover:text-stone-800 mb-2"
              >
                {l}
              </Link>
            ),
          )}
        </div>
        <div>
          <p className="font-bold mb-4 tracking-widest uppercase text-xs">
            About
          </p>
          {["Our Story", "Brands", "Sustainability", "Press"].map((l) => (
            <Link
              key={l}
              href="#"
              className="block text-stone-500 hover:text-stone-800 mb-2"
            >
              {l}
            </Link>
          ))}
        </div>
        <div>
          <p className="font-bold mb-4 tracking-widest uppercase text-xs">
            Decor House
          </p>
          <p className="text-stone-500 text-xs leading-relaxed">
            Curated designer home decor from the world&apos;s best independent
            brands.
          </p>
        </div>
      </div>
      <p className="text-center text-stone-400 text-xs mt-12">
        © 2026 Decor House. All rights reserved.
      </p>
    </footer>
  );
}
