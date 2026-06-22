"use client";

export default function CallToAction() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700">
      {/* depth: soft glow + subtle dot texture */}
      <div className="pointer-events-none absolute -top-24 -left-16 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-secondary-900/20 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
            Ready to Experience Better Wireless?
          </h2>

          <p className="text-xl text-white/90 mb-10">
            Visit one of our 77 locations today and let our expert team help you find
            the perfect mobile solution.
          </p>

          <a href="/stores" className="btn-dark text-lg">
            Find Your Nearest Store
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </a>

        </div>
      </div>
    </section>
  );
}
