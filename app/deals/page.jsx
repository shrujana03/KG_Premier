import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Deals/Hero';
import DealsGrid from '../components/Deals/DealsGrid';

export const metadata = {
  title: 'Deals & Offers — KG Premier',
  description: 'Current Boost Mobile deals and offers available at KG Premier locations.',
};

export default function DealsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <DealsGrid />
      </main>
      <Footer />
    </div>
  );
}
