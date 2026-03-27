import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface OrderCTAProps {
  onOrderClick: () => void;
}

export default function OrderCTA({ onOrderClick }: OrderCTAProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  const textRef = useRef<HTMLDivElement>(null);
  const isTextInView = useInView(textRef, { once: true, margin: '-10%' });

  return (
    <section className="w-full bg-white pb-0">
      {/* Разделённый макет CTA */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 min-h-screen">
        {/* Левая сторона: изображение */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden bg-gray-100"
          style={{ minHeight: '70vh' }}
        >
          <img
            src="/image_83.png"
            alt="ONE UMMAH Zip Hoodie — Предметная съёмка"
            className="w-full h-full object-cover object-center"
            style={{ minHeight: '70vh' }}
          />
          {/* Оверлей с текстом */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8">
            <span className="font-body text-white/70 text-xs tracking-widest uppercase" style={{ letterSpacing: '0.2em' }}>
              Zip Hoodie — 2025
            </span>
          </div>
        </motion.div>

        {/* Правая сторона: контент CTA */}
        <motion.div
          ref={textRef}
          initial={{ opacity: 0, x: 40 }}
          animate={isTextInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center px-10 md:px-16 lg:px-20 py-20 md:py-0 bg-white"
        >
          <p
            className="font-body text-xs tracking-widest uppercase text-gray-400 mb-6"
            style={{ letterSpacing: '0.4em' }}
          >
            Оформить заказ
          </p>

          <h2
            className="font-display text-black mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              lineHeight: 1.05,
              fontWeight: 900,
              letterSpacing: '-0.02em',
            }}
          >
            Худи,
            <br />
            которое будешь
            <br />
            <em>носить каждый день.</em>
          </h2>

          <div className="w-8 h-px bg-black mb-8" />

          <p className="font-body text-gray-500 text-sm mb-10" style={{ lineHeight: 1.9, maxWidth: 360 }}>
            Ограниченный тираж. ZIP HOODIE выпускается небольшими партиями
            для контроля качества и эксклюзивности. Когда вашего размера не останется —
            его не будет.
          </p>

          {/* Цена */}
          <div className="mb-10 space-y-1">
            <p className="font-body text-gray-400 text-xs tracking-widest uppercase" style={{ letterSpacing: '0.2em' }}>
              Цена от
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-black" style={{ fontSize: '2.8rem', fontWeight: 900 }}>
                19 900
              </span>
              <span className="font-body text-black font-medium text-xl">₸</span>
            </div>
            <p className="font-body text-gray-400 text-xs">+ доставка (СДЭК / КазПочта)</p>
          </div>

          {/* Кнопки CTA */}
          <div className="flex flex-col gap-3 max-w-sm">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={onOrderClick}
              className="font-body bg-black text-white text-sm tracking-widest uppercase px-8 py-5 hover:bg-gray-900 transition-colors duration-200 text-center"
              style={{ letterSpacing: '0.15em' }}
            >
              Заказать сейчас
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={onOrderClick}
              className="font-body border border-gray-200 text-black text-sm tracking-widest uppercase px-8 py-4 hover:border-black transition-colors duration-200 text-center"
              style={{ letterSpacing: '0.15em' }}
            >
              Выбрать размер и настроить
            </motion.button>
          </div>

          {/* Гарантии */}
          <div className="mt-10 pt-8 border-t border-gray-100 grid grid-cols-3 gap-4">
            {[
              { icon: '🛡️', label: 'Гарантия\nкачества' },
              { icon: '📦', label: 'Быстрая\nдоставка' },
              { icon: '✅', label: 'Подтверждение\nчерез WhatsApp' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl mb-1">{item.icon}</div>
                <p className="font-body text-gray-400 text-xs" style={{ lineHeight: 1.5, whiteSpace: 'pre-line' }}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Вторичная полноширинная полоса с фото */}
      <div className="w-full overflow-hidden" style={{ height: '45vw', maxHeight: 520, minHeight: 260 }}>
        <img
          src="/image_86.png"
          alt="ONE UMMAH Zip Hoodie — Лайфстайл детали"
          className="w-full h-full object-cover object-center"
          style={{ filter: 'brightness(0.9) contrast(1.05)' }}
        />
      </div>
    </section>
  );
}
