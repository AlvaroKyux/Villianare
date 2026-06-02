import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ShieldCheck, Compass } from '@phosphor-icons/react';
import heroImage from '../assets/hero.png';

export default function Hero({ onExploreClick, onConciergeClick }) {
  // Animation variants for staggered load
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, filter: 'blur(4px)' },
    visible: { 
      y: 0, 
      opacity: 1, 
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.32, 0.72, 0, 1] } 
    }
  };

  return (
    <section className="relative min-h-[90dvh] flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-[10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-emerald-deep/20 blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Side: Copy & Actions (7 columns on desktop) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center items-start text-left"
        >
          {/* Eyebrow Pill */}
          <motion.div 
            variants={itemVariants}
            className="mb-6 rounded-full px-3.5 py-1 text-[10px] uppercase tracking-[0.25em] font-medium bg-emerald-deep/40 border border-emerald-accent/20 text-emerald-accent flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-accent animate-pulse" />
            Colección de Santuarios Exclusivos
          </motion.div>

          {/* Massive Display H1 */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-serif text-white font-normal leading-[1.08] tracking-tight mb-6 max-w-2xl"
          >
            Santuarios inigualables. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-100 font-medium italic">
              Para unos pocos elegidos.
            </span>
          </motion.h1>

          {/* Under 20 Words Subtext */}
          <motion.p 
            variants={itemVariants}
            className="text-gray-400 font-sans leading-relaxed text-base md:text-lg mb-10 max-w-lg tracking-wide font-light"
          >
            Un portafolio global curado de propiedades privadas, gestionadas con absoluta discreción y atención de conserjería personalizada.
          </motion.p>

          {/* Custom Island CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            {/* Primary Action Button using "Button-in-Button" Island Architecture */}
            <button
              onClick={onExploreClick}
              className="group flex items-center justify-between pl-6 pr-2.5 py-2.5 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-black font-semibold rounded-full text-sm tracking-wider uppercase transition-all duration-300 cursor-pointer active:scale-[0.98] shadow-[0_4px_20px_rgba(212,175,55,0.25)]"
            >
              <span>Explorar Propiedades</span>
              <span className="w-8 h-8 rounded-full bg-black/10 ml-4 flex items-center justify-center transition-all duration-300 group-hover:bg-black/20 group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
                <ArrowUpRight size={14} weight="bold" className="text-black" />
              </span>
            </button>

            {/* Secondary Action */}
            <button
              onClick={onConciergeClick}
              className="group flex items-center justify-center gap-2 px-6 py-3.5 border border-white/10 hover:border-emerald-accent/30 hover:bg-emerald-deep/10 text-gray-300 hover:text-white rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer active:scale-[0.98]"
            >
              <span>Consultar Conserje</span>
              <Compass size={14} className="text-emerald-accent group-hover:rotate-45 transition-transform duration-500" />
            </button>
          </motion.div>

          {/* Micro Trust Indicators */}
          <motion.div 
            variants={itemVariants}
            className="mt-12 pt-8 border-t border-white/5 flex items-center gap-8 text-[11px] uppercase tracking-widest text-gray-500 font-medium"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-gold-500" />
              <span>Propiedades 100% Verificadas</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
            <div>
              <span>Est. 2026</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Hero Image Container in Double-Bezel frame (5 columns) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1], delay: 0.4 }}
          className="lg:col-span-5 w-full flex justify-center lg:justify-end"
        >
          {/* Double-Bezel Frame */}
          <div className="w-full max-w-md lg:max-w-none bg-white/5 border border-white/10 rounded-[2rem] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative group">
            
            {/* Glow backing */}
            <div className="absolute inset-0 bg-gold-900/10 rounded-[2rem] blur-2xl group-hover:bg-gold-900/20 transition-all duration-700 -z-10" />

            {/* Inner Core */}
            <div className="overflow-hidden rounded-[calc(2rem-0.5rem)] relative aspect-[4/5] bg-obsidian border border-white/5">
              
              {/* Image itself */}
              <img 
                src={heroImage} 
                alt="Villianare Luxury Sanctuary" 
                className="w-full h-full object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-[1200ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
              />

              {/* Dynamic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-gold-400 mb-1">Santuario Destacado</span>
                <h3 className="text-xl text-white font-serif tracking-wide leading-tight">Villa Aurelia, Positano</h3>
                <p className="text-xs text-gray-400 mt-1 font-mono">Desde $4,500 / noche</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
