"use client";

import Image from 'next/image';


export default function Footer(){
return (
<footer className="bg-gray-800 text-white pt-16 pb-8">
<div className="container-custom">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
<div>
<div className="mb-6"><Image src="/images/RBFC-LOGO.png" alt="RB First Connect Logo" width={48} height={48} /></div>
<p className="text-secondary-300 mb-4">Authorized Boost Mobile dealer with 80+ locations across 5 states, providing exceptional mobile services to communities since 2010.</p>
<div className="flex space-x-4 mt-6">{/* social icons */}</div>
</div>


<div>
<h4 className="text-white font-semibold text-lg mb-6">Quick Links</h4>
<ul className="space-y-3">
<li><a className="text-secondary-300 hover:text-primary-400" href="/">Home</a></li>
<li><a className="text-secondary-300 hover:text-primary-400" href="/about">About Us</a></li>
<li><a className="text-secondary-300 hover:text-primary-400" href="/stores">Store Locations</a></li>
</ul>
</div>


<div>
<h4 className="text-white font-semibold text-lg mb-6">Contact Us</h4>
<ul className="space-y-4">
<li>RB First Connect HQ<br/>2009 Mackenzie way, Suite 100<br/>Cranberry Twp, PA 16066</li>
<li><a href="tel:+14125400000">(412) 540-0000</a></li>
<li><a href="mailto:info@rbfc.us">info@rbfc.us</a></li>
</ul>
</div>


<div>
<h4 className="text-white font-semibold text-lg mb-6">Stay Updated</h4>
<p className="text-secondary-300 mb-4">Subscribe to our newsletter for the latest promotions and company news.</p>
<form className="mt-4" onSubmit={(e)=>e.preventDefault()}>
<div className="flex flex-col space-y-3">
<input type="email" placeholder="Your email address" className="px-4 py-3 bg-secondary-700 rounded-lg text-white placeholder-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500" required />
<button type="submit" className="btn-primary bg-primary-500 px-4 py-2 rounded text-white">Subscribe</button>
</div>
</form>
</div>
</div>


<div className="border-t border-secondary-700 my-8"></div>
<div className="flex flex-col md:flex-row justify-between items-center text-secondary-400 text-sm">
<div className="mb-4 md:mb-0">© 2025 RB First Connect. All rights reserved.</div>
<div className="flex space-x-6"><a className="hover:text-primary-400" href="#">Privacy Policy</a><a className="hover:text-primary-400" href="#">Terms</a></div>
</div>
</div>
</footer>
);
}