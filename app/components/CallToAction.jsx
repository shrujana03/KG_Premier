"use client";

export default function CallToAction() {
  return (
    <section className="py-24 relative bg-primary-600">
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
            Ready to Experience Better Wireless?
          </h2>

          <p className="text-xl text-white/90 mb-8">
            Visit one of our 77 locations today and let our expert team help you find
            the perfect mobile solution.
          </p>

          <a
            href="/stores"
            className="inline-flex items-center justify-center rounded-full font-bold bg-white text-primary-700 px-8 py-4 shadow-md hover:shadow-lg transition-shadow duration-200"
          >
            Find Your Nearest Store
          </a>

        </div>
      </div>
    </section>
  );
}
