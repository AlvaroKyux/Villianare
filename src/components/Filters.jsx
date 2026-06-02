import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Compass, CurrencyDollar, Users, Funnel, ArrowClockwise } from '@phosphor-icons/react';

export default function Filters({ filters, onFilterChange, onResetFilters }) {
  const experiences = [
    { value: '', label: 'Todas las Experiencias' },
    { value: 'coastal', label: 'Costera' },
    { value: 'wellness', label: 'Bienestar' },
    { value: 'alpine', label: 'Alpina' },
    { value: 'safari', label: 'Safari' },
    { value: 'desert', label: 'Desierto' }
  ];

  const destinations = [
    { value: '', label: 'Todos los Destinos' },
    { value: 'Italia', label: 'Positano, Italia' },
    { value: 'Japón', label: 'Kioto, Japón' },
    { value: 'Maldivas', label: 'Atolón Baa, Maldivas' },
    { value: 'Suiza', label: 'Zermatt, Suiza' },
    { value: 'Tanzania', label: 'Serengeti, Tanzania' },
    { value: 'EE. UU.', label: 'Utah, EE. UU.' }
  ];

  const handlePriceChange = (e) => {
    onFilterChange('maxPrice', parseInt(e.target.value) || 12000);
  };

  return (
    <div id="destinations" className="w-full max-w-6xl mx-auto px-6 py-12 scroll-mt-24 z-10">
      
      {/* Eyebrow and Section Header */}
      <div className="text-center mb-10">
        <span className="rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-medium bg-gold/10 border border-gold/20 text-gold-400">
          Búsqueda Refinada
        </span>
        <h2 className="text-3xl md:text-4xl font-serif text-white mt-4 tracking-wide">
          Diseñe su Santuario
        </h2>
      </div>

      {/* Double-Bezel Filter Wrapper */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="bg-white/5 border border-white/10 rounded-[2rem] p-1.5 shadow-[0_15px_35px_rgba(0,0,0,0.4)]"
      >
        {/* Inner Core */}
        <div className="bg-obsidian-light/60 backdrop-blur-md rounded-[calc(2rem-0.375rem)] p-6 md:p-8 border border-white/5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            
            {/* Field: Destination */}
            <div className="flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold flex items-center gap-1.5 pl-1">
                <MapPin size={12} className="text-gold" />
                Destino
              </label>
              <div className="relative group">
                <select
                  value={filters.destination}
                  onChange={(e) => onFilterChange('destination', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 hover:border-gold/30 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none focus:border-gold/60 cursor-pointer appearance-none transition-colors font-serif"
                >
                  {destinations.map((d) => (
                    <option key={d.value} value={d.value} className="bg-obsidian-card text-gray-300">
                      {d.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 group-hover:text-gold transition-colors">
                  ▼
                </div>
              </div>
            </div>

            {/* Field: Experience */}
            <div className="flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold flex items-center gap-1.5 pl-1">
                <Compass size={12} className="text-gold" />
                Experiencia
              </label>
              <div className="relative group">
                <select
                  value={filters.experience}
                  onChange={(e) => onFilterChange('experience', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 hover:border-gold/30 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none focus:border-gold/60 cursor-pointer appearance-none transition-colors font-serif"
                >
                  {experiences.map((exp) => (
                    <option key={exp.value} value={exp.value} className="bg-obsidian-card text-gray-300">
                      {exp.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 group-hover:text-gold transition-colors">
                  ▼
                </div>
              </div>
            </div>

            {/* Field: Max Price */}
            <div className="flex flex-col gap-2.5">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold flex items-center gap-1.5">
                  <CurrencyDollar size={12} className="text-gold" />
                  Precio Máximo
                </label>
                <span className="font-mono text-xs text-gold font-medium">
                  {filters.maxPrice >= 12000 ? 'Cualquier precio' : `$${filters.maxPrice.toLocaleString()}`}
                </span>
              </div>
              <div className="px-1 py-1 flex items-center h-12">
                <input
                  type="range"
                  min="2000"
                  max="12000"
                  step="500"
                  value={filters.maxPrice}
                  onChange={handlePriceChange}
                  className="w-full accent-gold bg-white/10 h-1 rounded-lg appearance-none cursor-pointer focus:outline-none"
                />
              </div>
            </div>

            {/* Field: Guests */}
            <div className="flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold flex items-center gap-1.5 pl-1">
                <Users size={12} className="text-gold" />
                Huéspedes
              </label>
              <div className="relative group">
                <select
                  value={filters.guests}
                  onChange={(e) => onFilterChange('guests', parseInt(e.target.value) || 1)}
                  className="w-full bg-white/5 border border-white/10 hover:border-gold/30 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none focus:border-gold/60 cursor-pointer appearance-none transition-colors font-serif"
                >
                  <option value={1} className="bg-obsidian-card text-gray-300">1+ Huésped</option>
                  <option value={2} className="bg-obsidian-card text-gray-300">2+ Huéspedes</option>
                  <option value={4} className="bg-obsidian-card text-gray-300">4+ Huéspedes</option>
                  <option value={6} className="bg-obsidian-card text-gray-300">6+ Huéspedes</option>
                  <option value={8} className="bg-obsidian-card text-gray-300">8+ Huéspedes</option>
                  <option value={10} className="bg-obsidian-card text-gray-300">10+ Huéspedes</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 group-hover:text-gold transition-colors">
                  ▼
                </div>
              </div>
            </div>

          </div>

          {/* Reset Filters / Quick Details */}
          <div className="mt-6 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-[11px] font-sans text-gray-500 tracking-wide">
              Mostrando santuarios disponibles en tiempo real.
            </span>
            <button
              onClick={onResetFilters}
              className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-400 hover:text-gold transition-colors duration-300 py-1.5 px-3 rounded-lg hover:bg-white/5 cursor-pointer"
            >
              <ArrowClockwise size={12} />
              Restablecer Filtros
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
