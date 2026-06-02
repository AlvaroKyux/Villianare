import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, FileText, CheckCircle, Bed, Bathtub, Ruler, ArrowRight, Star } from '@phosphor-icons/react';

export default function DetailModal({ property, onClose, onBook }) {
  if (!property) return null;

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Mock multi-images using different zooms/croppings of the main image
  const slides = [
    { url: property.image, label: 'Exterior Principal' },
    { url: property.image, label: 'Interior Exclusivo' },
    { url: property.image, label: 'Detalle de Lujo' },
  ];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    
    // Quick validation
    if (!checkIn || !checkOut) {
      alert('Por favor, seleccione las fechas de entrada y salida.');
      return;
    }
    if (new Date(checkIn) >= new Date(checkOut)) {
      alert('La fecha de salida debe ser posterior a la fecha de entrada.');
      return;
    }

    const bookingData = {
      id: Date.now().toString(),
      propertyId: property.id,
      propertyName: property.name,
      propertyImage: property.image,
      checkIn,
      checkOut,
      guests,
      specialRequests,
      status: 'Pendiente de aprobación',
      requestDate: new Date().toLocaleDateString(),
      totalPrice: calculateTotal(checkIn, checkOut, property.price)
    };

    onBook(bookingData);
    setIsSubmitted(true);
  };

  const calculateTotal = (inDate, outDate, rate) => {
    if (!inDate || !outDate) return 0;
    const start = new Date(inDate);
    const end = new Date(outDate);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights * rate : rate;
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto"
      >
        {/* Click outside to close (overlay wrapper) */}
        <div className="absolute inset-0 cursor-default" onClick={onClose} />

        {/* Modal Double-Bezel Card */}
        <motion.div
          initial={{ scale: 0.95, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 30, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="relative max-w-5xl w-full bg-white/5 border border-white/10 rounded-[2.5rem] p-1.5 shadow-[0_25px_50px_rgba(0,0,0,0.8)] z-10 my-8 overflow-hidden pointer-events-auto"
        >
          {/* Inner Core */}
          <div className="bg-obsidian-light rounded-[calc(2.5rem-0.375rem)] border border-white/5 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Left Column: Image Slider Showcase (5 cols) */}
              <div className="lg:col-span-6 relative h-[300px] sm:h-[400px] lg:h-auto min-h-[450px] bg-black flex flex-col justify-between">
                
                {/* Main Slide Image */}
                <div className="absolute inset-0">
                  <img 
                    src={slides[currentSlide].url} 
                    alt={property.name} 
                    className={`w-full h-full object-cover object-center transition-all duration-700 ${
                      currentSlide === 0 ? 'scale-100' : currentSlide === 1 ? 'scale-110 saturate-[1.1]' : 'scale-105 contrast-[1.05]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
                </div>

                {/* Top Overlay details */}
                <div className="relative z-10 p-6 flex justify-between items-start">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-gold-400">
                      {property.location}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif text-white mt-1">
                      {property.name}
                    </h2>
                  </div>
                  
                  {/* Close button for Mobile/Tablet */}
                  <button 
                    onClick={onClose}
                    className="p-2 rounded-full bg-black/40 border border-white/15 text-gray-400 hover:text-white hover:bg-black/60 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Bottom Slider Navigation */}
                <div className="relative z-10 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex gap-2 mb-4 justify-center">
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          currentSlide === i ? 'w-8 bg-gold' : 'w-2 bg-white/30 hover:bg-white/50'
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-gray-400">
                      {slides[currentSlide].label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Details & Booking Form (6 cols) */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col gap-6 max-h-[90vh] lg:max-h-[750px] overflow-y-auto custom-scrollbar border-t lg:border-t-0 lg:border-l border-white/10">
                
                {/* Close Button Desktop (Sticky-like top right) */}
                <div className="hidden lg:flex justify-end -mt-4 -mr-4">
                  <button 
                    onClick={onClose}
                    className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/15 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.div 
                      key="form"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex flex-col gap-6"
                    >
                      {/* Rating & Type */}
                      <div className="flex justify-between items-center">
                        <span className="rounded-full px-2.5 py-0.5 text-[9px] uppercase tracking-widest bg-white/5 border border-white/10 text-gray-400 font-semibold">
                          {property.type === 'Hotel' ? 'Hotel' : 'Villa'} de Élite
                        </span>
                        <div className="flex items-center gap-1 text-gold text-xs font-mono font-semibold">
                          <Star size={12} weight="fill" />
                          <span>Calificación {property.rating.toFixed(2)}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-2">El Santuario</h4>
                        <p className="text-gray-300 text-sm leading-relaxed font-light font-sans">
                          {property.description}
                        </p>
                      </div>

                      {/* Specs Icons Grid */}
                      <div className="grid grid-cols-3 gap-3 border-y border-white/5 py-4 my-2">
                        <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                          <Bed size={18} className="text-gold mb-1" />
                          <span className="text-[10px] text-gray-500 uppercase tracking-widest">Habitaciones</span>
                          <span className="text-sm font-semibold text-white font-mono mt-0.5">{property.bedrooms}</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                          <Bathtub size={18} className="text-gold mb-1" />
                          <span className="text-[10px] text-gray-500 uppercase tracking-widest">Baños</span>
                          <span className="text-sm font-semibold text-white font-mono mt-0.5">{property.bathrooms}</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                          <Ruler size={18} className="text-gold mb-1" />
                          <span className="text-[10px] text-gray-500 uppercase tracking-widest">Tamaño</span>
                          <span className="text-xs font-semibold text-white font-mono mt-0.5">{property.sizeSqFt.toLocaleString()} sq ft</span>
                        </div>
                      </div>

                      {/* Amenities Grid */}
                      <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-3">Servicios Premium</h4>
                        <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
                          {property.amenities.map((amenity, i) => (
                            <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-deep/20 border border-emerald-accent/5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-accent" />
                              <span className="font-light">{amenity}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Booking Request Form */}
                      <form onSubmit={handleBookingSubmit} className="mt-4 pt-6 border-t border-white/10 flex flex-col gap-4">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-xs uppercase tracking-widest text-white font-semibold flex items-center gap-2">
                            <Calendar size={14} className="text-gold" />
                            Solicitar Reserva
                          </h4>
                          <span className="text-xs font-mono text-gray-400">
                            Tarifa: <strong className="text-gold">${property.price.toLocaleString()}</strong> / noche
                          </span>
                        </div>

                        {/* Dates row */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold pl-1">Entrada</label>
                            <input
                              type="date"
                              required
                              value={checkIn}
                              onChange={(e) => setCheckIn(e.target.value)}
                              className="bg-white/5 border border-white/10 focus:border-gold/60 rounded-xl px-3 py-2.5 text-xs text-gray-300 focus:outline-none transition-colors font-mono"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold pl-1">Salida</label>
                            <input
                              type="date"
                              required
                              value={checkOut}
                              onChange={(e) => setCheckOut(e.target.value)}
                              className="bg-white/5 border border-white/10 focus:border-gold/60 rounded-xl px-3 py-2.5 text-xs text-gray-300 focus:outline-none transition-colors font-mono"
                            />
                          </div>
                        </div>

                        {/* Guests selection */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold pl-1 flex justify-between">
                            <span>Número de Huéspedes</span>
                            <span className="text-gray-500">Máx: {property.guestsMax}</span>
                          </label>
                          <div className="relative group">
                            <select
                              value={guests}
                              onChange={(e) => setGuests(parseInt(e.target.value))}
                              className="w-full bg-white/5 border border-white/10 focus:border-gold/60 rounded-xl px-4 py-2.5 text-xs text-gray-300 focus:outline-none appearance-none cursor-pointer font-mono"
                            >
                              {Array.from({ length: property.guestsMax }, (_, i) => i + 1).map((n) => (
                                <option key={n} value={n} className="bg-obsidian text-gray-300">
                                  {n} {n === 1 ? 'Huésped' : 'Huéspedes'}
                                </option>
                              ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-[10px]">
                              ▼
                            </div>
                          </div>
                        </div>

                        {/* Special requests */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold pl-1 flex items-center gap-1.5">
                            <FileText size={12} className="text-gold" />
                            Solicitudes Especiales (Opcional)
                          </label>
                          <textarea
                            rows="2"
                            value={specialRequests}
                            onChange={(e) => setSpecialRequests(e.target.value)}
                            placeholder="Ej. Traslado en helicóptero, menú de cena privado, vinos selectos..."
                            className="bg-white/5 border border-white/10 focus:border-gold/60 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none transition-colors font-sans resize-none"
                          />
                        </div>

                        {/* Submit Button */}
                        <button
                          type="submit"
                          className="group w-full mt-2 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-black font-semibold rounded-full text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer active:scale-98 shadow-md"
                        >
                          <span>Solicitar Reserva</span>
                          <ArrowRight size={14} weight="bold" className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="w-16 h-16 rounded-full bg-emerald-deep flex items-center justify-center text-emerald-accent border border-emerald-accent/30 mb-6"
                      >
                        <CheckCircle size={36} weight="fill" />
                      </motion.div>

                      <h3 className="text-2xl font-serif text-white tracking-wide mb-2">Solicitud Transmitida</h3>
                      <p className="text-gray-400 text-xs max-w-sm font-sans mb-8 leading-relaxed">
                        Su solicitud de reserva y transporte privado ha sido registrada. Nuestro equipo de conserjería confirmará sus itinerarios a la brevedad.
                      </p>

                      {/* Request Summary Card */}
                      <div className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 mb-8 text-left text-xs flex flex-col gap-2.5 font-mono">
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-gray-500">Santuario</span>
                          <span className="text-white font-serif">{property.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Fechas</span>
                          <span className="text-gray-300">{checkIn} al {checkOut}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Huéspedes</span>
                          <span className="text-gray-300">{guests}</span>
                        </div>
                        <div className="flex justify-between border-t border-white/5 pt-2 mt-1">
                          <span className="text-gray-500">Total Estimado</span>
                          <span className="text-gold font-semibold">${calculateTotal(checkIn, checkOut, property.price).toLocaleString()}</span>
                        </div>
                      </div>

                      <button
                        onClick={onClose}
                        className="px-6 py-2.5 border border-white/10 hover:border-gold/30 hover:bg-white/5 text-xs text-gray-300 hover:text-white rounded-full font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Volver a la Galería
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
