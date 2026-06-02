import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Bed, Bathtub, Users, Star } from '@phosphor-icons/react';

export default function Gallery({ properties, onSelectProperty }) {
  // Bento grid layout column spans based on index (cycles every 6 items)
  const getColSpan = (index) => {
    const pattern = [
      'col-span-12 md:col-span-8', // Card 1
      'col-span-12 md:col-span-4', // Card 2
      'col-span-12 md:col-span-6', // Card 3
      'col-span-12 md:col-span-6', // Card 4
      'col-span-12 md:col-span-4', // Card 5
      'col-span-12 md:col-span-8', // Card 6
    ];
    return pattern[index % pattern.length];
  };

  const experienceMap = {
    coastal: 'Costera',
    wellness: 'Bienestar',
    alpine: 'Alpina',
    safari: 'Safari',
    desert: 'Desierto'
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.32, 0.72, 0, 1] }
    }
  };

  return (
    <section id="gallery" className="w-full max-w-7xl mx-auto px-6 py-20 scroll-mt-24 z-10">
      
      {/* Dynamic Results Count */}
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-medium bg-emerald-deep/40 border border-emerald-accent/20 text-emerald-accent">
            Colección Curada
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white mt-4 tracking-wide">
            Alojamientos de Élite
          </h2>
        </div>
        <p className="text-xs uppercase tracking-widest text-gray-500 font-mono">
          {properties.length} {properties.length === 1 ? 'Santuario Disponible' : 'Santuarios Disponibles'}
        </p>
      </div>

      {/* Grid container */}
      {properties.length === 0 ? (
        <div className="w-full text-center py-20 border border-white/5 bg-white/5 rounded-[2rem] backdrop-blur-md">
          <p className="text-gray-400 font-serif text-lg">No se encontraron santuarios que coincidan.</p>
          <p className="text-gray-500 text-xs mt-2">Intente ampliar los filtros o consulte al Conserje para recibir recomendaciones.</p>
        </div>
      ) : (
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8"
        >
          {properties.map((property, index) => {
            const colSpan = getColSpan(index);
            return (
              <motion.div
                key={property.id}
                variants={cardVariants}
                onClick={() => onSelectProperty(property)}
                className={`${colSpan} cursor-pointer group`}
              >
                {/* Double Bezel Outer Shell */}
                <div className="h-full bg-white/5 border border-white/10 rounded-[2rem] p-2 hover:border-gold/30 hover:shadow-[0_15px_30px_rgba(0,0,0,0.6)] active:scale-[0.99] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] relative overflow-hidden flex flex-col">
                  
                  {/* Glow backing effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  {/* Inner Core */}
                  <div className="relative overflow-hidden rounded-[calc(2rem-0.5rem)] flex-1 min-h-[320px] bg-obsidian-light border border-white/5 flex flex-col justify-end">
                    
                    {/* Background Image with Zoom */}
                    <div className="absolute inset-0 z-0">
                      <img 
                        src={property.image} 
                        alt={property.name} 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1200ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
                      />
                      {/* Deep cinematic gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
                    </div>

                    {/* Top Right Badges */}
                    <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                      <span className="backdrop-blur-md bg-black/40 border border-white/10 px-2.5 py-1 rounded-full text-[9px] uppercase tracking-widest text-gray-300 font-semibold">
                        {experienceMap[property.experience] || property.experience}
                      </span>
                      <div className="backdrop-blur-md bg-black/40 border border-white/10 px-2 py-0.5 rounded-full flex items-center gap-1 text-[10px] text-gold font-semibold font-mono">
                        <Star size={10} weight="fill" />
                        {property.rating.toFixed(2)}
                      </div>
                    </div>

                    {/* Bottom Info Content */}
                    <div className="relative z-20 p-6 md:p-8 flex flex-col gap-4">
                      
                      {/* Title & Price Header */}
                      <div className="flex justify-between items-end gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-gold-400 font-semibold mb-1">
                            {property.location}
                          </p>
                          <h3 className="text-xl md:text-2xl font-serif text-white leading-tight font-medium">
                            {property.name}
                          </h3>
                        </div>

                        {/* Custom Price Badge */}
                        <div className="flex flex-col items-end shrink-0">
                          <span className="text-[9px] uppercase tracking-widest text-gray-400 font-mono">Desde</span>
                          <span className="text-gold-300 font-mono font-semibold text-lg">
                            ${property.price.toLocaleString()}
                          </span>
                          <span className="text-[9px] text-gray-500 font-mono">/ noche</span>
                        </div>
                      </div>

                      {/* Specs and Arrow Action */}
                      <div className="flex justify-between items-center pt-4 border-t border-white/10">
                        {/* Specs grid */}
                        <div className="flex items-center gap-4 text-xs text-gray-400 font-mono">
                          <div className="flex items-center gap-1.5" title={`${property.bedrooms} Habitaciones`}>
                            <Bed size={14} className="text-gold" />
                            <span>{property.bedrooms}Hab</span>
                          </div>
                          <div className="flex items-center gap-1.5" title={`${property.bathrooms} Baños`}>
                            <Bathtub size={14} className="text-gold" />
                            <span>{property.bathrooms}Bañ</span>
                          </div>
                          <div className="flex items-center gap-1.5" title={`Máx. ${property.guestsMax} Huéspedes`}>
                            <Users size={14} className="text-gold" />
                            <span>{property.guestsMax}H</span>
                          </div>
                        </div>

                        {/* Kinetic Arrow Button */}
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/10 group-hover:bg-gold-500 group-hover:border-gold-500 group-hover:text-black transition-all duration-300">
                          <ArrowUpRight 
                            size={16} 
                            weight="bold" 
                            className="transform group-hover:rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                          />
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </section>
  );
}
