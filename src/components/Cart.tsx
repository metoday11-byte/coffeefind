import React from 'react';
import { useAppContext } from '../context/AppContext';
import { formatCurrency } from '../lib/utils';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export const Cart = () => {
  const { cart, removeFromCart, t } = useAppContext();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
      <h1 className="text-5xl font-serif mb-16">{t('your_bag')}</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 border border-espresso/10 bg-white/50">
          <ShoppingBag className="w-12 h-12 text-espresso/10 mx-auto mb-6" />
          <p className="text-espresso/60 mb-10 tracking-widest uppercase text-xs">{t('empty_bag')}</p>
          <Link to="/shop" className="bg-espresso text-white px-10 py-4 tracking-widest uppercase text-xs hover:bg-gold transition-colors">
            {t('start_shopping')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-6 pb-8 border-b border-espresso/10"
                >
                  <img src={item.image} alt={item.name} className="w-24 h-32 object-cover" referrerPolicy="no-referrer" />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif text-xl">{item.name}</h3>
                        <button onClick={() => removeFromCart(item.id)} className="text-espresso/20 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-espresso/50 text-xs tracking-widest uppercase mt-1">{item.roastLevel} {t('roast_level')}</p>
                    </div>
                    <div className="flex justify-between items-end">
                      <p className="text-xs tracking-widest uppercase">Qty: {item.quantity}</p>
                      <p className="font-medium">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="bg-white p-10 border border-espresso/10 h-fit sticky top-32">
            <h3 className="font-serif text-2xl mb-8 italic">{t('summary')}</h3>
            <div className="space-y-4 mb-10">
              <div className="flex justify-between text-xs tracking-widest uppercase">
                <span className="text-espresso/50">{t('subtotal')}</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-xs tracking-widest uppercase">
                <span className="text-espresso/50">{t('shipping')}</span>
                <span>₩3,000</span>
              </div>
              <div className="pt-4 border-t border-espresso/10 flex justify-between font-bold">
                <span className="text-xs tracking-widest uppercase">{t('total')}</span>
                <span>{formatCurrency(subtotal + 3000)}</span>
              </div>
            </div>
            <button className="w-full bg-espresso text-white py-4 tracking-widest uppercase text-xs font-bold hover:bg-gold transition-colors flex items-center justify-center gap-2">
              {t('checkout')} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
