import React from 'react';
import { motion } from 'motion/react';
import { Activity, Dumbbell, BrainCircuit, Quote } from 'lucide-react';
import { PILLARS } from '../data';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity: Activity,
  Dumbbell: Dumbbell,
  BrainCircuit: BrainCircuit,
};

export default function PhilosophySection() {
  return (
    <section id="filosofia" className="relative bg-brand-gray/10 py-24 md:py-32">
      {/* Visual background details */}
      <div className="absolute top-10 left-10 h-[300px] w-[300px] rounded-full bg-brand-volt/5 blur-[120px] pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Quote / Headline */}
        <div className="mx-auto max-w-3xl text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-6 text-brand-volt/40"
          >
            <Quote className="h-12 w-12 rotate-180" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-display font-black tracking-tighter text-white sm:text-5xl uppercase italic"
          >
            "No se trata solo de apagar el dolor, sino de <span className="text-brand-volt">reconstruir</span> cómo te mueves."
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-brand-light-gray leading-snug font-medium"
          >
            Mi enfoque combina la ciencia de la **Kinesiología** con la intensidad del **Coaching y Entrenamiento deportivo**. 
            Educamos tu movimiento, readaptamos los tejidos con ejercicio terapéutico activo y programamos de forma inteligente para que vuelvas a tu deporte más fuerte que antes.
          </motion.p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const Icon = iconMap[pillar.iconName] || Activity;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative flex flex-col justify-between rounded-none border border-brand-gray bg-brand-card p-8 border-l-4 border-l-brand-volt hover:border-brand-volt transition-all duration-300 shadow-xl"
              >
                <div>
                  {/* Icon wrapper */}
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-none bg-brand-gray text-brand-volt group-hover:bg-brand-volt group-hover:text-brand-dark transition-all duration-300">
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Pillar title */}
                  <h3 className="mt-6 text-lg font-display font-black uppercase tracking-tight text-white group-hover:text-brand-volt transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Pillar description */}
                  <p className="mt-4 text-xs leading-relaxed text-brand-light-gray font-medium">
                    {pillar.description}
                  </p>
                </div>

                {/* Arrow indicator */}
                <div className="mt-8 flex items-center gap-1.5 text-xs font-mono font-black text-brand-volt tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>SABER MÁS</span>
                  <span>→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mini About Bio Section */}
        <div className="mt-24 rounded-none border-t-4 border-l-4 border-brand-volt bg-brand-card p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
            
            {/* Bio stats */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start space-y-4">
              <div className="h-16 w-16 relative overflow-hidden border border-brand-volt bg-brand-dark flex items-center justify-center">
                <img 
                  src="/src/assets/images/app_logo_1782430542349.jpg" 
                  alt="Kinenico Reyes Logo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter contrast-[1.1]"
                />
              </div>
              <div>
                <h4 className="text-xl font-display font-black text-white text-center md:text-left uppercase italic">Nicolás Reyes</h4>
                <p className="text-xs font-mono text-brand-volt font-black uppercase tracking-widest text-center md:text-left">Kinesiólogo & Coach</p>
              </div>
              <div className="flex gap-4 border-t border-brand-gray pt-4 w-full justify-center md:justify-start">
                <div>
                  <p className="text-2xl font-display font-black text-white">100%</p>
                  <p className="text-[10px] font-mono text-brand-light-gray font-bold uppercase tracking-wider">Personalizado</p>
                </div>
                <div className="border-l border-brand-gray pl-4">
                  <p className="text-2xl font-display font-black text-white">Activo</p>
                  <p className="text-[10px] font-mono text-brand-light-gray font-bold uppercase tracking-wider">Sin Reposo</p>
                </div>
              </div>
            </div>

            {/* Bio text */}
            <div className="md:col-span-8">
              <p className="text-sm sm:text-base text-brand-light-gray leading-relaxed font-medium text-center md:text-left">
                Hola, soy Nicolás Reyes. Trabajo en <a href="https://underground_performance.cl" target="_blank" rel="noopener noreferrer" className="text-brand-volt hover:underline font-black">underground_performance.cl</a>, donde mi misión profesional no es solo darte masajes o aplicarte máquinas de corriente pasivas. 
                Creo en la <strong className="text-white">rehabilitación activa basada en evidencia</strong>. 
                Diseño programas donde tú eres el protagonista de tu recuperación: usando bandas elásticas, kettlebells, barras olímpicas y corrección de la biomecánica corporal. 
                Estaremos juntos en cada paso, desde que te cuesta agacharte hasta que rompas tus marcas personales de forma segura.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
