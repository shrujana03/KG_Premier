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
      <section className="py-24 bg-secondary-50 relative overflow-hidden">
        <div className="container-custom">
  
          {/* Header */}
          <div className="max-w-3xl mb-12 text-center mx-auto">
            <h2 className="text-5xl font-extrabold mb-4">What Our Customers Say</h2>
            <p className="text-xl text-secondary-600">
              Hear from our satisfied customers across our network of stores.
            </p>
            <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto" />
          </div>
  
          {/* Testimonials */}
          <div className="relative max-w-4xl mx-auto">
            {items.map((it) => (
              <figure
                key={it.name}
                className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-6"
              >
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  
                  {/* Person Image */}
                  <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
                    <img
                      src={it.img}
                      alt={it.name}
                      className="w-full h-full object-cover rounded-full "
                    />
                  </div>
  
                  <figcaption className="flex-1">
                    <blockquote className="text-xl italic mb-6">{it.text}</blockquote>
                    <div className="font-bold text-lg">{it.name}</div>
                    <div className="text-secondary-500">{it.location}</div>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }
  