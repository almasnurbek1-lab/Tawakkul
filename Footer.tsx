import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface FooterProps {
  onOrderClick: () => void;
}

export default function Footer({ onOrderClick }: FooterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  return (
    <footer className="w-full bg-black text-white">
      {/* Финальная CTA-полоса */}
      <div className="border-b border-white/10 py-20 px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p
            className="font-body text-white/40 text-xs tracking-widest uppercase mb-6"
            style={{ letterSpacing: '0.4em' }}
          >
            Напоследок
          </p>
          <h3
            className="font-display text-white mb-8"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 1.0,
              fontWeight: 900,
            }}
          >
            Готов носить
            <br />
            <em>что-то настоящее?</em>
          </h3>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOrderClick}
            className="font-body bg-white text-black text-sm tracking-widest uppercase px-12 py-5 hover:bg-white/90 transition-colors duration-200"
            style={{ letterSpacing: '0.2em' }}
          >
            Заказать — 19 900 ₸
          </motion.button>
        </motion.div>
      </div>

      {/* Нижняя часть футера */}
      <div className="px-8 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span
            className="font-body text-white/60 text-xs tracking-brand"
            style={{ letterSpacing: '0.35em' }}
          >
            ONE UMMAH
          </span>
          <span className="text-white/20 text-xs">·</span>
          <span className="font-body text-white/30 text-xs">ZIP HOODIE 2025</span>
        </div>

        <div className="flex items-center gap-8">
          <a
            href="https://wa.me/МОЙ_НОМЕР"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-white/40 text-xs tracking-widest hover:text-white/70 transition-colors uppercase"
            style={{ letterSpacing: '0.15em' }}
          >
            WhatsApp
          </a>
          <a
            href="#"
            className="font-body text-white/40 text-xs tracking-widest hover:text-white/70 transition-colors uppercase"
            style={{ letterSpacing: '0.15em' }}
          >
            Instagram
          </a>
          <button
            onClick={onOrderClick}
            className="font-body text-white/40 text-xs tracking-widest hover:text-white/70 transition-colors uppercase"
            style={{ letterSpacing: '0.15em' }}
          >
            Заказать
          </button>
        </div>

        <p className="font-body text-white/20 text-xs">
          © 2025 ONE UMMAH. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
