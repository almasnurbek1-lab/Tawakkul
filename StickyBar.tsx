import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface StickyBarProps {
  onOrderClick: () => void;
}

export default function StickyBar({ onOrderClick }: StickyBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Показывать после прокрутки за высоту экрана (т.е. после героя)
      setVisible(window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 left-0 right-0 z-40"
          style={{
            background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(20px) saturate(1.8)',
            WebkitBackdropFilter: 'blur(20px) saturate(1.8)',
            borderBottom: '1px solid rgba(0,0,0,0.06)',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className="font-body text-black text-xs tracking-brand font-semibold"
                style={{ letterSpacing: '0.3em' }}
              >
                ONE UMMAH
              </span>
              <span className="text-gray-300 text-xs">·</span>
              <span className="font-body text-gray-400 text-xs hidden md:block">
                Zip Hoodie — 500 GSM
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-display text-black font-bold text-sm">
                19 900 ₸
              </span>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOrderClick}
                className="font-body bg-black text-white text-xs tracking-widest uppercase px-5 py-2 hover:bg-gray-900 transition-colors duration-200"
                style={{ letterSpacing: '0.15em' }}
              >
                Заказать
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
