import React from 'react';
import { motion } from 'motion/react';
import { Check, X, Shield, ArrowRight, Star, HeartPulse } from 'lucide-react';
import { PLANS, WHATSAPP_PHONE } from '../data';
import { Plan } from '../types';

export default function PricingSection() {
  const handlePlanQuote = (plan: Plan) => {
    const text = encodeURIComponent(`Hola Nico, me interesa agendar una cotización para el ${plan.name}. ¿Me podrías dar más información?`);
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="planes" className="relative bg-brand-gray/10 py-24 md:py-32">
      {/* Background glow behind plans */}
      <div className="absolute right-10 top-1/4 h-[300px] w-[300px] rounded-full bg-brand-volt/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-10 bottom-10 h-[300px] w-[300px] rounded-full bg-brand-volt/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <div className="inline-flex items-center gap-2 border-2 border-brand-volt bg-brand-volt/5 px-3 py-1.5 text-xs font-mono font-black text-brand-volt mb-4 uppercase tracking-[0.15em]">
            <HeartPulse className="h-3 w-3" />
            <span>PLANES DE TRATAMIENTO & ENTRENAMIENTO</span>
          </div>
          <h2 className="text-4xl font-display font-black tracking-tighter text-white sm:text-5xl uppercase italic">
            INVRIERTE EN TU SALUD & RENDIMIENTO
          </h2>
          <p className="mt-4 text-sm sm:text-base text-brand-light-gray font-medium">
            Escoge la modalidad de readaptación que mejor se ajuste a tus objetivos actuales o grado de lesión. Ambas opciones están guiadas personalmente por Nico Reyes.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {PLANS.map((plan, idx) => {
            const isFull = plan.id === 'full';
            const isDomiciliaria = plan.id === 'domiciliaria';
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative flex flex-col justify-between rounded-none border p-8 md:p-10 shadow-2xl transition-all duration-300 ${
                  isFull 
                    ? 'border-brand-volt bg-brand-card border-l-8 border-l-brand-volt' 
                    : isDomiciliaria
                    ? 'border-zinc-700 bg-brand-card border-l-4 border-l-cyan-500 hover:border-zinc-600'
                    : 'border-brand-gray bg-brand-card/75 border-l-4 border-l-brand-light-gray/40 hover:border-brand-light-gray/40'
                }`}
              >
                {/* Popularity Badge */}
                {plan.isPopular && (
                  <div className="absolute -top-4 right-8 inline-flex items-center gap-1.5 rounded-none bg-brand-volt px-4 py-1.5 text-xs font-display font-black uppercase tracking-wider text-brand-dark">
                    <Star className="h-3.5 w-3.5 fill-brand-dark" />
                    <span>RECOMENDADO / ALTO RENDIMIENTO</span>
                  </div>
                )}
                
                {/* Special Tag for Home Care */}
                {isDomiciliaria && (
                  <div className="absolute -top-4 right-8 inline-flex items-center gap-1.5 rounded-none bg-cyan-500 px-4 py-1.5 text-xs font-display font-black uppercase tracking-wider text-brand-dark">
                    <HeartPulse className="h-3.5 w-3.5 fill-brand-dark" />
                    <span>SERVICIO PREMIUM A DOMICILIO</span>
                  </div>
                )}

                <div>
                  {/* Plan Name & Tagline */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-black text-white uppercase tracking-tight italic">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-brand-light-gray leading-snug font-bold uppercase tracking-wide">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mt-6 flex items-baseline gap-1.5 border-b border-brand-gray pb-6">
                    <span className="text-4xl font-display font-black text-white">
                      {plan.price}
                    </span>
                    <span className="text-xs font-mono text-brand-light-gray font-black uppercase tracking-widest">
                      {plan.priceDetail}
                    </span>
                  </div>

                  {/* Features List */}
                  <ul className="mt-8 space-y-4">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm">
                        {feature.included ? (
                          <Check className="h-5 w-5 text-brand-volt shrink-0 mt-0.5" />
                        ) : (
                          <X className="h-5 w-5 text-zinc-600 shrink-0 mt-0.5" />
                        )}
                        <span className={feature.included ? 'text-zinc-200 font-medium' : 'text-zinc-500 line-through'}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-8 pt-6 border-t border-brand-gray">
                  <button
                    onClick={() => handlePlanQuote(plan)}
                    className={`group flex w-full items-center justify-center gap-2 rounded-none py-4 text-xs font-display font-black uppercase tracking-widest transition-all duration-300 transform hover:scale-102 ${
                      isFull 
                        ? 'bg-brand-volt text-brand-dark hover:bg-brand-volt-dark shadow-xl shadow-brand-volt/10' 
                        : isDomiciliaria
                        ? 'border border-cyan-500/50 bg-cyan-950/20 text-cyan-400 hover:bg-cyan-500 hover:text-black hover:border-cyan-500'
                        : 'border border-brand-gray bg-brand-gray/30 text-white hover:bg-brand-gray'
                    }`}
                  >
                    <span>{plan.buttonText}</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <p className="mt-3 text-center text-[10px] font-mono text-brand-light-gray font-bold uppercase tracking-wider">
                    Presiona para abrir WhatsApp con un mensaje pre-configurado.
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantees bar */}
        <div className="mt-16 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-brand-gray pt-10 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-brand-volt shrink-0" />
            <div>
              <p className="text-sm font-black uppercase tracking-wider text-white">Sin Ataduras ni Contratos Forzosos</p>
              <p className="text-xs text-brand-light-gray font-medium">Cancela o pausa tu tratamiento cuando desees según tu progreso físico.</p>
            </div>
          </div>
          <div className="text-[11px] font-mono font-black text-brand-volt uppercase tracking-wider border-2 border-brand-volt bg-brand-volt/5 px-4 py-2 rounded-none">
            Evaluación Kinésica Inicial Incluida en ambos planes
          </div>
        </div>

      </div>
    </section>
  );
}
