import { Check, BadgeCheck } from "lucide-react";

const benefits = [
  "All credit types welcome",
  "Approval decision in minutes",
  "Small payment to start",
  "Flexible lease-to-own terms",
  "Early-purchase savings",
  "Take your device home today",
];

const steps = [
  { n: "1", t: "Apply in-store", d: "Stop by any KG Premier location" },
  { n: "2", t: "Get a decision", d: "Fast approval, no perfect credit needed" },
  { n: "3", t: "Take it home", d: "Walk out with your device today" },
];

export default function AcimaFinancing() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      {/* Custom celebration confetti background */}
      <img
        src="/acima-celebration.svg"
        alt=""
        className="pointer-events-none absolute inset-0 w-full h-full object-cover"
      />
      {/* Light wash so the copy stays readable over the confetti */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary-50/85 via-primary-50/55 to-white/35" />

      {/* decorative warmth */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-primary-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[360px] w-[360px] rounded-full bg-primary-200/30 blur-3xl" />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT — copy + benefits */}
          <div>
            <span className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-white text-primary-700 text-sm font-bold shadow-sm border border-primary-100">
              <BadgeCheck size={16} /> Official Financing Partner
            </span>

            <div className="mb-6">
              <img src="/acima-logo.svg" alt="ACIMA" width={280} height={84} className="h-20 md:h-24 w-auto" />
            </div>

            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-secondary-900 leading-[1.08] mb-4">
              Get it now.
              <span className="relative whitespace-nowrap text-primary-600">
                {" "}Pay your way.
                <span className="absolute left-0 -bottom-1 h-1.5 w-full rounded-full bg-primary-300/70" />
              </span>
            </h2>
            <p className="text-lg text-secondary-600 mb-8 max-w-xl">
              With Acima lease-to-own at KG Premier, your credit isn&apos;t a roadblock. Take home the
              phone or device you need today and pay for it over time — on terms that fit your budget.
            </p>

            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500 text-white inline-flex items-center justify-center shadow-sm shadow-primary-500/30">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span className="text-secondary-700 font-medium">{b}</span>
                </li>
              ))}
            </ul>

            <a href="/stores" className="btn-primary text-lg">
              Find a Store to Apply
            </a>
            <p className="mt-3 text-sm text-secondary-500">
              Applications are processed in-store at any KG Premier location.
            </p>
          </div>

          {/* RIGHT — creative visual */}
          <div className="relative mx-auto w-full max-w-md lg:mt-0 mt-6">
            {/* Tilted dark "approval" card */}
            <div className="relative rounded-3xl bg-secondary-900 text-white p-8 md:p-10 shadow-2xl lg:rotate-3 overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
              />
              <div className="pointer-events-none absolute -top-16 -right-12 h-52 w-52 rounded-full bg-primary-500/30 blur-3xl" />

              <div className="relative">
                <div className="text-4xl md:text-5xl font-black tracking-tight mb-1">No Credit?</div>
                <div className="text-2xl md:text-3xl font-bold text-primary-400 mb-8">No Problem.</div>

                <ol className="space-y-5">
                  {steps.map((s) => (
                    <li key={s.n} className="flex items-start gap-4">
                      <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary-500 text-white inline-flex items-center justify-center font-black text-lg shadow-lg shadow-primary-500/30">
                        {s.n}
                      </span>
                      <div>
                        <div className="font-bold">{s.t}</div>
                        <div className="text-white/60 text-sm">{s.d}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Floating "APPROVED" stamp */}
            <div className="absolute -top-5 -left-3 lg:-left-6 -rotate-[8deg] bg-primary-500 text-white rounded-2xl px-4 py-2 shadow-xl font-black tracking-wide flex items-center gap-1.5">
              <BadgeCheck size={18} /> APPROVED
            </div>

            {/* Floating payment chip */}
            <div className="absolute -bottom-5 right-2 lg:-right-5 rotate-[4deg] bg-white rounded-2xl px-5 py-3 shadow-xl border border-secondary-100">
              <div className="text-[11px] uppercase tracking-wide font-bold text-secondary-400">Lease-to-own</div>
              <div className="text-secondary-900 font-black text-lg">Low payments</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
