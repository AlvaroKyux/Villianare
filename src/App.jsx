import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Filters from './components/Filters';
import Gallery from './components/Gallery';
import DetailModal from './components/DetailModal';
import AIAssistant from './components/AIAssistant';
import accommodations from './data/accommodations';
import { Calendar, Trash, Hourglass, Suitcase, MapPin } from '@phosphor-icons/react';

function App() {
  // Global States
  const [filters, setFilters] = useState({
    destination: '',
    experience: '',
    maxPrice: 12000,
    guests: 1
  });
  
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('destinations');
  
  // Bookings list synced from Local Storage
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('villianare_bookings');
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  // Save bookings to local storage when state changes
  useEffect(() => {
    localStorage.setItem('villianare_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const galleryElement = document.getElementById('gallery');
      const destinationsElement = document.getElementById('destinations');
      const itinerariesElement = document.getElementById('itineraries');
      
      const scrollPos = window.scrollY + 200;

      if (itinerariesElement && scrollPos >= itinerariesElement.offsetTop) {
        setActiveSection('itineraries');
      } else if (galleryElement && scrollPos >= galleryElement.offsetTop) {
        setActiveSection('gallery');
      } else if (destinationsElement && scrollPos >= destinationsElement.offsetTop) {
        setActiveSection('destinations');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter Handler
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const handleResetFilters = () => {
    setFilters({
      destination: '',
      experience: '',
      maxPrice: 12000,
      guests: 1
    });
  };

  // Add a new booking request
  const handleAddBooking = (bookingData) => {
    setBookings((prev) => [bookingData, ...prev]);
  };

  // Cancel a booking request
  const handleCancelBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  // Filtered accommodations computed in real-time
  const filteredAccommodations = accommodations.filter((property) => {
    // Destination filter
    if (filters.destination && !property.location.includes(filters.destination)) {
      return false;
    }
    // Experience filter
    if (filters.experience && property.experience !== filters.experience) {
      return false;
    }
    // Max price filter
    if (filters.maxPrice < 12000 && property.price > filters.maxPrice) {
      return false;
    }
    // Guests filter
    if (property.guestsMax < filters.guests) {
      return false;
    }
    return true;
  });

  const scrollToIntro = () => {
    const filtersElem = document.getElementById('destinations');
    if (filtersElem) filtersElem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-[100dvh] bg-obsidian text-gray-100 flex flex-col relative select-none overflow-x-hidden font-sans">
      
      {/* Film-grain texture overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.015] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Floating Glowing Orbs (Ambient Background) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-emerald-deep/25 blur-[150px]" />
        <div className="absolute top-[45%] right-[-20%] w-[70vw] h-[70vw] rounded-full bg-gold-900/10 blur-[180px]" />
        <div className="absolute bottom-[-10%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-emerald-deep/15 blur-[150px]" />
      </div>

      {/* Navbar Component */}
      <Navbar 
        bookingsCount={bookings.length} 
        onToggleAssistant={() => setIsAssistantOpen(!isAssistantOpen)} 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Hero Component */}
      <Hero 
        onExploreClick={scrollToIntro} 
        onConciergeClick={() => setIsAssistantOpen(true)} 
      />

      {/* Main Content Area */}
      <main className="relative z-10 w-full flex-1 flex flex-col items-center">
        
        {/* Filters Section */}
        <Filters 
          filters={filters} 
          onFilterChange={handleFilterChange} 
          onResetFilters={handleResetFilters} 
        />

        {/* Gallery Bento Grid Section */}
        <Gallery 
          properties={filteredAccommodations} 
          onSelectProperty={(property) => setSelectedProperty(property)} 
        />

        {/* Custom Requested Itineraries Section */}
        {bookings.length > 0 && (
          <section id="itineraries" className="w-full max-w-7xl mx-auto px-6 py-20 border-t border-white/5 scroll-mt-24">
            <div className="mb-10 text-center md:text-left">
              <span className="rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-medium bg-gold/10 border border-gold/20 text-gold-400">
                Su Selección
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-white mt-4 tracking-wide">
                Itinerarios Solicitados
              </h2>
              <p className="text-xs text-gray-500 mt-2 font-light">
                Nuestro conserje privado está revisando la disponibilidad de los siguientes santuarios.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookings.map((booking) => (
                <div 
                  key={booking.id}
                  className="bg-white/5 border border-white/10 rounded-[2rem] p-1.5 hover:border-gold/20 transition-all duration-300"
                >
                  <div className="bg-obsidian-light rounded-[calc(2rem-0.375rem)] border border-white/5 overflow-hidden p-5 flex flex-col justify-between h-full gap-4">
                    {/* Booking Card Header */}
                    <div className="flex gap-4 items-center">
                      <img 
                        src={booking.propertyImage} 
                        alt={booking.propertyName} 
                        className="w-16 h-16 rounded-xl object-cover bg-black border border-white/10"
                      />
                      <div className="min-w-0">
                        <h4 className="font-serif text-white text-base truncate">{booking.propertyName}</h4>
                        <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1 mt-0.5">
                          <MapPin size={10} className="text-gold" />
                          Solicitado el {booking.requestDate}
                        </span>
                      </div>
                    </div>

                    {/* Booking Card Details */}
                    <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col gap-2 font-mono text-[11px] text-gray-300">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Fechas</span>
                        <span>{booking.checkIn} al {booking.checkOut}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Huéspedes</span>
                        <span>{booking.guests} {booking.guests === 1 ? 'Huésped' : 'Huéspedes'}</span>
                      </div>
                      <div className="flex justify-between border-t border-white/5 pt-1.5 mt-0.5">
                        <span className="text-gray-500">Costo Est.</span>
                        <span className="text-gold font-semibold">${booking.totalPrice.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Booking Card Footer Action */}
                    <div className="flex items-center justify-between pt-1 border-t border-white/5 mt-1">
                      <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider text-emerald-accent font-semibold bg-emerald-deep/40 px-2.5 py-1 rounded-full border border-emerald-accent/20">
                        <Hourglass size={10} className="animate-spin" />
                        Pendiente de Aprobación
                      </span>
                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        className="p-2 rounded-full hover:bg-red-500/10 text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Cancelar Solicitud de Reserva"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 border-t border-white/5 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-mono">
        <p>© 2026 Villianare. Todos los derechos reservados. Lujo curado.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold transition-colors">Privacidad</a>
          <a href="#" className="hover:text-gold transition-colors">Términos de Discreción</a>
          <a href="#" className="hover:text-gold transition-colors">Conserjería</a>
        </div>
      </footer>

      {/* Detail Modal Overlay */}
      {selectedProperty && (
        <DetailModal 
          property={selectedProperty} 
          onClose={() => setSelectedProperty(null)} 
          onBook={handleAddBooking}
        />
      )}

      {/* AI Assistant Side Drawer */}
      <AIAssistant 
        isOpen={isAssistantOpen} 
        onClose={() => setIsAssistantOpen(false)} 
        onSelectProperty={(property) => {
          setSelectedProperty(property);
          setIsAssistantOpen(false); // Close drawer to highlight modal
        }}
      />

    </div>
  );
}

export default App;
