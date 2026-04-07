import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Package, RefreshCw, Check } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const Subscription = () => {
  const { t } = useAppContext();
  const [frequency, setFrequency] = useState('Every 2 Weeks');
  const [type, setType] = useState('Whole Bean');

  const frequencies = ['Every Week', 'Every 2 Weeks', 'Every Month'];
  const types = ['Whole Bean', 'Filter Grind', 'Espresso Grind'];

  return (
    <div className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-6xl font-serif mb-6">{t('sub_title')}</h1>
        <p className="text-espresso/60 tracking-widest uppercase text-xs">{t('sub_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        <div className="space-y-12">
          <section>
            <h3 className="text-sm tracking-widest uppercase font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> {t('sub_frequency')}
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {frequencies.map((f) => (
                <button
                  key={f}
                  onClick={() => setFrequency(f)}
                  className={`p-6 border text-left flex justify-between items-center transition-all ${
                    frequency === f ? 'border-gold bg-white' : 'border-espresso/10 hover:border-espresso/30'
                  }`}
                >
                  <span className="text-sm tracking-widest uppercase">{f}</span>
                  {frequency === f && <Check className="w-4 h-4 text-gold" />}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-sm tracking-widest uppercase font-bold mb-6 flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> {t('sub_grind')}
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`p-6 border text-left flex justify-between items-center transition-all ${
                    type === t ? 'border-gold bg-white' : 'border-espresso/10 hover:border-espresso/30'
                  }`}
                >
                  <span className="text-sm tracking-widest uppercase">{t}</span>
                  {type === t && <Check className="w-4 h-4 text-gold" />}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="bg-espresso text-white p-12 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-serif mb-8 italic">{t('sub_plan')}</h2>
            <div className="space-y-6 border-b border-white/10 pb-8 mb-8">
              <div className="flex justify-between text-xs tracking-widest uppercase">
                <span className="text-white/50">{t('sub_frequency').split(' ').slice(1).join(' ')}</span>
                <span>{frequency}</span>
              </div>
              <div className="flex justify-between text-xs tracking-widest uppercase">
                <span className="text-white/50">{t('sub_grind').split(' ').slice(1).join(' ')}</span>
                <span>{type}</span>
              </div>
              <div className="flex justify-between text-xs tracking-widest uppercase">
                <span className="text-white/50">{t('shipping')}</span>
                <span className="text-gold">Complimentary</span>
              </div>
            </div>
            <div className="flex justify-between items-end mb-12">
              <span className="text-xs tracking-widest uppercase text-white/50">{t('sub_total_delivery')}</span>
              <span className="text-4xl font-serif">₩22,000</span>
            </div>
          </div>
          <button className="w-full bg-gold text-white py-5 tracking-widest uppercase text-sm font-bold hover:bg-white hover:text-espresso transition-all duration-500">
            {t('sub_start')}
          </button>
        </div>
      </div>
    </div>
  );
};
