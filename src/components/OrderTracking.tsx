import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Package, Truck, CheckCircle, Coffee } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const OrderTracking = () => {
  const { t } = useAppContext();
  const [orderId, setOrderId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [foundOrder, setFoundOrder] = useState<any>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      setFoundOrder({
        id: orderId,
        status: t('step_shipping'),
        steps: [
          { label: t('step_placed'), completed: true },
          { label: t('step_roasting'), completed: true },
          { label: t('step_shipping'), completed: true, active: true },
          { label: t('step_delivered'), completed: false },
        ],
      });
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif mb-4">{t('track_title')}</h1>
        <p className="text-espresso/60 tracking-widest uppercase text-xs">{t('track_subtitle')}</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-4 mb-20">
        <input
          type="text"
          placeholder={t('track_placeholder')}
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          className="flex-1 bg-white border border-espresso/10 px-6 py-4 outline-none focus:border-gold transition-colors font-serif"
          required
        />
        <button
          type="submit"
          disabled={isSearching}
          className="bg-espresso text-white px-10 py-4 tracking-widest uppercase text-xs hover:bg-gold transition-colors disabled:opacity-50"
        >
          {isSearching ? t('searching') : t('track_button')}
        </button>
      </form>

      {foundOrder && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-12 border border-espresso/10">
          <div className="flex justify-between items-center mb-12">
            <div>
              <p className="text-[10px] tracking-widest uppercase text-espresso/40 mb-1">{t('order_id')}</p>
              <p className="font-serif text-xl">{foundOrder.id}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] tracking-widest uppercase text-espresso/40 mb-1">{t('status')}</p>
              <p className="text-gold font-bold tracking-widest uppercase text-xs">{foundOrder.status}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative flex justify-between">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-espresso/10 -translate-y-1/2 z-0" />
            {foundOrder.steps.map((step: any, idx: number) => (
              <div key={idx} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-1000 ${
                    step.completed ? 'bg-espresso border-espresso text-white' : 'bg-white border-espresso/10 text-espresso/20'
                  } ${step.active ? 'ring-4 ring-gold/20 border-gold' : ''}`}
                >
                  {step.completed ? <CheckCircle className="w-5 h-5" /> : idx === 1 ? <Coffee className="w-5 h-5" /> : idx === 2 ? <Truck className="w-5 h-5" /> : <Package className="w-5 h-5" />}
                </div>
                <p className={`mt-4 text-[10px] tracking-widest uppercase font-bold ${step.completed ? 'text-espresso' : 'text-espresso/30'}`}>
                  {step.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};
