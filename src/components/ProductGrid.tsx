import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BEANS } from '../data/mockData';
import { formatCurrency } from '../lib/utils';
import { Link } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const ProductGrid = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const { t } = useAppContext();
  const filters = ['All', 'Light', 'Medium', 'Dark'];

  const filteredBeans = activeFilter === 'All' ? BEANS : BEANS.filter((b) => b.roastLevel === activeFilter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-5xl font-serif mb-4">{t('collection_title')}</h2>
          <p className="text-espresso/60 tracking-widest uppercase text-xs">{t('collection_subtitle')}</p>
        </div>

        <div className="flex items-center gap-4 border-b border-espresso/10 pb-2">
          <Filter className="w-4 h-4 text-espresso/40" />
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`text-xs tracking-widest uppercase transition-colors px-4 py-1 ${
                activeFilter === f ? 'text-gold font-bold' : 'text-espresso/40 hover:text-espresso'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
        {filteredBeans.map((bean, idx) => (
          <motion.div
            key={bean.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group"
          >
            <Link to={`/product/${bean.id}`}>
              <div className="relative aspect-[4/5] overflow-hidden mb-6">
                <img
                  src={bean.image}
                  alt={bean.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-[10px] tracking-widest uppercase">
                  {bean.origin}
                </div>
              </div>
              <h3 className="font-serif text-xl mb-1 group-hover:text-gold transition-colors">{bean.name}</h3>
              <p className="text-espresso/50 text-xs tracking-widest uppercase mb-4">{bean.roastLevel} {t('roast_level')}</p>
              <p className="font-medium">{formatCurrency(bean.price)}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
