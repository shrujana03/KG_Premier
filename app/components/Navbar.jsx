"use client";



import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';


export default function Navbar(){
const [open,setOpen] = useState(false);
return (
<nav className="fixed inset-x-0 top-0 z-50 bg-transparent py-4 text-white">
<div className="container-custom flex items-center justify-between">
<Link href="/" aria-label="Home" className="z-10 flex items-center gap-3">
<Image src="/kpremier.png" alt="RB First Connect" width={48} height={48} priority />
</Link>


<div className="hidden lg:flex items-center space-x-8">
<Link className="font-medium text-base hover:text-primary-500 text-primary-500 font-semibold" href="/">Home</Link>
<Link className="font-medium text-base hover:text-primary-500 text-white" href="/about">About</Link>
<Link className="font-medium text-base hover:text-primary-500 text-white" href="/stores">Stores</Link>
<Link className="font-medium text-base hover:text-primary-500 text-white" href="/careers">Careers</Link>
<Link className="font-medium text-base hover:text-primary-500 text-white" href="/contact">Contact</Link>
</div>


<button
className="lg:hidden z-10 p-2 text-white"
aria-label="Toggle menu"
onClick={()=>setOpen(v=>!v)}
aria-expanded={open}
>
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
<line x1="4" x2="20" y1="12" y2="12"></line>
<line x1="4" x2="20" y1="6" y2="6"></line>
<line x1="4" x2="20" y1="18" y2="18"></line>
</svg>
</button>
</div>


{/* Mobile menu */}
{open && (
<div className="lg:hidden bg-black/80 mt-2">
<div className="container-custom py-4 flex flex-col space-y-2">
<Link href="/stores" className="text-white">Stores</Link>
<Link href="/careers" className="text-white">Careers</Link>
<Link href="/contact" className="text-white">Contact</Link>
</div>
</div>
)}
</nav>
);
}