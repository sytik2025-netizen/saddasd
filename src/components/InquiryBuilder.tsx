import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Send, Sparkles, User, Dumbbell, Shield, HelpCircle } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data';

export default function InquiryBuilder() {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('dolor');
  const [plan, setPlan] = useState('full');
  const [details, setDetails] = useState('');

  const goals = [
    { id: 'dolor', label: 'Dolor o Lesión Activa', desc: 'Lumbalgia, rodilla, tendón, etc.', emoji: '🤕' },
    { id: 'rehab', label: 'Readaptación Quirúrgica', desc: 'Recuperación post-operatoria', emoji: '🏥' },
    { id: 'rendimiento', label: 'Rendimiento y Fuerza', desc: 'Entrenar sin dolor, ganar fuerza', emoji: '💪' },
    { id: 'postura', label: 'Postura y Estabilidad', desc: 'Flexibilidad y control motor', emoji: '🧘' }
  ];

  const plans = [
    { id: 'basico', label: 'Plan Básico (4 sesiones/mes)', price: '$45.000' },
    { id: 'full', label: 'Plan Full Readaptación (8 sesiones/mes)', price: '$85.000' }
  ];

  // Dynamically generate the WhatsApp message
  const generateMessageText = () => {
    const goalText = goals.find(g => g.id === goal)?.label || 'Dolor';
    const planText = plans.find(p => p.id === plan)?.label || 'Plan Full';
    const namePart = name ? `Mi nombre es ${name}. ` : '';
    const detailsPart = details ? `\n\nDetalles de mi condición:\n"${details}"` : '';
    
    return `Hola Nico! Me interesa agendar una cotización personalizada. ${namePart}Quiero tratar o entrenar enfocado en: *${goalText}*, y mi interés principal es el *${planText}*.${detailsPart}\n\n¿Me podrías dar más información sobre las evaluaciones y disponibilidad? ¡Muchas gracias!`;
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(generateMessageText());
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="asesoria" className="relative bg-brand-dark py-24 md:py-32">
      <div className="absolute top-0 right-1/4 h-[350px] w-[350px] rounded-full bg-brand-volt/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 border-2 border-brand-volt bg-brand-volt/5 px-3 py-1.5 text-xs font-mono font-black text-brand-volt uppercase tracking-[0.15em] mb-4">
            <Sparkles className="h-3 w-3" />
            <span>PLANIFICADOR DE ASESORÍA</span>
          </div>
          <h2 className="text-4xl font-display font-black tracking-tighter text-white sm:text-5xl uppercase italic">
            PERSONALIZA TU COTIZACIÓN EN 1 MINUTO
          </h2>
          <p className="mt-4 text-sm sm:text-base text-brand-light-gray font-medium">
            Cuéntame qué necesitas y qué plan te interesa para que preparemos tu evaluación kinésica y plan de entrenamiento.
          </p>
        </div>

        {/* Interactive Form Box */}
        <div className="rounded-none border-t-4 border-l-4 border-brand-volt bg-brand-card p-6 md:p-10 shadow-2xl">
          <form onSubmit={handleSendWhatsApp} className="space-y-8">
            
            {/* Step 1: Name */}
            <div className="space-y-2">
              <label htmlFor="user-name" className="block text-xs font-black uppercase tracking-wider text-white">
                1. ¿Cómo te llamas?
              </label>
              <div className="relative rounded-none border-2 border-brand-gray bg-brand-dark focus-within:border-brand-volt transition-colors">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-brand-light-gray">
                  <User className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  id="user-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre y apellido"
                  required
                  className="block w-full border-0 bg-transparent py-4 pl-11 pr-4 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Step 2: Goal selector */}
            <div className="space-y-3">
              <label className="block text-xs font-black uppercase tracking-wider text-white">
                2. ¿Cuál es tu objetivo o motivo de consulta principal?
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {goals.map((item) => {
                  const isSelected = goal === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGoal(item.id)}
                      className={`flex items-start gap-3 rounded-none border-2 p-4 text-left transition-all duration-200 ${
                        isSelected
                          ? 'border-brand-volt bg-brand-volt/5 text-white'
                          : 'border-brand-gray bg-brand-dark text-brand-light-gray hover:border-brand-light-gray/40'
                      }`}
                    >
                      <span className="text-2xl mt-0.5 select-none">{item.emoji}</span>
                      <div>
                        <p className={`text-xs font-black uppercase tracking-wider ${isSelected ? 'text-brand-volt' : 'text-white'}`}>
                          {item.label}
                        </p>
                        <p className="text-xs text-brand-light-gray mt-1 font-medium">{item.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Plan Interest */}
            <div className="space-y-3">
              <label className="block text-xs font-black uppercase tracking-wider text-white">
                3. ¿Qué plan de sesiones se ajusta mejor a tu disponibilidad?
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {plans.map((p) => {
                  const isSelected = plan === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPlan(p.id)}
                      className={`flex justify-between items-center rounded-none border-2 p-4 text-left transition-all ${
                        isSelected
                          ? 'border-brand-volt bg-brand-volt/5 text-white'
                          : 'border-brand-gray bg-brand-dark text-brand-light-gray hover:border-brand-light-gray/40'
                      }`}
                    >
                      <div>
                        <p className={`text-xs font-black uppercase tracking-wider ${isSelected ? 'text-brand-volt' : 'text-white'}`}>
                          {p.label}
                        </p>
                        <p className="text-xs text-brand-light-gray mt-1 font-semibold">Precio sugerido: {p.price}/mes</p>
                      </div>
                      <div className={`h-4 w-4 rounded-none border-2 flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-brand-volt bg-brand-volt' : 'border-zinc-500'
                      }`}>
                        {isSelected && <div className="h-1.5 w-1.5 bg-brand-dark" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Details */}
            <div className="space-y-2">
              <label htmlFor="user-details" className="block text-xs font-black uppercase tracking-wider text-white">
                4. Cuéntame brevemente tu molestia o metas (Opcional)
              </label>
              <textarea
                id="user-details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Ej: Tengo dolor de hombro al hacer press militar hace 3 semanas, o me operé del LCA de rodilla..."
                className="block w-full rounded-none border-2 border-brand-gray bg-brand-dark p-4 text-sm text-white placeholder-zinc-500 focus:border-brand-volt focus:outline-none focus:ring-0 resize-none"
              />
            </div>

            {/* Live Message Preview Box */}
            <div className="rounded-none bg-brand-dark border-2 border-brand-gray p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-mono font-black text-brand-volt uppercase tracking-widest">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Vista Previa del Mensaje para Nico</span>
              </div>
              <div className="text-xs text-brand-light-gray bg-brand-gray/30 rounded-none p-3 font-mono border border-brand-gray/50 leading-relaxed whitespace-pre-line max-h-36 overflow-y-auto">
                {generateMessageText()}
              </div>
            </div>

            {/* Submit button */}
            <div className="pt-2">
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-none bg-brand-volt py-4.5 px-6 text-xs font-display font-black uppercase tracking-widest text-brand-dark hover:bg-brand-volt-dark transition-all duration-300 transform hover:scale-102"
              >
                <Send className="h-5 w-5 fill-brand-dark" />
                <span>Enviar Solicitud vía WhatsApp</span>
              </button>
              <p className="mt-3 text-center text-[10px] font-mono text-brand-light-gray font-bold uppercase tracking-wider leading-normal">
                Al hacer clic se abrirá una pestaña externa redirigiendo a WhatsApp. No procesamos tus datos en servidores externos.
              </p>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
