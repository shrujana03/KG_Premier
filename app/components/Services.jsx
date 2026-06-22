export default function Services() {
    const services = [
      { title: 'Mobile Plans', icon: 'Smartphone', body: 'Affordable plans with unlimited talk, text, and data options to fit your needs.' },
      { title: 'Device Sales', icon: 'ShoppingBag', body: 'Latest smartphones and devices from top brands at competitive prices.' },
      { title: 'Bill Pay', icon: 'CreditCard', body: 'Quick and convenient bill payment services for all your Boost Mobile accounts.' },
      { title: 'Plan Upgrades', icon: 'ArrowUpCircle', body: 'Upgrade your plan to get more data, features, or a better rate.' },
      { title: 'Device Support', icon: 'Wrench', body: 'Technical support and troubleshooting for all your device issues.' },
      { title: 'Internet Solutions', icon: 'Wifi', body: 'Home internet options for reliable, high-speed connectivity.' },
    ];

    // Import icons dynamically
    const icons = require("lucide-react");

    return (
      <section className="py-24 bg-white">
        <div className="container-custom">

          {/* Header */}
          <div className="max-w-3xl mb-14 text-center mx-auto">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-bold">
              What We Offer
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-secondary-900 mb-4">Our Services</h2>
            <p className="text-xl text-secondary-600">
              We offer a comprehensive range of mobile services to meet all your wireless needs.
            </p>
          </div>

          {/* Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => {
              const Icon = icons[s.icon];
              return (
                <article
                  key={s.title}
                  className="card-lift group relative bg-white rounded-2xl p-8 h-full border border-secondary-200 hover:border-primary-300 overflow-hidden"
                >
                  {/* corner accent that warms up on hover */}
                  <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-primary-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative mb-5 rounded-xl w-14 h-14 inline-flex items-center justify-center bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-sm shadow-primary-500/30">
                    <Icon size={28} strokeWidth={2.25} />
                  </div>

                  <h3 className="relative text-xl font-bold mb-3 text-secondary-900 group-hover:text-primary-600 transition-colors">
                    {s.title}
                  </h3>

                  <p className="relative text-secondary-600">{s.body}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>
    );
  }
  