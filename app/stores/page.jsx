import Hero from '../components/Stores/Hero';
import StoreLocator from '../components/Stores/StoreLocator';
import StoreFeatures from '../components/Stores/StoreFeatures';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Store Locations — KP Premier',
  description: 'Find a KP Premier store near you. With 80+ locations across multiple states, we\'re here to serve you.',
};

export default function StoresPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <StoreLocator />
        <StoreFeatures />
      </main>
      <Footer />
    </div>
  );
}

