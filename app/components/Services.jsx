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
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container-custom">
  
          {/* Header */}
          <div className="max-w-3xl mb-12 text-center mx-auto">
            <h2 className="text-5xl font-extrabold mb-4">Our Services</h2>
            <p className="text-xl text-secondary-600">
              We offer a comprehensive range of mobile services to meet all your wireless needs.
            </p>
            <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto" />
          </div>
  
          {/* Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((s) => {
              const Icon = icons[s.icon];
              return (
                <article
                  key={s.title}
                  className="
                    bg-white rounded-2xl p-8 h-full border border-secondary-100 
                    hover:border-primary-300 hover:shadow-2xl hover:scale-[1.05]
                    transition-all duration-300 group
                  "
                >
                  <div
                    className="
                      mb-5 rounded-full bg-primary-50 p-4 inline-flex 
                      items-center justify-center text-secondary-700 
                      group-hover:text-primary-500 transition-all
                    "
                  >
                    <Icon size={34} strokeWidth={2.5} />
                  </div>
  
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary-500 transition-all">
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
  