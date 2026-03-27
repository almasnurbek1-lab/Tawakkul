import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  const pillarsRef = useRef<HTMLDivElement>(null);
  const arePillarsInView = useInView(pillarsRef, { once: true, margin: '-10%' });

  const logosRef = useRef<HTMLDivElement>(null);
  const areLogosInView = useInView(logosRef, { once: true, margin: '-10%' });

  const pillars = [
    {
      number: '01',
      title: 'Бескомпромиссное мастерство',
      body: 'Мы не принимаем «достаточно хорошо». Каждая деталь — от плотности нити до калибра молнии — проверяется по одному стандарту: лучшее из возможного. Если элемент недостоин премиального изделия, его нет в нашем.',
    },
    {
      number: '02',
      title: 'Создано для реальных людей',
      body: 'Наши вещи носят те, кто строит, несёт ответственность и движется с намерением. ZIP HOODIE структурирован под эту энергию — весомый, целенаправленный, надёжный в своей плотности.',
    },
    {
      number: '03',
      title: 'Идентичность, а не тренд',
      body: 'ONE UMMAH — не сезонный бренд. Это постоянное утверждение. Мы создаём вещи, которые переживают смену трендов, потому что наши покупатели не следуют циклам — они сами определяют свой путь.',
    },
  ];

  return (
    <>
      {/* Полноэкранный тёмный блок манифеста */}
      <section className="w-full bg-black text-white py-36 md:py-52 px-6 overflow-hidden relative">
        {/* Водяной знак на фоне */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-white/[0.03] select-none pointer-events-none"
          style={{ fontSize: 'clamp(12rem, 35vw, 28rem)', fontWeight: 900, lineHeight: 1, right: '-2%' }}
          aria-hidden="true"
        >
          ١
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="font-body text-white/40 text-xs tracking-widest uppercase mb-8"
              style={{ letterSpacing: '0.4em' }}
            >
              Наш манифест
            </p>

            <h2
              className="font-display text-white mb-10"
              style={{
                fontSize: 'clamp(3rem, 7vw, 6.5rem)',
                lineHeight: 1.0,
                fontWeight: 900,
                letterSpacing: '-0.02em',
              }}
            >
              Носи то,
              <br />
              за что стоишь.
              <br />
              <em style={{ color: '#E5E7EB', fontStyle: 'italic' }}>Не меньше.</em>
            </h2>

            <div className="w-16 h-px bg-white/20 mb-10" />

            <p
              className="font-body text-white/60 max-w-xl"
              style={{ fontSize: '1.05rem', lineHeight: 2 }}
            >
              На рынке, переполненном дешёвыми копиями и показной эстетикой,
              ONE UMMAH создан на иной основе: одежда должна быть честным
              выражением того, кто ты есть. Плотным. Принципиальным. Долговечным.
              ZIP HOODIE — это и есть такое выражение, в хлопке 500 GSM.
            </p>
          </motion.div>

          {/* Три принципа */}
          <motion.div
            ref={pillarsRef}
            initial={{ opacity: 0, y: 40 }}
            animate={arePillarsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-16"
          >
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={arePillarsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <span className="font-body text-white/20 text-xs tracking-widest" style={{ letterSpacing: '0.2em' }}>
                  {p.number}
                </span>
                <h4 className="font-body text-white font-semibold text-base tracking-tight">
                  {p.title}
                </h4>
                <p className="font-body text-white/50 text-sm" style={{ lineHeight: 1.9 }}>
                  {p.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Логотипы + раздел доверия */}
      <section className="w-full bg-white py-24 md:py-32 px-6">
        <motion.div
          ref={logosRef}
          initial={{ opacity: 0, y: 30 }}
          animate={areLogosInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <p
            className="font-body text-xs tracking-widest uppercase text-gray-400 text-center mb-16"
            style={{ letterSpacing: '0.4em' }}
          >
            Идентичность бренда
          </p>

          {/* Строка с логотипами */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24 mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={areLogosInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex items-center justify-center"
              style={{ width: 180, height: 120 }}
            >
              <img
                src="/image_84.png"
                alt="Логотип ONE UMMAH"
                className="max-w-full max-h-full object-contain"
                style={{ filter: 'grayscale(1) contrast(1.1)' }}
              />
            </motion.div>

            <div className="w-px h-16 bg-gray-200 hidden md:block" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={areLogosInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="flex items-center justify-center"
              style={{ width: 180, height: 120 }}
            >
              <img
                src="/image_85.png"
                alt="Дополнительный логотип / печать ONE UMMAH"
                className="max-w-full max-h-full object-contain"
                style={{ filter: 'grayscale(1) contrast(1.1)' }}
              />
            </motion.div>
          </div>

          {/* Строка с характеристиками */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 pt-16">
            {[
              { stat: '500', unit: 'GSM', label: 'Тяжёлый хлопковый флис' },
              { stat: 'YKK', unit: '', label: 'Премиальная фурнитура молний' },
              { stat: '100%', unit: '', label: 'Натуральный хлопок высшего сорта' },
              { stat: '∞', unit: '', label: 'Стирок — создано на долгие годы' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={areLogosInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.08 }}
                className="text-center space-y-1"
              >
                <div className="font-display text-black" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 900 }}>
                  {item.stat}
                  <span className="text-gray-400 text-base ml-0.5">{item.unit}</span>
                </div>
                <p className="font-body text-gray-400 text-xs" style={{ lineHeight: 1.6 }}>
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
