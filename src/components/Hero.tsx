import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const Hero = () => {
  const { t } = useAppContext();
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop"
          alt="Specialty Coffee"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-espresso/40" />
      </div>

      {/* Floating Discount Banner */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-10 right-10 z-20 bg-gold text-white px-6 py-4 rounded-sm shadow-xl hidden md:block"
      >
        <p className="text-xs tracking-widest uppercase font-bold">{t('welcome_offer')}</p>
        <p className="text-xl font-serif">{t('off_first_order')}</p>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-beige/80 tracking-[0.3em] uppercase text-sm mb-6"
        >
          {t('hero_subtitle')}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white text-5xl md:text-8xl font-serif mb-10 leading-tight"
        >
          {t('hero_title').split(' ').slice(0, 3).join(' ')} <br /> <span className="italic">{t('hero_title').split(' ').slice(3).join(' ')}</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <Link
            to="/shop"
            className="group bg-gold text-white px-10 py-4 tracking-widest uppercase text-sm flex items-center gap-2 hover:bg-white hover:text-espresso transition-all duration-500"
          >
            {t('hero_cta')}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/curation"
            className="text-white border-b border-white/30 pb-1 tracking-widest uppercase text-sm hover:border-white transition-all"
          >
            {t('hero_secondary')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
