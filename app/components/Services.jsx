export default function Services() {
    const services = [
      { title: 'Mobile Plans', icon: 'Smartphone', body: 'Affordable plans with unlimited talk, text, and data options to fit your needs.', accent: 'primary' },
      { title: 'Device Sales', icon: 'ShoppingBag', body: 'Latest smartphones and devices from top brands at competitive prices.', accent: 'amber' },
      { title: 'Bill Pay', icon: 'CreditCard', body: 'Quick and convenient bill payment services for all your Boost Mobile accounts.', accent: 'primary' },
      { title: 'Plan Upgrades', icon: 'ArrowUpCircle', body: 'Upgrade your plan to get more data, features, or a better rate.', accent: 'amber' },
      { title: 'Device Support', icon: 'Wrench', body: 'Technical support and troubleshooting for all your device issues.', accent: 'primary' },
      { title: 'Internet Solutions', icon: 'Wifi', body: 'Home internet options for reliable, high-speed connectivity.', accent: 'amber' },
    ];

    const accentStyles = {
      primary: 'bg-primary-50 text-primary-600',
      amber: 'bg-amber-50 text-amber-600',
    };

    // Import icons dynamically
    const icons = require("lucide-react");

    return (
      <section className="py-24 bg-white">
        <div className="container-custom">

          {/* Header */}
          <div className="max-w-3xl mb-14 text-center mx-auto">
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
                  className="bg-white rounded-xl p-8 h-full border border-secondary-200 hover:border-primary-400 hover:shadow-md transition-all duration-200"
                >
                  <div className={`mb-5 rounded-xl w-14 h-14 inline-flex items-center justify-center ${accentStyles[s.accent]}`}>
                    <Icon size={28} strokeWidth={2.25} />
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-secondary-900">
                    {s.title}
                  </h3>

                  <p className="text-secondary-600">{s.body}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>
    );
  }
  