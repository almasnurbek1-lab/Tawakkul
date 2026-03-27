import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const galleryImages = [
  { src: '/images/c9a35902-8d61-4b93-bb94-d77c1d1538ff.jpg', alt: 'ONEUMMAH ZIP HOODIE предметная съёмка', aspect: '16/9' },
  { src: '/images/IMG_9068.JPEG', alt: 'ONEUMMAH ZIP HOODIE - текстура ткани 500 гсм', aspect: '16/9' },
  { src: '/images/IMG_9106.PNG', alt: 'ONEUMMAH ZIP HOODIE молния YKK крупным планом', aspect: '1/1' },
  { src: '/images/IMG_9107.PNG', alt: 'ONEUMMAH ZIP HOODIE вышивка крупным планом', aspect: '3/4' },
  { src: '/images/IMG_9136.PNG', alt: 'ONEUMMAH ZIP HOODIE предметная съёмка (дополнительно)', aspect: '16/9' },
];

export default function GalleryStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-10%' });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const xShift = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section
      ref={containerRef}
      className="w-full bg-[#F9F9F9] py-12 md:py-16 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-10 px-4 md:px-8"
      >
        <p
          className="font-body text-xs tracking-widest uppercase text-gray-400 mb-3"
          style={{ letterSpacing: '0.4em' }}
        >
          Галерея
        </p>
        <h2
          className="font-display text-black"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.05 }}
        >
          Каждый ракурс.
          <br />
          <em>Каждая деталь.</em>
        </h2>
      </motion.div>

      {/* Галерея в сетке с фиксацией пустого пространства */}
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {galleryImages.map((img, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-2xl bg-gray-200 shadow-lg"
            >
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                src={img.src}
                alt={img.alt}
                className="h-72 w-full object-cover brightness-95 transition-all duration-500 ease-out hover:brightness-110"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 text-white text-xs md:text-sm font-semibold tracking-wide">
                {img.alt}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Подсказка о прокрутке */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="font-body text-gray-300 text-xs tracking-widest text-center mt-8 uppercase"
        style={{ letterSpacing: '0.25em' }}
      >
        ← Листайте →
      </motion.p>
    </section>
  );
}
