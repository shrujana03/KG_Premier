export default function Testimonials() {
    const items = [
      {
        name: 'Sarah Johnson',
        location: 'Pittsburgh, PA',
        text:
          'The staff at KG PREMIER First Connect was incredibly helpful when I needed to switch carriers. They made the process smooth and answered all my questions.',
        img: '/girl.webp',
      },
      {
        name: 'Michael Rodriguez',
        location: 'Columbus, OH',
        text:
          "I've been a customer for over 3 years and the service is consistently great. It's like family!",
        img: '/boy.webp',
      },
    ];
  
    return (
      <section className="py-24 bg-secondary-50">
        <div className="container-custom">

          {/* Header */}
          <div className="max-w-3xl mb-14 text-center mx-auto">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-bold">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-secondary-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-secondary-600">
              Hear from our satisfied customers across our network of stores.
            </p>
          </div>

          {/* Testimonials */}
          <div className="relative max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
            {items.map((it) => (
              <figure
                key={it.name}
                className="card-lift relative bg-white rounded-2xl shadow-sm p-8 md:p-10 border border-secondary-200 overflow-hidden"
              >
                {/* oversized quote mark accent */}
                <span className="pointer-events-none absolute -top-2 right-5 text-8xl font-black leading-none text-primary-100 select-none">
                  &rdquo;
                </span>

                <blockquote className="relative text-lg md:text-xl mb-8 text-secondary-800 leading-relaxed">
                  &ldquo;{it.text}&rdquo;
                </blockquote>

                <figcaption className="relative flex items-center gap-4">
                  <div className="w-14 h-14 flex-shrink-0 rounded-full border-2 border-primary-200 overflow-hidden ring-2 ring-primary-50">
                    <img
                      src={it.img}
                      alt={it.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-lg text-secondary-900">{it.name}</div>
                    <div className="text-primary-600 text-sm font-medium">{it.location}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }
  