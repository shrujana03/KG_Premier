// app/contact/page.jsx
import Hero from '../components/Contact/Hero';
import ContactForm from '../components/Contact/ContactForm';
import ContactDetails from '../components/Contact/ContactDetails';
import FAQ from '../components/Contact/FAQ';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Contact — KG Premier',
  description: 'Contact KG Premier — get support, locations, hours and more.',
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <section className="py-20 bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <ContactForm />
              <ContactDetails />
            </div>
          </div>
        </section>

        <section className="py-20 bg-secondary-50">
          <div className="container-custom">
            <div className="max-w-3xl mb-12 text-center mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-secondary-600">
                Find quick answers to common questions about our services.
              </p>
              <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 mt-6 mx-auto" />
            </div>

            <FAQ />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
