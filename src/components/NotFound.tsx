import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const NotFound = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md"
      >
        <Coffee className="w-12 h-12 text-gold mx-auto mb-8 animate-bounce" />
        <h1 className="text-6xl font-serif mb-6">Lost in the Aroma?</h1>
        <p className="text-espresso/60 mb-10 leading-relaxed">
          커피 향을 따라 홈으로 돌아가세요. 찾으시는 페이지는 아카이브에 존재하지 않거나 이동되었을 수 있습니다.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-espresso text-white px-10 py-4 tracking-widest uppercase text-xs hover:bg-gold transition-colors"
        >
          Return to Home <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  );
};
