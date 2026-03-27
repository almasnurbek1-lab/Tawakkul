import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Tag, CheckCircle, Loader } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SIZES = ['S', 'M', 'L', 'XL'];

const SHIPPING_OPTIONS = [
  {
    id: 'cdek',
    name: 'СДЭК Экспресс',
    description: 'Доставка от двери до двери · 2–4 рабочих дня',
    price: 1500,
    icon: '📦',
  },
  {
    id: 'kazpost',
    name: 'КазПочта',
    description: 'Стандартная доставка · 5–10 рабочих дней',
    price: 800,
    icon: '🏣',
  },
];

const PRODUCT_PRICE = 19900;

const PROMO_CODES: Record<string, number> = {
  'UMMAH10': 0.10,
  'LAUNCH15': 0.15,
  'FAITH20': 0.20,
};

const TELEGRAM_BOT_TOKEN = 'YOUR_TELEGRAM_BOT_TOKEN';
const TELEGRAM_CHAT_ID = '@tawakkulgpt';
const WHATSAPP_NUMBER = '77009570233'; // например: 77009570233

type Step = 'config' | 'details' | 'success';

export default function Modal({ isOpen, onClose }: ModalProps) {
  const [step, setStep] = useState<Step>('config');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedShipping, setSelectedShipping] = useState<string>('cdek');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState<number | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoLoading, setPromoLoading] = useState(false);

  // Данные покупателя
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const scrollRef = useRef<HTMLDivElement>(null);

  // Блокировка прокрутки страницы при открытом модале
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Сброс состояния при закрытии
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep('config');
        setSelectedSize('');
        setSelectedShipping('cdek');
        setPromoCode('');
        setPromoApplied(null);
        setPromoError('');
        setFullName('');
        setPhone('');
        setAddress('');
        setErrors({});
        setIsSubmitting(false);
      }, 400);
    }
  }, [isOpen]);

  const shippingOption = SHIPPING_OPTIONS.find(s => s.id === selectedShipping)!;
  const shippingCost = shippingOption.price;
  const discount = promoApplied ? Math.round(PRODUCT_PRICE * promoApplied) : 0;
  const subtotal = PRODUCT_PRICE - discount;
  const total = subtotal + shippingCost;

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoLoading(true);
    setTimeout(() => {
      const upper = promoCode.toUpperCase().trim();
      if (PROMO_CODES[upper]) {
        setPromoApplied(PROMO_CODES[upper]);
        setPromoError('');
      } else {
        setPromoApplied(null);
        setPromoError('Неверный промокод. Попробуйте UMMAH10.');
      }
      setPromoLoading(false);
    }, 600);
  };

  const validateDetails = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().split(' ').length < 2) {
      errs.fullName = 'Пожалуйста, введите имя и фамилию полностью.';
    }
    if (!phone.trim() || phone.trim().length < 10) {
      errs.phone = 'Пожалуйста, введите корректный номер телефона.';
    }
    if (!address.trim() || address.trim().length < 10) {
      errs.address = 'Пожалуйста, введите полный адрес доставки.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleContinue = () => {
    if (!selectedSize) {
      setErrors({ size: 'Пожалуйста, выберите размер.' });
      return;
    }
    setErrors({});
    setStep('details');
    setTimeout(() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      `🕋 *ONE UMMAH — Новый заказ*`,
      ``,
      `👤 *Покупатель:* ${fullName}`,
      `📞 *Телефон:* ${phone}`,
      `📍 *Адрес доставки:* ${address}`,
      ``,
      `🛍 *Товар:* Zip Hoodie`,
      `📐 *Размер:* ${selectedSize}`,
      ``,
      `🚚 *Доставка:* ${shippingOption.name} (+${shippingCost.toLocaleString('ru-RU')} ₸)`,
      promoApplied ? `🎁 *Промокод:* ${promoCode.toUpperCase()} (−${discount.toLocaleString('ru-RU')} ₸)` : null,
      ``,
      `💰 *Сумма товара:* ${subtotal.toLocaleString('ru-RU')} ₸`,
      `📦 *Доставка:* ${shippingCost.toLocaleString('ru-RU')} ₸`,
      `✅ *ИТОГО к оплате:* ${total.toLocaleString('ru-RU')} ₸`,
      ``,
      `_Отправлено через официальный магазин ONE UMMAH_`,
    ]
      .filter(Boolean)
      .join('\n');
    return encodeURIComponent(lines);
  };

  const sendTelegramNotification = async () => {
    const message = [
      `🕋 ONE UMMAH — НОВЫЙ ЗАКАЗ`,
      ``,
      `Покупатель: ${fullName}`,
      `Телефон: ${phone}`,
      `Адрес: ${address}`,
      ``,
      `Товар: Zip Hoodie`,
      `Размер: ${selectedSize}`,
      ``,
      `Доставка: ${shippingOption.name} (+${shippingCost} ₸)`,
      promoApplied ? `Промокод: ${promoCode.toUpperCase()} (−${discount} ₸)` : null,
      ``,
      `Сумма товара: ${subtotal} ₸`,
      `Доставка: ${shippingCost} ₸`,
      `ИТОГО: ${total} ₸`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'HTML',
        }),
      });
    } catch (err) {
      // Тихая ошибка — WhatsApp откроется в любом случае
      console.error('Уведомление в Telegram не отправлено:', err);
    }
  };

  const handleSubmit = async () => {
    if (!validateDetails()) return;
    setIsSubmitting(true);

    // Отправка уведомления в Telegram в фоне
    sendTelegramNotification();

    // Небольшая задержка для UX, затем открытие WhatsApp
    await new Promise(r => setTimeout(r, 800));

    const waMessage = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

    window.open(waUrl, '_blank');
    setIsSubmitting(false);
    setStep('success');
  };

  const fmt = (n: number) => n.toLocaleString('ru-RU');

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Задний фон */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 z-50 modal-backdrop"
            style={{ background: 'rgba(0,0,0,0.6)' }}
          />

          {/* Панель модального окна */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: '100%', scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: '100%', scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-0 md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 w-full md:w-[720px] md:max-w-[95vw] bg-white md:rounded-2xl overflow-hidden"
            style={{
              maxHeight: '95dvh',
              boxShadow: '0 40px 120px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.06)',
            }}
          >
            {/* Кнопка закрытия */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <X size={16} className="text-black" />
            </button>

            <div ref={scrollRef} className="overflow-y-auto" style={{ maxHeight: '95dvh' }}>

              {/* ========== СОСТОЯНИЕ УСПЕХА ========== */}
              {step === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center text-center px-10 py-20 min-h-[420px]"
                >
                  <CheckCircle size={56} className="text-black mb-6" strokeWidth={1.5} />
                  <h3 className="font-display text-black mb-3" style={{ fontSize: '2rem', fontWeight: 800 }}>
                    Заказ оформлен
                  </h3>
                  <p className="font-body text-gray-400 text-sm mb-2" style={{ lineHeight: 1.8 }}>
                    Ваш WhatsApp открылся с полным описанием заказа.
                  </p>
                  <p className="font-body text-gray-400 text-sm mb-10" style={{ lineHeight: 1.8 }}>
                    Просто отправьте сообщение, чтобы завершить покупку.
                    Наша команда подтвердит заказ в течение 24 часов.
                  </p>
                  <button
                    onClick={onClose}
                    className="font-body text-sm text-gray-400 hover:text-black transition-colors underline underline-offset-4"
                  >
                    Закрыть это окно
                  </button>
                </motion.div>
              )}

              {/* ========== ШАГИ: НАСТРОЙКА + ДАННЫЕ ========== */}
              {step !== 'success' && (
                <>
                  {/* Краткое описание товара */}
                  <div className="flex items-start gap-5 px-7 pt-7 pb-5 border-b border-gray-100">
                    <div
                      className="flex-shrink-0 rounded-xl overflow-hidden bg-gray-100"
                      style={{ width: 80, height: 80 }}
                    >
                      <img
                        src="/image_83.png"
                        alt="ONE UMMAH Zip Hoodie"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="font-body text-xs tracking-widest uppercase text-gray-400 mb-0.5" style={{ letterSpacing: '0.2em' }}>
                        ONE UMMAH
                      </p>
                      <h3 className="font-display text-black font-bold" style={{ fontSize: '1.25rem', lineHeight: 1.2 }}>
                        Zip Hoodie
                      </h3>
                      <p className="font-body text-gray-400 text-xs mt-0.5">500 GSM · Фурнитура YKK · Премиальная вышивка</p>
                    </div>
                    <div className="text-right pt-1 flex-shrink-0">
                      <p className="font-display text-black font-bold" style={{ fontSize: '1.2rem' }}>
                        {fmt(PRODUCT_PRICE)} ₸
                      </p>
                    </div>
                  </div>

                  {/* Индикатор шага */}
                  <div className="flex px-7 pt-5 pb-0 gap-2">
                    {(['config', 'details'] as Step[]).map((s, i) => (
                      <div key={s} className="flex items-center gap-2">
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-body font-semibold transition-colors duration-300 ${
                            step === s || (s === 'config' && step === 'details')
                              ? 'bg-black text-white'
                              : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          {i + 1}
                        </div>
                        <span className={`font-body text-xs ${step === s ? 'text-black' : 'text-gray-400'}`}>
                          {s === 'config' ? 'Настройка' : 'Ваши данные'}
                        </span>
                        {i < 1 && <ChevronRight size={12} className="text-gray-300 ml-1" />}
                      </div>
                    ))}
                  </div>

                  {/* ========== ШАГ 1: НАСТРОЙКА ========== */}
                  <AnimatePresence mode="wait">
                    {step === 'config' && (
                      <motion.div
                        key="config"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="px-7 pt-6 pb-7 space-y-7"
                      >
                        {/* Выбор размера */}
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <label className="font-body text-sm font-semibold text-black">
                              Выберите размер
                            </label>
                            <button className="font-body text-xs text-gray-400 underline underline-offset-2 hover:text-black transition-colors">
                              Таблица размеров
                            </button>
                          </div>
                          <div className="grid grid-cols-4 gap-2.5">
                            {SIZES.map(size => (
                              <button
                                key={size}
                                onClick={() => { setSelectedSize(size); setErrors({}); }}
                                className={`size-btn font-body font-medium text-sm py-3.5 border transition-all duration-200 ${
                                  selectedSize === size
                                    ? 'selected border-black bg-black text-white'
                                    : 'border-gray-200 bg-white text-black hover:border-black'
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                          {errors.size && (
                            <p className="font-body text-red-500 text-xs mt-2">{errors.size}</p>
                          )}
                        </div>

                        {/* Способ доставки */}
                        <div>
                          <label className="font-body text-sm font-semibold text-black block mb-3">
                            Способ доставки
                          </label>
                          <div className="space-y-2.5">
                            {SHIPPING_OPTIONS.map(option => (
                              <label
                                key={option.id}
                                className={`shipping-option flex items-start gap-4 p-4 border cursor-pointer transition-all duration-200 ${
                                  selectedShipping === option.id
                                    ? 'border-black bg-gray-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="shipping"
                                  value={option.id}
                                  checked={selectedShipping === option.id}
                                  onChange={() => setSelectedShipping(option.id)}
                                  className="mt-0.5 accent-black"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className="text-lg">{option.icon}</span>
                                    <span className="font-body font-semibold text-sm text-black">{option.name}</span>
                                  </div>
                                  <p className="font-body text-xs text-gray-400 mt-0.5">{option.description}</p>
                                </div>
                                <span className="font-body font-semibold text-sm text-black flex-shrink-0">
                                  +{fmt(option.price)} ₸
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {/* Промокод */}
                        <div>
                          <label className="font-body text-sm font-semibold text-black block mb-3">
                            Промокод
                            <span className="font-body text-xs text-gray-400 font-normal ml-2">(необязательно)</span>
                          </label>
                          <div className="flex gap-2">
                            <div className="relative flex-1">
                              <Tag size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                              <input
                                type="text"
                                value={promoCode}
                                onChange={e => { setPromoCode(e.target.value.toUpperCase()); setPromoError(''); setPromoApplied(null); }}
                                placeholder="например, UMMAH10"
                                className="premium-input w-full border border-gray-200 pl-9 pr-3 py-3 font-body text-sm text-black placeholder-gray-300 transition-colors duration-200"
                                style={{ outline: 'none' }}
                                onFocus={e => (e.target.style.borderColor = '#000')}
                                onBlur={e => (e.target.style.borderColor = promoApplied ? '#000' : '#E5E7EB')}
                              />
                            </div>
                            <button
                              onClick={handleApplyPromo}
                              disabled={!promoCode.trim() || promoLoading}
                              className="font-body text-sm bg-black text-white px-5 disabled:opacity-40 hover:bg-gray-900 transition-colors duration-200"
                            >
                              {promoLoading ? <Loader size={14} className="animate-spin" /> : 'Применить'}
                            </button>
                          </div>
                          {promoError && (
                            <p className="font-body text-red-500 text-xs mt-1.5">{promoError}</p>
                          )}
                          {promoApplied && (
                            <p className="font-body text-green-600 text-xs mt-1.5 flex items-center gap-1">
                              <CheckCircle size={12} /> Промокод применён! Скидка {fmt(discount)} ₸
                            </p>
                          )}
                        </div>

                        {/* Разбивка цены */}
                        <div className="bg-gray-50 p-5 space-y-2.5">
                          <div className="flex justify-between font-body text-sm text-gray-500">
                            <span>Сумма товара (1× Zip Hoodie)</span>
                            <span>{fmt(PRODUCT_PRICE)} ₸</span>
                          </div>
                          {promoApplied && (
                            <div className="flex justify-between font-body text-sm text-green-600">
                              <span>Скидка по промокоду ({Math.round(promoApplied * 100)}%)</span>
                              <span>−{fmt(discount)} ₸</span>
                            </div>
                          )}
                          <div className="flex justify-between font-body text-sm text-gray-500">
                            <span>Доставка ({shippingOption.name})</span>
                            <span>+{fmt(shippingCost)} ₸</span>
                          </div>
                          <div className="border-t border-gray-200 pt-2.5 flex justify-between font-body font-bold text-black text-base">
                            <span>Итого</span>
                            <span>{fmt(total)} ₸</span>
                          </div>
                        </div>

                        {/* Кнопка «Продолжить» */}
                        <button
                          onClick={handleContinue}
                          className="w-full font-body bg-black text-white text-sm tracking-widest uppercase py-[18px] hover:bg-gray-900 transition-colors duration-200 flex items-center justify-center gap-2"
                          style={{ letterSpacing: '0.12em' }}
                        >
                          Продолжить
                          <ChevronRight size={16} />
                        </button>

                        <p className="font-body text-gray-400 text-xs text-center" style={{ lineHeight: 1.7 }}>
                          Оплата сейчас не требуется. Вы подтвердите всё через WhatsApp.
                        </p>
                      </motion.div>
                    )}

                    {/* ========== ШАГ 2: ДАННЫЕ ПОКУПАТЕЛЯ ========== */}
                    {step === 'details' && (
                      <motion.div
                        key="details"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                        className="px-7 pt-6 pb-7 space-y-6"
                      >
                        {/* Краткое резюме заказа */}
                        <div className="bg-gray-50 px-5 py-4 flex items-center justify-between">
                          <div className="font-body text-sm text-gray-600">
                            Zip Hoodie · Размер <span className="font-semibold text-black">{selectedSize}</span> · {shippingOption.name}
                          </div>
                          <button
                            onClick={() => setStep('config')}
                            className="font-body text-xs text-gray-400 underline hover:text-black transition-colors"
                          >
                            Изменить
                          </button>
                        </div>

                        {/* Поля ввода */}
                        <div className="space-y-4">
                          <div>
                            <label className="font-body text-xs font-semibold text-black uppercase tracking-widest block mb-2" style={{ letterSpacing: '0.1em' }}>
                              Имя и фамилия *
                            </label>
                            <input
                              type="text"
                              value={fullName}
                              onChange={e => { setFullName(e.target.value); setErrors(prev => ({ ...prev, fullName: '' })); }}
                              placeholder="например, Амир Сейткали"
                              className="w-full border border-gray-200 px-4 py-3 font-body text-sm text-black placeholder-gray-300 transition-colors duration-200"
                              style={{ outline: 'none' }}
                              onFocus={e => (e.target.style.borderColor = '#000')}
                              onBlur={e => (e.target.style.borderColor = errors.fullName ? '#ef4444' : '#E5E7EB')}
                            />
                            {errors.fullName && <p className="font-body text-red-500 text-xs mt-1">{errors.fullName}</p>}
                          </div>

                          <div>
                            <label className="font-body text-xs font-semibold text-black uppercase tracking-widest block mb-2" style={{ letterSpacing: '0.1em' }}>
                              Номер телефона *
                            </label>
                            <input
                              type="tel"
                              value={phone}
                              onChange={e => { setPhone(e.target.value); setErrors(prev => ({ ...prev, phone: '' })); }}
                              placeholder="+7 700 000 00 00"
                              className="w-full border border-gray-200 px-4 py-3 font-body text-sm text-black placeholder-gray-300 transition-colors duration-200"
                              style={{ outline: 'none' }}
                              onFocus={e => (e.target.style.borderColor = '#000')}
                              onBlur={e => (e.target.style.borderColor = errors.phone ? '#ef4444' : '#E5E7EB')}
                            />
                            {errors.phone && <p className="font-body text-red-500 text-xs mt-1">{errors.phone}</p>}
                          </div>

                          <div>
                            <label className="font-body text-xs font-semibold text-black uppercase tracking-widest block mb-2" style={{ letterSpacing: '0.1em' }}>
                              Адрес доставки *
                            </label>
                            <textarea
                              value={address}
                              onChange={e => { setAddress(e.target.value); setErrors(prev => ({ ...prev, address: '' })); }}
                              placeholder="Город, улица, дом, квартира, индекс"
                              rows={3}
                              className="w-full border border-gray-200 px-4 py-3 font-body text-sm text-black placeholder-gray-300 transition-colors duration-200 resize-none"
                              style={{ outline: 'none' }}
                              onFocus={e => (e.target.style.borderColor = '#000')}
                              onBlur={e => (e.target.style.borderColor = errors.address ? '#ef4444' : '#E5E7EB')}
                            />
                            {errors.address && <p className="font-body text-red-500 text-xs mt-1">{errors.address}</p>}
                          </div>
                        </div>

                        {/* Итоговая разбивка цены */}
                        <div className="bg-gray-50 p-5 space-y-2">
                          <div className="flex justify-between font-body text-sm text-gray-500">
                            <span>Zip Hoodie × 1</span>
                            <span>{fmt(subtotal)} ₸</span>
                          </div>
                          <div className="flex justify-between font-body text-sm text-gray-500">
                            <span>Доставка</span>
                            <span>+{fmt(shippingCost)} ₸</span>
                          </div>
                          {promoApplied && (
                            <div className="flex justify-between font-body text-sm text-green-600">
                              <span>Промокод ({promoCode})</span>
                              <span>−{fmt(discount)} ₸</span>
                            </div>
                          )}
                          <div className="border-t border-gray-200 pt-2 flex justify-between font-body font-bold text-black text-base">
                            <span>К оплате</span>
                            <span>{fmt(total)} ₸</span>
                          </div>
                        </div>

                        {/* Кнопка подтверждения через WhatsApp */}
                        <button
                          onClick={handleSubmit}
                          disabled={isSubmitting}
                          className="w-full font-body bg-[#25D366] text-white text-sm font-semibold tracking-wide uppercase py-[18px] hover:bg-[#1ebe59] transition-colors duration-200 flex items-center justify-center gap-3 disabled:opacity-60"
                          style={{ letterSpacing: '0.08em' }}
                        >
                          {isSubmitting ? (
                            <>
                              <Loader size={16} className="animate-spin" />
                              <span>Обработка…</span>
                            </>
                          ) : (
                            <>
                              {/* Иконка WhatsApp */}
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                              </svg>
                              Подтвердить заказ через WhatsApp
                            </>
                          )}
                        </button>

                        <p className="font-body text-gray-400 text-xs text-center" style={{ lineHeight: 1.7 }}>
                          Ваш WhatsApp откроется с готовым описанием заказа.
                          Наша команда подтвердит его в течение 24 часов.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
