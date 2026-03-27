import { useState } from 'react';
import Hero from './components/Hero';
import Details from './components/Details';
import GalleryStrip from './components/GalleryStrip';
import Manifesto from './components/Manifesto';
import OrderCTA from './components/OrderCTA';
import Footer from './components/Footer';
import Modal from './components/Modal';
import StickyBar from './components/StickyBar';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="relative w-full overflow-x-hidden bg-white">
      {/* Sticky nav bar */}
      <StickyBar onOrderClick={openModal} />

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={closeModal} />

      {/* 1. Hero */}
      <Hero onOrderClick={openModal} />

      {/* 2. Details — Show Don't Tell */}
      <Details />

      {/* 2b. Gallery Strip */}
      <GalleryStrip />

      {/* 3. Manifesto + Brand Values */}
      <Manifesto />

      {/* 4. Order CTA */}
      <OrderCTA onOrderClick={openModal} />

      {/* 5. Footer */}
      <Footer onOrderClick={openModal} />
    </div>
  );
}
