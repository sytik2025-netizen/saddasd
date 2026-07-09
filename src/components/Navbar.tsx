import React, { useState } from 'react';
import { Menu, X, MessageCircle, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WHATSAPP_PHONE } from '../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Filosofía', href: '#filosofia' },
    { name: 'Comunidad', href: '#comunidad' },
    { name: 'Planes', href: '#planes' },
    { name: 'Asesoría', href: '#asesoria' },
  ];

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent('Hola Nico, me interesa agendar una asesoría de kinesiología y entrenamiento. ¿Me podrías dar más información?');
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <header id="nav-header" className="sticky top-0 z-50 w-full border-b border-brand-gray bg-brand-dark/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 text-xl font-display font-black tracking-tighter select-none">
          <div className="relative w-10 h-10 overflow-hidden border border-brand-volt bg-brand-dark flex items-center justify-center">
            <img 
              src="/src/assets/images/app_logo_1782430542349.jpg" 
              alt="Kinenico Reyes Logo" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter contrast-[1.1]"
            />
          </div>
          <span className="hidden sm:inline-block">
            KINENICO <span className="text-brand-volt font-black">REYES</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-brand-light-gray hover:text-white transition-all hover:text-brand-volt"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <button
            onClick={handleWhatsAppClick}
            className="group flex items-center gap-2 bg-brand-volt px-6 py-3 text-xs font-display font-black uppercase tracking-wider text-brand-dark hover:bg-brand-volt-dark transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <MessageCircle className="h-4 w-4 fill-brand-dark" />
            <span>Asesoría Directa</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-brand-light-gray hover:bg-brand-gray hover:text-white focus:outline-none"
            aria-controls="mobile-menu"
            aria-expanded="false"
          >
            <span className="sr-only">Abrir menú</span>
            {isOpen ? <X className="block h-6 w-6" aria-hidden="true" /> : <Menu className="block h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-brand-gray bg-brand-dark"
            id="mobile-menu"
          >
            <div className="space-y-1 px-4 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-xs font-black uppercase tracking-widest text-brand-light-gray hover:bg-brand-gray hover:text-white"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-brand-gray">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleWhatsAppClick();
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-brand-volt py-3 text-xs font-display font-black uppercase tracking-widest text-brand-dark hover:bg-brand-volt-dark"
                >
                  <MessageCircle className="h-5 w-5 fill-brand-dark" />
                  <span>Asesoría Directa (WhatsApp)</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
