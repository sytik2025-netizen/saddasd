import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Heart, MessageCircle, X, Sparkles, AlertCircle, MessageSquare, Play } from 'lucide-react';
import { GALLERY_ITEMS, WHATSAPP_PHONE } from '../data';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const handleWhatsAppInquiry = (item: GalleryItem) => {
    const text = encodeURIComponent(`Hola Nico, vi el post sobre "${item.title}" (${item.category}) y me gustaría cotizar una asesoría o saber si ese tipo de entrenamiento me sirve para mi caso. ¡Gracias!`);
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="comunidad" className="relative bg-brand-dark py-24 md:py-32">
      {/* Decorative details */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-brand-volt/5 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Title & Instagram Follow Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 border-2 border-brand-volt bg-brand-volt/5 px-3 py-1.5 text-xs font-mono font-black text-brand-volt mb-4 uppercase tracking-[0.15em]">
              <Sparkles className="h-3 w-3" />
              <span>CASOS DE ÉXITO & COMUNIDAD</span>
            </div>
            <h2 className="text-4xl font-display font-black tracking-tighter text-white sm:text-5xl uppercase italic">
              EDUCACIÓN, CONTROL & MOVIMIENTO
            </h2>
            <p className="mt-4 text-sm sm:text-base text-brand-light-gray max-w-xl font-medium">
              Visualiza parte de nuestro trabajo diario: desde técnicas de terapia manual kinésica hasta progresiones con cargas pesadas y ejercicios de estabilidad avanzada.
            </p>
          </div>

          <div>
            <a
              href="https://instagram.com/kinenico.reyes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border-2 border-brand-volt bg-brand-volt/5 px-6 py-3.5 text-xs font-display font-black uppercase tracking-widest text-brand-volt hover:bg-brand-volt hover:text-brand-dark transition-all duration-300"
            >
              <Instagram className="h-5 w-5" />
              <span>Sigue el movimiento en @kinenico.reyes</span>
            </a>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setActiveItem(item)}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-none border border-brand-gray bg-brand-card shadow-lg"
            >
              {/* Photo or looping Video preview */}
              {item.type === 'video' && item.videoUrl ? (
                <div className="absolute inset-0 w-full h-full">
                  <video
                    src={item.videoUrl}
                    poster={item.imageUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover filter grayscale contrast-[1.1] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
                  />
                  <div className="absolute bottom-4 right-4 bg-brand-dark/90 border border-brand-volt text-brand-volt px-2 py-0.5 text-[9px] font-mono font-black uppercase tracking-wider flex items-center gap-1 z-10">
                    <Play className="h-2 w-2 fill-brand-volt" />
                    <span>{item.duration || 'VIDEO'}</span>
                  </div>
                </div>
              ) : (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover filter grayscale contrast-[1.1] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
                />
              )}

              {/* Tag Category overlay (Always visible top-left) */}
              <div className="absolute top-4 left-4 z-10 rounded-none bg-brand-dark border border-brand-volt px-2.5 py-1 text-xs font-mono font-black text-brand-volt uppercase tracking-wider">
                {item.category}
              </div>

              {/* Hover overlay with engagement stats */}
              <div className="absolute inset-0 bg-brand-dark/80 opacity-0 group-hover:opacity-100 flex flex-col justify-between p-6 transition-all duration-300">
                <div className="flex justify-end gap-3 text-sm font-semibold text-white">
                  <div className="flex items-center gap-1">
                    <Heart className="h-4 w-4 text-rose-500 fill-rose-500" />
                    <span>{item.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4 text-brand-volt" />
                    <span>{item.comments}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-display font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs font-mono text-brand-volt uppercase tracking-wider flex items-center gap-1">
                    <span>Ver Técnica</span>
                    <span>→</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox / Post Modal Detail */}
        <AnimatePresence>
          {activeItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveItem(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="relative z-10 w-full max-w-4xl overflow-hidden rounded-none border-t-4 border-l-4 border-brand-volt bg-brand-card shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 z-25 rounded-none bg-brand-dark border border-brand-gray p-2 text-white hover:text-brand-volt transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Visual Left side */}
                  <div className="relative aspect-square md:aspect-auto md:h-[500px] bg-black flex items-center justify-center">
                    {activeItem.type === 'video' && activeItem.videoUrl ? (
                      <video
                        src={activeItem.videoUrl}
                        poster={activeItem.imageUrl}
                        autoPlay
                        loop
                        controls
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={activeItem.imageUrl}
                        alt={activeItem.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    )}
                    <div className="absolute top-4 left-4 rounded-none bg-brand-dark border border-brand-volt px-3 py-1.5 text-xs font-mono font-black text-brand-volt uppercase tracking-wider z-10">
                      {activeItem.category}
                    </div>
                  </div>

                  {/* Context Right side */}
                  <div className="flex flex-col justify-between p-8 md:p-10 h-full">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-none bg-brand-volt flex items-center justify-center font-display font-black text-black border border-brand-volt/20">
                          NR
                        </div>
                        <div>
                          <p className="text-sm font-display font-black text-white uppercase italic">Nico Reyes</p>
                          <p className="text-xs text-brand-light-gray font-mono font-bold uppercase tracking-wider">@kinenico.reyes</p>
                        </div>
                      </div>

                      <h3 className="text-2xl font-display font-black text-white leading-snug uppercase italic">
                        {activeItem.title}
                      </h3>

                      <div className="rounded-none bg-brand-gray/40 border-l-4 border-l-brand-volt border-brand-gray/60 p-4 space-y-3">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="h-5 w-5 text-brand-volt shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-mono font-black text-brand-volt uppercase tracking-wider">Detalle del Ejercicio</p>
                            <p className="text-xs text-brand-light-gray mt-1 leading-relaxed font-medium">
                              {activeItem.category === 'Estabilidad' && 'Movilización y activación neuromuscular. Se enfoca en el control motor y la readaptación propioceptiva del miembro inferior para prevenir recaídas de esguinces o dolores patelofemorales.'}
                              {activeItem.category === 'Fuerza' && 'Transferencia de fuerza y empuje coordinado. El swing activa glúteos e isquiotibiales con cargas controladas, estimulando la regeneración del tendón y la potencia de la cadena posterior.'}
                              {activeItem.category === 'Rehabilitación' && 'Terapia manual instrumental y evaluación activa. Buscamos devolver la flexión dorsal y el deslizamiento articular natural del tobillo antes de someterlo a cargas dinámicas pesadas.'}
                              {activeItem.category === 'Rendimiento' && 'Elongación excéntrica y movilidad dinámica. El aumento controlado del rango de movimiento acorta los tiempos de recuperación muscular y optimiza la palanca biomecánica al correr.'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-brand-gray mt-8 space-y-4">
                      <button
                        onClick={() => handleWhatsAppInquiry(activeItem)}
                        className="flex w-full items-center justify-center gap-2 rounded-none bg-brand-volt py-3.5 px-4 text-xs font-display font-black uppercase tracking-widest text-brand-dark hover:bg-brand-volt-dark transition-all"
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span>Preguntar por esta Técnica</span>
                      </button>
                      <p className="text-center text-[11px] font-mono text-brand-light-gray font-bold uppercase tracking-wider">
                        Se abrirá WhatsApp con una pregunta directa sobre este post.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
