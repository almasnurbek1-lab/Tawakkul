import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onOrderClick: () => void;
}

export default function Hero({ onOrderClick }: HeroProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrollY = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrollY * 0.35}px) scale(1.05)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black grain-overlay">
      {/* Фоновое изображение с эффектом параллакса */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform', transform: 'scale(1.05)' }}
      >
        <img
          src="/images/IMG_9068.JPEG" 
          alt="ONE UMMAH Zip Hoodie — Лайфстайл съёмка"
          className="w-full h-full object-cover object-center"
          style={{ filter: 'brightness(0.72)' }}
        />
      </div>

      {/* Градиентный оверлей — затемнение снизу */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)',
        }}
      />

      {/* Верхняя навигационная панель */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-8 md:px-16 py-8"
      >
        {/* ИСПРАВЛЕННЫЙ БЛОК ЛОГОТИПА */}
        <img 
          src="/images/IMG_9106.PNG" 
          alt="Logo" 
          className="h-8 w-auto object-contain" 
        />

        <div className="flex items-center gap-8">
          <span className="font-body text-white/70 text-xs tracking-widest uppercase hidden md:block">
            Коллекция 2025
          </span>
          <button
            onClick={onOrderClick}
            className="font-body text-black bg-white text-xs tracking-widest uppercase px-5 py-2.5 hover:bg-white/90 transition-colors duration-200"
          >
            Заказать
          </button>
        </div>
      </motion.nav>

      {/* Главный текст */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-body text-white/60 text-xs tracking-brand uppercase mb-6"
          style={{ letterSpacing: '0.5em' }}
        >
          Представляем
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-white"
          style={{
            fontSize: 'clamp(3.5rem, 10vw, 9rem)',
            lineHeight: 0.95,
            fontWeight: 900,
            letterSpacing: '-0.02em',
          }}
        >
          ONE
          <br />
          <em style={{ fontStyle: 'italic' }}>UMMAH</em>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="w-16 h-px bg-white/40 my-8"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="font-body text-white/80 text-sm md:text-base tracking-widest uppercase"
          style={{ letterSpacing: '0.25em' }}
        >
          Zip Hoodie — 500 GSM
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="font-body text-white/50 text-xs md:text-sm mt-3 max-w-xs"
          style={{ lineHeight: 1.8 }}
        >
          Тяжёлый хлопок. Безупречное исполнение.
          <br />
          Создано для тех, кто знает свои ценности.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOrderClick}
          className="mt-10 font-body text-white border border-white/40 text-xs tracking-widest uppercase px-10 py-4 hover:bg-white hover:text-black transition-all duration-300"
          style={{ letterSpacing: '0.2em' }}
        >
          Смотреть и заказать
        </motion.button>
      </div>

      {/* Индикатор прокрутки */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
      >
        <span className="font-body text-white/40 text-xs tracking-widest uppercase" style={{ letterSpacing: '0.2em' }}>
          Листайте
        </span>
        <div className="animate-bounce-gentle">
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <path d="M8 0v20M1 13l7 7 7-7" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </motion.div>
    </section>
  );
}