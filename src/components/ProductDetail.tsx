import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BEANS } from '../data/mockData';
import { formatCurrency } from '../lib/utils';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';
import { Star, ChevronRight, Droplets, Coffee, Wind, Plus, Minus, ArrowLeft } from 'lucide-react';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useAppContext();
  const bean = BEANS.find((b) => b.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!bean) return null;

  const handleAddToCart = () => {
    addToCart({ ...bean, quantity });
    // Optional: show toast or navigate to cart
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-espresso/40 hover:text-espresso text-xs tracking-widest uppercase mb-12 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
        {/* Image Section */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="relative aspect-square overflow-hidden">
          <img src={bean.image} alt={bean.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </motion.div>

        {/* Info Section */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
          <p className="text-gold tracking-widest uppercase text-xs mb-4">{bean.origin} — {bean.roastLevel} Roast</p>
          <h1 className="text-5xl md:text-6xl font-serif mb-6">{bean.name}</h1>
          <p className="text-2xl mb-8">{formatCurrency(bean.price)}</p>
          <p className="text-espresso/70 leading-relaxed mb-10">{bean.description}</p>

          {/* Tasting Notes Data Sheet */}
          <div className="grid grid-cols-3 gap-4 mb-12 p-6 bg-white border border-espresso/10">
            <div className="text-center border-r border-espresso/10">
              <Wind className="w-5 h-5 mx-auto mb-2 text-espresso/40" />
              <p className="text-[10px] tracking-widest uppercase text-espresso/50 mb-1">Acidity</p>
              <div className="flex justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < bean.acidity ? 'bg-gold' : 'bg-espresso/10'}`} />
                ))}
              </div>
            </div>
            <div className="text-center border-r border-espresso/10">
              <Droplets className="w-5 h-5 mx-auto mb-2 text-espresso/40" />
              <p className="text-[10px] tracking-widest uppercase text-espresso/50 mb-1">Body</p>
              <div className="flex justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < bean.body ? 'bg-gold' : 'bg-espresso/10'}`} />
                ))}
              </div>
            </div>
            <div className="text-center">
              <Coffee className="w-5 h-5 mx-auto mb-2 text-espresso/40" />
              <p className="text-[10px] tracking-widest uppercase text-espresso/50 mb-1">Notes</p>
              <p className="text-[10px] font-bold uppercase">{bean.flavorNotes[0]}</p>
            </div>
          </div>

          <div className="flex items-center gap-6 mb-10">
            <div className="flex items-center border border-espresso/20 px-4 py-3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="w-4 h-4" /></button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}><Plus className="w-4 h-4" /></button>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-espresso text-white py-4 tracking-widest uppercase text-sm hover:bg-gold transition-colors"
            >
              Add to Bag
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-espresso/60">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <Star className="w-4 h-4 text-gold fill-gold" />
            <Star className="w-4 h-4 text-gold fill-gold" />
            <Star className="w-4 h-4 text-gold fill-gold" />
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="ml-2">4.9 (128 reviews)</span>
          </div>
        </motion.div>
      </div>

      {/* Brewing Guide */}
      <div className="mb-32">
        <h2 className="text-4xl font-serif mb-12 text-center italic">Brewing Guide</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bean.brewingGuide.map((guide, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-10 border border-espresso/5 relative group"
            >
              <span className="absolute top-6 right-6 text-4xl font-serif text-espresso/5 group-hover:text-gold/10 transition-colors">0{guide.step}</span>
              <h3 className="text-xl font-serif mb-4">{guide.title}</h3>
              <p className="text-espresso/60 text-sm leading-relaxed">{guide.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Photo Reviews Simulation */}
      <div>
        <h2 className="text-4xl font-serif mb-12 text-center">Community Notes</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'https://images.unsplash.com/photo-1497933321188-941f9ad36b12?q=80&w=2069&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1974&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=1974&auto=format&fit=crop'
          ].map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <img src={img} alt="Review" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
