import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24 bg-primary-50"
    >
      {/* Custom brand illustration: signal tower, coverage rings, skyline, store pins, connected community */}
      {/* Slightly blurred (scaled up to hide soft edges) so the headline and logo stay the focus */}
      <img
        src="/hero-network.svg"
        alt=""
        className="pointer-events-none absolute inset-0 w-full h-full object-cover blur-[3px] scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-primary-50/25" />

      {/* ---- Content ---- */}
      <div className="container-custom relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT — COPY */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <span className="inline-block mb-5 px-4 py-1.5 rounded-full bg-white/70 text-primary-700 text-sm font-bold border border-primary-200 backdrop-blur-sm">
              One of the largest Boost Mobile Retailer
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.05] tracking-tight text-secondary-900">
              CONNECTING PEOPLE
              <span className="block text-primary-600">TO RELIABLE NETWORK</span>
            </h1>

            <p className="mt-6 text-lg text-secondary-700 max-w-xl mx-auto md:mx-0">
              With 77 stores across 9 states, KG Premier delivers trusted
              mobile services, local jobs, and community-first support — every day.
            </p>
          </div>

          {/* RIGHT — LOGO (black artwork reads cleanly on the cream background) */}
          <div className="order-1 md:order-2 relative flex items-center justify-center min-h-[320px] md:min-h-[460px]">
            <Image
              src="/kpremierq.png"
              alt="KG Premier"
              priority
              width={900}
              height={900}
              className="relative w-[260px] sm:w-[380px] md:w-[460px] lg:w-[520px] h-auto object-contain drop-shadow-2xl md:-translate-x-12 lg:-translate-x-20"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
