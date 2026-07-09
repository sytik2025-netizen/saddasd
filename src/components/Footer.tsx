import React from 'react';
import { Instagram, MessageCircle, HeartPulse, ArrowUp } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent('Hola Nico, me interesa agendar una asesoría de kinesiología y entrenamiento. ¿Me podrías dar más información?');
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="border-t border-brand-gray bg-brand-dark py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Main Footer layout */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-brand-gray">
          
          {/* Logo & Slogan */}
          <div className="space-y-3">
            <a href="#inicio" className="flex items-center gap-3 text-lg font-display font-black tracking-tighter select-none">
              <div className="relative w-8 h-8 overflow-hidden border border-brand-volt bg-brand-dark flex items-center justify-center">
                <img 
                  src="/src/assets/images/app_logo_1782430542349.jpg" 
                  alt="Kinenico Reyes Logo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter contrast-[1.1]"
                />
              </div>
              <span>
                KINENICO <span className="text-brand-volt font-black">REYES</span>
              </span>
            </a>
            <p className="text-xs text-brand-light-gray max-w-sm font-medium">
              Tratamiento integral, readaptación de lesiones y entrenamiento funcional enfocado en potenciar tu rendimiento físico.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-bold uppercase tracking-wider text-brand-light-gray">
            <a href="#inicio" className="hover:text-brand-volt transition-colors">Inicio</a>
            <a href="#filosofia" className="hover:text-brand-volt transition-colors">Filosofía</a>
            <a href="#comunidad" className="hover:text-brand-volt transition-colors">Comunidad</a>
            <a href="#planes" className="hover:text-brand-volt transition-colors">Planes y Precios</a>
            <a href="#asesoria" className="hover:text-brand-volt transition-colors">Planificador</a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/kinenico.reyes"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Kinenico Reyes"
              className="flex h-10 w-10 items-center justify-center rounded-none bg-brand-gray text-brand-light-gray hover:bg-brand-volt hover:text-brand-dark transition-all"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <button
              onClick={handleWhatsAppClick}
              aria-label="Contactar por WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-none bg-brand-gray text-brand-light-gray hover:bg-brand-volt hover:text-brand-dark transition-all"
            >
              <MessageCircle className="h-5 w-5" />
            </button>
            <button
              onClick={handleScrollToTop}
              aria-label="Volver arriba"
              className="flex h-10 w-10 items-center justify-center rounded-none bg-brand-gray text-brand-light-gray hover:bg-brand-volt hover:text-brand-dark transition-all"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </div>

        </div>

        {/* Lower footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 text-[11px] font-mono text-brand-light-gray uppercase tracking-wider">
          <p>© {currentYear} Kinenico Reyes. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <span>Kinesiología Deportiva</span>
            <span>•</span>
            <span>Coaching Físico</span>
            <span>•</span>
            <span>Readaptación</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
