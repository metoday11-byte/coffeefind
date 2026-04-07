import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Wind, Droplets, ArrowRight, RotateCcw } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { BEANS } from '../data/mockData';
import { Link } from 'react-router-dom';

const QUESTIONS = [
  {
    id: 'acidity',
    title: 'How do you feel about acidity?',
    description: 'From bright and citrusy to smooth and low-acid.',
    options: [
      { label: 'Bright & Vibrant', value: 5, icon: Wind },
      { label: 'Balanced', value: 3, icon: Coffee },
      { label: 'Smooth & Low', value: 1, icon: Droplets },
    ],
  },
  {
    id: 'body',
    title: 'What kind of body do you prefer?',
    description: 'The weight and texture of the coffee in your mouth.',
    options: [
      { label: 'Light & Tea-like', value: 2, icon: Wind },
      { label: 'Medium & Silky', value: 3, icon: Coffee },
      { label: 'Heavy & Syrupy', value: 5, icon: Droplets },
    ],
  },
  {
    id: 'roast',
    title: 'Preferred roast level?',
    description: 'Roasting brings out different characteristics.',
    options: [
      { label: 'Light', value: 'Light', icon: Coffee },
      { label: 'Medium', value: 'Medium', icon: Coffee },
      { label: 'Dark', value: 'Dark', icon: Coffee },
    ],
  },
];

export const CurationQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const { setQuizResult, t } = useAppContext();
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (value: any) => {
    const newAnswers = { ...answers, [QUESTIONS[step].id]: value };
    setAnswers(newAnswers);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setQuizResult(newAnswers);
      setIsFinished(true);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setIsFinished(false);
  };

  const recommendedBean = BEANS.find(
    (b) => b.roastLevel === answers.roast || Math.abs(b.acidity - answers.acidity) <= 1
  ) || BEANS[0];

  return (
    <div className="max-w-3xl mx-auto py-20 px-6">
      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-center"
          >
            <p className="text-gold tracking-widest uppercase text-xs mb-4">{t('quiz_step')} {step + 1} of 3</p>
            <h2 className="text-4xl font-serif mb-4">{QUESTIONS[step].title}</h2>
            <p className="text-espresso/60 mb-12">{QUESTIONS[step].description}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {QUESTIONS[step].options.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => handleSelect(opt.value)}
                  className="group p-10 border border-espresso/10 hover:border-gold transition-all bg-white/50 hover:bg-white flex flex-col items-center gap-4"
                >
                  <opt.icon className="w-8 h-8 text-espresso/40 group-hover:text-gold transition-colors" />
                  <span className="text-sm tracking-widest uppercase">{opt.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <p className="text-gold tracking-widest uppercase text-xs mb-4">{t('quiz_match')}</p>
            <h2 className="text-5xl font-serif mb-10">{t('quiz_recommend')}</h2>

            <div className="bg-white p-8 md:p-12 border border-espresso/10 flex flex-col md:flex-row gap-10 items-center text-left">
              <img
                src={recommendedBean.image}
                alt={recommendedBean.name}
                className="w-48 h-48 object-cover rounded-sm"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1">
                <h3 className="text-3xl font-serif mb-2">{recommendedBean.name}</h3>
                <p className="text-espresso/60 text-sm mb-6 leading-relaxed">{recommendedBean.description}</p>
                <div className="flex gap-4 mb-8">
                  {recommendedBean.flavorNotes.map((note) => (
                    <span key={note} className="text-[10px] tracking-widest uppercase border border-espresso/20 px-3 py-1">
                      {note}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-6">
                  <Link
                    to={`/product/${recommendedBean.id}`}
                    className="bg-espresso text-white px-8 py-3 text-xs tracking-widest uppercase flex items-center gap-2 hover:bg-gold transition-colors"
                  >
                    {t('view_details')} <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button onClick={reset} className="text-espresso/40 hover:text-espresso flex items-center gap-2 text-xs tracking-widest uppercase">
                    <RotateCcw className="w-4 h-4" /> {t('retake')}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
