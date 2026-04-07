import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetail } from './components/ProductDetail';
import { CurationQuiz } from './components/CurationQuiz';
import { Subscription } from './components/Subscription';
import { OrderTracking } from './components/OrderTracking';
import { Cart } from './components/Cart';
import { NotFound } from './components/NotFound';
import { AnimatePresence, motion } from 'motion/react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<PageWrapper><Hero /></PageWrapper>} />
                <Route path="/shop" element={<PageWrapper><ProductGrid /></PageWrapper>} />
                <Route path="/product/:id" element={<PageWrapper><ProductDetail /></PageWrapper>} />
                <Route path="/curation" element={<PageWrapper><CurationQuiz /></PageWrapper>} />
                <Route path="/subscription" element={<PageWrapper><Subscription /></PageWrapper>} />
                <Route path="/tracking" element={<PageWrapper><OrderTracking /></PageWrapper>} />
                <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
                <Route path="/brewing" element={<PageWrapper><div className="pt-32 pb-20 px-6 text-center"><h1 className="text-5xl font-serif mb-8">Brewing Library</h1><p className="text-espresso/60 max-w-xl mx-auto">Explore our collection of brewing guides for every bean in our archive. Select a bean from the shop to see its specific guide.</p></div><ProductGrid /></PageWrapper>} />
                <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}
