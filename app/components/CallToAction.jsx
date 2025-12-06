"use client";

export default function CallToAction() {
  return (
    <section className="py-24 relative overflow-hidden">
      
      {/* Orange Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700" />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience Better Wireless?
          </h2>

          <p className="text-xl text-white/90 mb-8">
            Visit one of our 80+ locations today and let our expert team help you find
            the perfect mobile solution.
          </p>

          <a
            href="/stores"
            className="inline-flex items-center justify-center rounded-full font-medium bg-white text-orange-700 px-8 py-4 shadow-lg border-2 border-white"
          >
            Find Your Nearest Store
          </a>

        </div>
      </div>
    </section>
  );
}
