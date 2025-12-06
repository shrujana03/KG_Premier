// components/About/Leadership.jsx
export default function Leadership() {
    const leaders = [
      { name: 'Raunaq Parikh', title: 'CEO & Founder', img: 'https://i.postimg.cc/GhQQV5J2/RON.jpg' },
      { name: 'Andrew Ruscher', title: 'COO', img: 'https://i.postimg.cc/m2Rjds9J/Andrew.jpg' },
      { name: 'Bhumika Parikh', title: 'Director of Human Resources', img: 'https://i.ibb.co/JWFYvxCp/IMG-6506.jpg' },
      { name: 'Umang Patel', title: 'Director of Finances', img: 'https://i.postimg.cc/jdsdWtzD/umang.png' },
      { name: 'Pedro Acosta', title: 'Regional Manager', img: 'https://i.postimg.cc/8574T2Cc/pedro.png' },
      { name: 'Esmeralda Hernandez', title: 'Regional Manager', img: 'https://i.postimg.cc/tC2MY090/photo-5064481313976855660-c.jpg' },
      { name: 'Brett Dunhoft', title: 'Regional Manager', img: 'https://i.postimg.cc/Y0wWTZGJ/brett.png' },
    ];
  
    return (
      <section className="py-20 bg-secondary-50">
        <div className="container-custom">
          <div className="max-w-3xl mb-12 text-center mx-auto">
            <h2 className="font-bold mb-4">Our Leadership Team</h2>
            <p className="text-xl text-secondary-600">Meet the passionate people who drive our mission forward.</p>
            <div className="h-1 w-24 bg-primary-500 mt-6 mx-auto" />
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map((l) => (
              <div key={l.name} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <img src={l.img} alt={l.name} className="w-full h-64 object-cover object-center" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{l.name}</h3>
                  <p className="text-primary-500 font-medium mb-3">{l.title}</p>
                  <p className="text-secondary-600 text-sm">{/* optional description */}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  