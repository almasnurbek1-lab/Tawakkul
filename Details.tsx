import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface DetailItemProps {
  imageSrc: string;
  imageAlt: string;
  label: string;
  headline: string;
  body: string;
  spec: string;
  reverse?: boolean;
  delay?: number;
}

function DetailItem({ imageSrc, imageAlt, label, headline, body, spec, reverse = false, delay = 0 }: DetailItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-20 max-w-6xl mx-auto px-6 md:px-12`}
    >
      {/* Изображение */}
      <div className="w-full md:w-1/2 relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
        <motion.div
          initial={{ scale: 1.1 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover"
            style={{ filter: 'contrast(1.02) saturate(0.95)' }}
          />
        </motion.div>
        {/* Бейдж характеристики */}
        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2">
          <span className="font-body text-black text-xs tracking-widest uppercase" style={{ letterSpacing: '0.15em' }}>
            {spec}
          </span>
        </div>
      </div>

      {/* Текст */}
      <div className="w-full md:w-1/2 space-y-6">
        <p
          className="font-body text-xs tracking-widest uppercase text-gray-400"
          style={{ letterSpacing: '0.3em' }}
        >
          {label}
        </p>
        <h3
          className="font-display text-black"
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            lineHeight: 1.1,
            fontWeight: 800,
            whiteSpace: 'pre-line',
          }}
        >
          {headline}
        </h3>
        <div className="w-8 h-px bg-black" />
        <p className="font-body text-gray-500 text-base leading-relaxed" style={{ lineHeight: 1.8 }}>
          {body}
        </p>
      </div>
    </motion.div>
  );
}

export default function Details() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-10%' });

  const details = [
    {
      imageSrc: '/image_62.png',
      imageAlt: 'ONE UMMAH Zip Hoodie — Текстура ткани 500 GSM',
      label: 'Материал',
      headline: '500 GSM\nТяжёлый\nхлопок',
      body: 'Не вся ткань одинакова. При плотности 500 граммов на квадратный метр худи ощущается весомым уже в руках. Плотный, структурированный, созданный на годы — материал, который становится только лучше с каждой стиркой. Это не быстрая мода. Это вещь на всю жизнь.',
      spec: '500 GSM',
      reverse: false,
      delay: 0,
    },
    {
      imageSrc: '/image_63.png',
      imageAlt: 'ONE UMMAH Zip Hoodie — Молния YKK крупным планом',
      label: 'Фурнитура',
      headline: 'Молния YKK\nПрецизионная\nточность',
      body: 'Самая надёжная молния в мире. Фурнитура YKK используется люксовыми домами моды и ведущими техническими брендами по одной причине: она никогда не подводит. Плавная, бесшумная, рассчитанная на безупречную работу долгие годы. Каждый зубец входит в замок с математической точностью.',
      spec: 'Фурнитура YKK',
      reverse: true,
      delay: 0.1,
    },
    {
      imageSrc: '/image_64.png',
      imageAlt: 'ONE UMMAH Zip Hoodie — Вышивка крупным планом',
      label: 'Идентичность',
      headline: 'Вышивка\nкак\nсмысл',
      body: 'Наш логотип не напечатан. Он вышит. Каждый стежок выполнен с намерением — нитью, устойчивой к выцветанию, растрескиванию и облезанию. Знак ONE UMMAH — это завет, вшитый непосредственно в ткань изделия, такой же постоянный, как ценности, которые он символизирует.',
      spec: 'Вышивка',
      reverse: false,
      delay: 0.1,
    },
  ];

  return (
    <section className="w-full bg-white py-32 md:py-40 space-y-28 md:space-y-40">
      {/* Заголовок раздела */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 40 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="text-center px-6 max-w-2xl mx-auto"
      >
        <p
          className="font-body text-xs tracking-widest uppercase text-gray-400 mb-5"
          style={{ letterSpacing: '0.4em' }}
        >
          Детали
        </p>
        <h2
          className="font-display text-black"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.05, fontWeight: 900 }}
        >
          Там, где точность
          <br />
          <em>встречает мастерство.</em>
        </h2>
        <p className="font-body text-gray-400 text-sm mt-6 leading-relaxed" style={{ lineHeight: 1.9 }}>
          Каждый элемент ZIP HOODIE был выбран, проверен и одобрен
          по единственному критерию: является ли он лучшим?
        </p>
      </motion.div>

      {/* Элементы деталей */}
      {details.map((item, i) => (
        <DetailItem key={i} {...item} headline={item.headline} />
      ))}

      {/* Бегущая строка снизу */}
      <div className="w-full overflow-hidden border-t border-b border-gray-100 py-5 bg-gray-50">
        <div className="flex animate-marquee whitespace-nowrap" style={{ width: 'max-content' }}>
          {[...Array(6)].map((_, i) => (
            <span key={i} className="font-body text-xs tracking-widest text-gray-300 uppercase mx-10" style={{ letterSpacing: '0.3em' }}>
              Хлопок 500 GSM&nbsp;&nbsp;·&nbsp;&nbsp;Молния YKK&nbsp;&nbsp;·&nbsp;&nbsp;Премиальная вышивка&nbsp;&nbsp;·&nbsp;&nbsp;ONE UMMAH&nbsp;&nbsp;·&nbsp;&nbsp;Тяжёлый флис&nbsp;&nbsp;·&nbsp;&nbsp;Лимитированный выпуск&nbsp;&nbsp;·
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
