import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, Coffee } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cart, language, setLanguage, t } = useAppContext();
  const location = useLocation();

  const navLinks = [
    { name: t('shop'), path: '/shop' },
    { name: t('subscription'), path: '/subscription' },
    { name: t('curation'), path: '/curation' },
    { name: t('brewing'), path: '/brewing' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-morphism border-b border-espresso/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Coffee className="w-6 h-6 text-gold group-hover:rotate-12 transition-transform" />
          <span className="font-serif text-xl tracking-widest uppercase text-espresso">The Coffee Archive</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm tracking-widest uppercase transition-colors hover:text-gold ${
                location.pathname === link.path ? 'text-gold font-medium' : 'text-espresso/70'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          {/* Language Selector */}
          <div className="hidden md:flex items-center border border-espresso/10 rounded-full px-2 py-1">
            <button
              onClick={() => setLanguage('en')}
              className={`text-[10px] tracking-widest uppercase px-2 py-1 rounded-full transition-all ${
                language === 'en' ? 'bg-espresso text-white' : 'text-espresso/40 hover:text-espresso'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ko')}
              className={`text-[10px] tracking-widest uppercase px-2 py-1 rounded-full transition-all ${
                language === 'ko' ? 'bg-espresso text-white' : 'text-espresso/40 hover:text-espresso'
              }`}
            >
              KR
            </button>
          </div>

          <button className="text-espresso/70 hover:text-gold transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link to="/cart" className="relative text-espresso/70 hover:text-gold transition-colors">
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cart.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </Link>
          <button className="md:hidden text-espresso" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-beige border-b border-espresso/10 px-6 py-10 flex flex-col gap-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <button
                onClick={() => setLanguage('en')}
                className={`text-xs tracking-widest uppercase px-4 py-2 border ${
                  language === 'en' ? 'bg-espresso text-white border-espresso' : 'border-espresso/10 text-espresso/40'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('ko')}
                className={`text-xs tracking-widest uppercase px-4 py-2 border ${
                  language === 'ko' ? 'bg-espresso text-white border-espresso' : 'border-espresso/10 text-espresso/40'
                }`}
              >
                한국어
              </button>
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg font-serif tracking-widest uppercase text-espresso"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
