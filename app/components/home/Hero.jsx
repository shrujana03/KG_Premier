import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 md:pt-32 flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10" />

        {/* Full-bleed Image */}
        <Image
          src="/kpremier.png"
          alt="Hero"
          fill
          priority
          sizes="100vw"
          className="object-contain"
        />
      </div>

      {/* Content */}
      <div className="container-custom mx-auto px-4 py-12 md:py-24 relative z-30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-7xl font-bold mb-8 leading-tight text-white flex flex-col items-center">
            <span className="text-primary-500 tracking-wide">
              Connecting Communities
            </span>
            <span className="text-primary-500 tracking-wide mt-2">
              Through Technology
            </span>
          </h1>

          <p className="text-xl mb-10 text-gray-300 max-w-2xl mx-auto">
            Your local Boost Mobile dealer with 80+ stores across 5 states,
            bringing reliable mobile services to your community.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/stores"
              className="px-8 py-4 rounded-md bg-primary-500 text-white font-medium"
            >
              Find a Store
            </a>
            <a
              href="/careers"
              className="px-8 py-4 rounded-md border-2 border-white text-white font-medium"
            >
              Join Our Team
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-30">
        <span className="text-white/70 text-sm mb-2">
          Scroll to explore
        </span>
        <svg
          className="text-primary-500 h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}
