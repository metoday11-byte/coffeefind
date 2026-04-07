import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-espresso text-beige py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <Coffee className="w-6 h-6 text-gold" />
            <span className="font-serif text-2xl tracking-widest uppercase">The Coffee Archive</span>
          </Link>
          <p className="text-beige/60 max-w-md leading-relaxed mb-10">
            Dedicated to the pursuit of the perfect cup. We source, roast, and archive the world's most exceptional specialty coffees.
          </p>
          <div className="flex gap-6">
            <Instagram className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
            <Facebook className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-8 italic">Explore</h4>
          <ul className="space-y-4 text-sm tracking-widest uppercase text-beige/60">
            <li><Link to="/shop" className="hover:text-white transition-colors">Collection</Link></li>
            <li><Link to="/subscription" className="hover:text-white transition-colors">Subscription</Link></li>
            <li><Link to="/curation" className="hover:text-white transition-colors">Curation Quiz</Link></li>
            <li><Link to="/brewing" className="hover:text-white transition-colors">Brewing Guides</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-8 italic">Support</h4>
          <ul className="space-y-4 text-sm tracking-widest uppercase text-beige/60">
            <li><Link to="/tracking" className="hover:text-white transition-colors">Track Order</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-[0.3em] uppercase text-beige/40">
        <p>© 2026 THE COFFEE ARCHIVE. ALL RIGHTS RESERVED.</p>
        <p>SEOUL • TOKYO • COPENHAGEN</p>
      </div>
    </footer>
  );
};
