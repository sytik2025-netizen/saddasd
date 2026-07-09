import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Shield, Trophy, Activity } from 'lucide-react';
import { HERO_IMAGE_PATH, WHATSAPP_PHONE } from '../data';

export default function HeroSection() {
  const handleStartConsultation = () => {
    // Scroll smoothly to the interactive asesoría/pricing builder section
    const element = document.getElementById('asesoria');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Fallback direct WhatsApp
      const text = encodeURIComponent('Hola Nico, me interesa agendar una asesoría de kinesiología y entrenamiento. ¿Me podrías dar más información?');
      window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${text}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="inicio" className="relative overflow-hidden bg-brand-dark pt-12 pb-24 md:pt-20 md:pb-32">
      {/* Decorative background grid and glow */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1f1f22_1px,transparent_1px),linear-gradient(to_bottom,#1f1f22_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
      <div className="absolute top-0 right-1/4 h-[350px] w-[350px] rounded-full bg-brand-volt/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 h-[250px] w-[250px] rounded-full bg-brand-volt/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Text Content */}
          <div className="flex flex-col space-y-6 lg:col-span-6">
            
            {/* Tag / Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex max-w-fit items-center gap-2 border-2 border-brand-volt bg-brand-volt/5 px-4 py-1.5 text-xs font-mono text-brand-volt uppercase tracking-[0.2em] font-black"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>MÉTODO KINESIOLOGÍA + ENTRENAMIENTO</span>
            </motion.div>

            {/* Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-5xl font-display font-black leading-[0.95] tracking-tighter text-white sm:text-6xl lg:text-7xl italic uppercase"
            >
              LA MOVILIDAD ES LA <span className="text-brand-volt">CLAVE</span>.<br />
              POTENCIA TU <span className="text-brand-volt">RENDIMIENTO</span>.
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-brand-light-gray leading-snug max-w-xl font-medium"
            >
              Sesiones personalizadas de kinesiología y coaching integral para dejar atrás el dolor, rehabilitarte activamente y alcanzar tu mejor versión física.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={handleStartConsultation}
                className="group flex items-center justify-center gap-2 bg-brand-volt px-8 py-4.5 text-sm font-display font-black uppercase tracking-widest text-brand-dark hover:bg-brand-volt-dark transition-all duration-300 transform hover:scale-105"
              >
                <span>Iniciar Asesoría</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#filosofia"
                className="flex items-center justify-center gap-2 border border-brand-light-gray/20 bg-brand-gray/30 px-8 py-4.5 text-xs font-display font-black uppercase tracking-widest text-white hover:bg-brand-gray transition-all"
              >
                Conocer Enfoque
              </a>
            </motion.div>

            {/* Value Highlights */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-4 border-t border-brand-gray pt-8 mt-4"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-brand-volt font-semibold">
                  <Shield className="h-4 w-4" />
                  <span className="text-xs font-mono uppercase tracking-wider">Seguro</span>
                </div>
                <p className="text-xs text-brand-light-gray">Rehabilitación guiada por Kinesiólogo</p>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-brand-volt font-semibold">
                  <Activity className="h-4 w-4" />
                  <span className="text-xs font-mono uppercase tracking-wider">Activo</span>
                </div>
                <p className="text-xs text-brand-light-gray">Entrenamiento basado en el movimiento</p>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-brand-volt font-semibold">
                  <Trophy className="h-4 w-4" />
                  <span className="text-xs font-mono uppercase tracking-wider">Elite</span>
                </div>
                <p className="text-xs text-brand-light-gray">Orientado a readaptar tu rendimiento</p>
              </div>
            </motion.div>

          </div>

          {/* Interactive Image Frame */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:col-span-6 flex justify-center"
          >
            {/* Main Visual Frame */}
            <div className="relative w-full max-w-lg lg:max-w-none aspect-[16/10] sm:aspect-[4/3] md:aspect-[16/11] rounded-none overflow-hidden border-2 border-brand-light-gray/20 bg-brand-card shadow-2xl">
              <img 
                src={HERO_IMAGE_PATH} 
                alt="Nico Reyes coaching an athlete on active rehabilitation and movement"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center filter grayscale contrast-[1.15] hover:grayscale-0 transition-all duration-700 ease-in-out"
              />
              
              {/* Overlay styling for visual premium depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 bg-brand-volt/5 mix-blend-color pointer-events-none" />

              {/* Float badge inside image */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-none bg-brand-dark border-2 border-brand-volt p-4">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-volt opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-brand-volt"></span>
                  </span>
                  <div>
                    <p className="text-xs font-mono text-brand-volt font-black uppercase tracking-widest">@kinenico.reyes</p>
                    <p className="text-[11px] text-brand-light-gray font-bold uppercase tracking-wider">Rehabilitación & Readaptación</p>
                  </div>
                </div>
                <div className="hidden sm:flex rounded-none bg-brand-volt text-black px-2 py-1 text-[10px] font-mono font-black uppercase">
                  LIVE SESSION
                </div>
              </div>
            </div>

            {/* Glowing borders */}
            <div className="absolute -inset-1.5 rounded-none border-2 border-brand-volt/20 pointer-events-none filter blur-sm -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
