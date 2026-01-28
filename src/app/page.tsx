import HeadphoneScroll from "@/components/HeadphoneScroll";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zenith-x | Sound. Deconstructed.",
  description:
    "Experience audio engineering at its finest with Zenith-x premium headphones.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505]">
      {/* Hero Scrollytelling Section */}
      <HeadphoneScroll />

      {/* Spacer */}
      <div className="h-24 bg-[#050505]" />

      {/* Features Section */}
      <section className="bg-[#050505] py-20 px-8 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-4">
              Premium Engineering
            </p>
            <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white/90 mb-4">
              Crafted for Perfection
            </h2>
            <p className="text-sm text-white/50 max-w-md mx-auto">
              Every component meticulously designed to deliver an unparalleled
              audio experience.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <h3 className="text-base font-medium text-white/90 mb-2">Hi-Res Audio</h3>
              <p className="text-xs text-white/40 leading-relaxed mb-4">
                Studio-grade 24-bit/96kHz audio reproduction for the most discerning audiophiles.
              </p>
              <p className="text-[10px] tracking-widest uppercase text-purple-400/70">
                Up to 96kHz Sample Rate
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-base font-medium text-white/90 mb-2">40-Hour Battery</h3>
              <p className="text-xs text-white/40 leading-relaxed mb-4">
                Industry-leading battery life with fast charging. 10 minutes gives you 3 hours.
              </p>
              <p className="text-[10px] tracking-widest uppercase text-cyan-400/70">
                Fast Charge Technology
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-base font-medium text-white/90 mb-2">Active Noise Cancel</h3>
              <p className="text-xs text-white/40 leading-relaxed mb-4">
                Adaptive ANC with transparency mode. Immerse yourself or stay aware.
              </p>
              <p className="text-[10px] tracking-widest uppercase text-amber-400/70">
                Adaptive Intelligence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specs Section */}
      <section className="bg-[#050505] py-16 px-8 md:px-16 lg:px-24 border-y border-white/[0.03]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-xl md:text-2xl font-light text-white/90 mb-1">40mm</p>
              <p className="text-[9px] tracking-[0.2em] uppercase text-white/30">Driver Size</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-light text-white/90 mb-1">5Hz-40kHz</p>
              <p className="text-[9px] tracking-[0.2em] uppercase text-white/30">Frequency</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-light text-white/90 mb-1">32Ω</p>
              <p className="text-[9px] tracking-[0.2em] uppercase text-white/30">Impedance</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-light text-white/90 mb-1">280g</p>
              <p className="text-[9px] tracking-[0.2em] uppercase text-white/30">Weight</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#050505] py-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-4">
            Available Now
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white/90 mb-4">
            Ready to{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Elevate
            </span>
            ?
          </h2>
          <p className="text-sm text-white/50 mb-10 max-w-sm mx-auto">
            Join the next generation of audio excellence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button className="px-8 py-3 bg-white text-black text-sm font-medium rounded-full hover:bg-white/90 transition-all">
              Pre-Order Now
            </button>
            <button className="px-8 py-3 border border-white/10 text-white/70 text-sm rounded-full hover:border-white/20 hover:text-white transition-all">
              Learn More
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 text-xs text-white/30">
            <span>$499 USD</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>Free Shipping</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>2-Year Warranty</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#030303] py-12 px-8 md:px-16 lg:px-24 border-t border-white/[0.03]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div>
              <p className="text-lg font-semibold text-white mb-2">
                Zenith<span className="text-white/40">-x</span>
              </p>
              <p className="text-[10px] text-white/30 leading-relaxed">
                Redefining personal audio.
              </p>
            </div>

            {/* Product */}
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/50 mb-4">Product</p>
              <ul className="space-y-2">
                {["Features", "Specs", "Compare", "Reviews"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/50 mb-4">Company</p>
              <ul className="space-y-2">
                {["About", "Careers", "Press", "Contact"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/50 mb-4">Support</p>
              <ul className="space-y-2">
                {["Help", "Warranty", "Returns", "Shipping"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-6 border-t border-white/[0.03] flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-[10px] text-white/20">© 2026 Zenith-x. All rights reserved.</p>
            <div className="flex items-center gap-4">
              {["Privacy", "Terms", "Cookies"].map((item) => (
                <a key={item} href="#" className="text-[10px] text-white/30 hover:text-white/50 transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
