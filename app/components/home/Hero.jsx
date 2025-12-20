import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 md:pt-36 bg-white overflow-hidden">
      {/* Subtle decorative shapes */}
      <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-primary-100 rounded-full blur-3xl opacity-60" />
      <div className="absolute top-1/3 -left-40 w-[360px] h-[360px] bg-orange-100 rounded-full blur-3xl opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,122,0,0.10),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.08),transparent_55%)] pointer-events-none" />

      <div className="container-custom relative z-10 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* LEFT — COPY */}
          <div className="order-2 md:order-1 text-center pt-6 md:text-left">
            <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium">
              One of the largest Boost Mobile partners
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight text-neutral-900">
  Connecting people
  <span className="block mt-2 text-primary-600 whitespace-nowrap">
    to reliable  access
  </span>
</h1>


            <p className="mt-6 text-base sm:text-lg text-neutral-600 max-w-xl mx-auto md:mx-0">
              With 80+ stores across multiple states, KP Premier delivers trusted
              mobile services, local jobs, and community-first support — every day.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="/stores"
                className="px-8 py-4 rounded-lg border border-neutral-300 text-neutral-800 font-medium hover:bg-neutral-100 transition"
              >
                Find a Store
              </a>

              <a
                href="/careers"
                className="px-8 py-4 mb-3 rounded-lg border border-neutral-300 text-neutral-800 font-medium hover:bg-neutral-100 transition"
              >
                Careers at KP Premier
              </a>
            </div>
          </div>

          {/* RIGHT — IMAGE */}
         {/* RIGHT — IMAGE */}
<div className="order-1 md:order-2 relative flex justify-center md:justify-end md:-mr-40 lg:-mr-64">
  <Image
    src="/kpremierq.png"
    alt="KP Premier"
    priority
    width={1600}
    height={1600}
    className="
      w-[420px]
      sm:w-[600px]
      md:w-[900px]
      lg:w-[1150px]
      xl:w-[1350px]
      h-auto
      object-contain
    "
  />
</div>



        </div>
      </div>
    </section>
  );
}
