import React from 'react';
import { motion } from 'motion/react';
import { Sparkle, Calendar, Suitcase } from '@phosphor-icons/react';

export default function Navbar({ bookingsCount, onToggleAssistant, activeSection, setActiveSection }) {
  const navItems = [
    { label: 'Destinos', id: 'destinations' },
    { label: 'Galería', id: 'gallery' },
    { label: 'Conserje', id: 'concierge' }
  ];

  const handleNavClick = (id) => {
    if (id === 'concierge') {
      onToggleAssistant();
    } else {
      setActiveSection(id);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
      className="fixed top-0 left-0 right-0 z-40 px-4 pointer-events-none"
    >
      <div className="mt-6 mx-auto w-max max-w-[95vw] rounded-full backdrop-blur-md bg-black/40 border border-white/10 px-4 md:px-6 py-2.5 md:py-3 flex items-center gap-6 md:gap-8 pointer-events-auto shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        {/* Brand Wordmark */}
        <a 
          href="#" 
          className="font-serif tracking-[0.25em] text-gold-400 font-semibold text-base md:text-lg transition-colors hover:text-gold-300"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          VILLIANARE
        </a>

        {/* Desktop Links */}
        <div className="hidden sm:flex items-center gap-6 text-xs uppercase tracking-[0.15em] font-medium text-gray-400">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`hover:text-gold transition-colors duration-300 relative py-1 cursor-pointer ${
                activeSection === item.id ? 'text-gold-400 font-medium' : ''
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div 
                  layoutId="activeDot"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-4 border-l border-white/10 pl-3 md:pl-4">
          {/* Bookings Count Indicator */}
          <div 
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-gray-300 relative group cursor-pointer"
            title="Reservas Solicitadas"
            onClick={() => {
              const gallery = document.getElementById('gallery');
              if (gallery) gallery.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <Suitcase size={14} className="text-gold-400 group-hover:scale-110 transition-transform" />
            <span className="font-mono text-[11px] font-semibold">{bookingsCount}</span>
            {bookingsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-accent animate-pulse" />
            )}
          </div>
 
          {/* AI Concierge Trigger */}
          <button
            onClick={onToggleAssistant}
            className="group relative flex items-center justify-center p-2 rounded-full bg-emerald-deep/40 hover:bg-emerald-deep/80 border border-emerald-accent/20 hover:border-emerald-accent/40 text-emerald-accent transition-all duration-300 cursor-pointer shadow-[0_0_10px_rgba(16,185,129,0.1)] active:scale-95"
            aria-label="Alternar Conserje IA"
          >
            <Sparkle size={16} className="group-hover:rotate-12 transition-transform duration-300" />
            <span className="sr-only">Conserje IA</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
