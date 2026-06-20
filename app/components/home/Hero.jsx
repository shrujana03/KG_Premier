import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative bg-white pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT — COPY */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <span className="inline-block mb-5 px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-bold border border-primary-200">
              One of the largest Boost Mobile Retailer
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.05] tracking-tight text-secondary-900">
              CONNECTING PEOPLE
              <span className="block text-primary-500">TO RELIABLE NETWORK</span>
            </h1>

            <p className="mt-6 text-lg text-secondary-600 max-w-xl mx-auto md:mx-0">
              With 77 stores across 9 states, KG Premier delivers trusted
              mobile services, local jobs, and community-first support — every day.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="/stores" className="btn-primary text-lg">
                Find a Store
              </a>
              <a href="/careers" className="btn-outline text-lg">
                Careers at KG Premier
              </a>
            </div>
          </div>

          {/* RIGHT — LOGO */}
          <div className="order-1 md:order-2 flex items-center justify-center min-h-[320px] md:min-h-[460px]">
            <Image
              src="/kpremierq.png"
              alt="KG Premier"
              priority
              width={900}
              height={900}
              className="w-[260px] sm:w-[380px] md:w-[460px] lg:w-[520px] h-auto object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
