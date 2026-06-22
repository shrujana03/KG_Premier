import Navbar from './components/Navbar';
import Hero from './components/home/Hero';
import Starlink from './components/home/Starlink';
import Services from './components/Services';
import AcimaFinancing from './components/AcimaFinancing';
import Footer from './components/Footer';
import GrowingNetwork from './components/GrowingNetwork';
import CallToAction from './components/CallToAction';


export default function Page(){
return (
<div className="flex flex-col min-h-screen">
<Navbar />
<main className="flex-grow">
<Hero />
<Starlink />
<GrowingNetwork />


<Services />
<AcimaFinancing />


<CallToAction />

</main>
<Footer />


{/* Floating chat button */}
<div className="fixed bottom-6 right-6 z-[9999]">
<button aria-label="Open chat" className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg bg-primary-500 hover:bg-primary-600 text-white transition-colors">
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" /></svg>
</button>
</div>
</div>
);
}