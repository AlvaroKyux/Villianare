import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, PaperPlaneRight, Sparkle, MapPin, CurrencyDollar, Calendar } from '@phosphor-icons/react';
import accommodations from '../data/accommodations';

export default function AIAssistant({ isOpen, onClose, onSelectProperty }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Suggested Prompts
  const quickPrompts = [
    "Villa de playa en Maldivas con piscina privada",
    "Retiro sereno en Kioto para una pareja",
    "Chalet alpino en Suiza por menos de $9,000",
    "Lodge de safari con vista al río"
  ];

  // Initialize Chat History from Local Storage
  useEffect(() => {
    const savedChat = localStorage.getItem('villianare_chat_history');
    if (savedChat) {
      setMessages(JSON.parse(savedChat));
    } else {
      // Default Welcome Message
      const welcome = [
        {
          id: 'welcome',
          sender: 'assistant',
          text: "Saludos. Soy su Conserje de IA personal de Villianare. Comparta sus aspiraciones de viaje conmigo, ya sea que busque un santuario en los acantilados de Positano, un tranquilo onsen en Kioto o un helipuerto privado en Zermatt. Diseñaré la escapada perfecta para usted.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          recommendations: []
        }
      ];
      setMessages(welcome);
      localStorage.setItem('villianare_chat_history', JSON.stringify(welcome));
    }
  }, []);

  // Sync to Local Storage on message updates
  const updateMessages = (newMsgs) => {
    setMessages(newMsgs);
    localStorage.setItem('villianare_chat_history', JSON.stringify(newMsgs));
  };

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  // Submit User Message
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    handleSendMessage(inputValue.trim());
    setInputValue('');
  };

  const handleSendMessage = (text) => {
    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [...messages, userMsg];
    updateMessages(updated);
    setIsTyping(true);

    // Simulate concierge parsing and responding
    setTimeout(() => {
      const response = parseRequestAndRespond(text);
      const assistantMsg = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendations: response.recommendations
      };
      updateMessages([...updated, assistantMsg]);
      setIsTyping(false);
    }, 1200);
  };

  // Keyword Heuristics Engine
  const parseRequestAndRespond = (queryText) => {
    const query = queryText.toLowerCase();
    let matched = [...accommodations];
    let filtersTriggered = [];

    // 1. Destination checks
    if (query.includes('italy') || query.includes('italia') || query.includes('positano') || query.includes('amalfi') || query.includes('aurelia')) {
      matched = matched.filter(p => p.id === 'villa-aurelia');
      filtersTriggered.push("Costa Amalfitana");
    } else if (query.includes('japan') || query.includes('japón') || query.includes('japon') || query.includes('kyoto') || query.includes('kioto') || query.includes('amanemu')) {
      matched = matched.filter(p => p.id === 'amanemu-sanctuary');
      filtersTriggered.push("Kioto");
    } else if (query.includes('maldives') || query.includes('maldivas') || query.includes('baa') || query.includes('soneva') || query.includes('ocean') || query.includes('océano') || query.includes('oceano') || query.includes('beach') || query.includes('playa')) {
      matched = matched.filter(p => p.id === 'soneva-aqua-pavilion');
      filtersTriggered.push("Maldivas");
    } else if (query.includes('swiss') || query.includes('suiza') || query.includes('switzerland') || query.includes('zermatt') || query.includes('chalet') || query.includes('alps') || query.includes('alpes') || query.includes('matterhorn')) {
      matched = matched.filter(p => p.id === 'chalet-summit-crest');
      filtersTriggered.push("Zermatt");
    } else if (query.includes('safari') || query.includes('africa') || query.includes('áfrica') || query.includes('tanzania') || query.includes('serengeti') || query.includes('mara')) {
      matched = matched.filter(p => p.id === 'singita-mara-lodge');
      filtersTriggered.push("Tanzania");
    } else if (query.includes('utah') || query.includes('desert') || query.includes('desierto') || query.includes('canyon') || query.includes('cañón') || query.includes('canon') || query.includes('mesa') || query.includes('america') || query.includes('américa') || query.includes('usa') || query.includes('eeuu') || query.includes('ee.uu.')) {
      matched = matched.filter(p => p.id === 'canyon-mesa');
      filtersTriggered.push("Utah");
    }

    // 2. Budget checks (extract numbers)
    const budgetMatch = query.match(/(?:menos de|bajo|bajo de|max|maximo|máximo|presupuesto de|under|below|less than|budget of)\s*(?:\$)?\s*(\d+[\d,]*)/);
    if (budgetMatch) {
      const budgetAmount = parseInt(budgetMatch[1].replace(/,/g, ''));
      matched = matched.filter(p => p.price <= budgetAmount);
      filtersTriggered.push(`Presupuesto menor a $${budgetAmount.toLocaleString()}`);
    }

    // 3. Guest count checks
    const guestMatch = query.match(/(\d+)\s*(?:guest|people|person|member|adult|huésped|huesped|persona|miembro|adulto)/);
    if (guestMatch) {
      const guestNum = parseInt(guestMatch[1]);
      matched = matched.filter(p => p.guestsMax >= guestNum);
      filtersTriggered.push(`Capacidad de ${guestNum} huéspedes`);
    } else if (query.includes('couple') || query.includes('pareja') || query.includes('honeymoon') || query.includes('luna de miel')) {
      matched = matched.filter(p => p.guestsMax >= 2);
      filtersTriggered.push("Capacidad romántica");
    } else if (query.includes('family') || query.includes('familia') || query.includes('group') || query.includes('grupo')) {
      matched = matched.filter(p => p.guestsMax >= 6);
      filtersTriggered.push("Gran capacidad");
    }

    // 4. Amenity checks
    if (query.includes('pool') || query.includes('piscina') || query.includes('alberca') || query.includes('slide') || query.includes('tobogán') || query.includes('tobogan') || query.includes('plunge')) {
      matched = matched.filter(p => p.amenities.some(a => a.toLowerCase().includes('pool') || a.toLowerCase().includes('piscina') || a.toLowerCase().includes('alberca') || a.toLowerCase().includes('slide') || a.toLowerCase().includes('tobogán') || a.toLowerCase().includes('tobogan')));
      filtersTriggered.push("Piscina Privada");
    }
    if (query.includes('chef') || query.includes('cocinero') || query.includes('dining') || query.includes('cena') || query.includes('comida') || query.includes('food')) {
      matched = matched.filter(p => p.amenities.some(a => a.toLowerCase().includes('chef') || a.toLowerCase().includes('cocinero') || a.toLowerCase().includes('dining') || a.toLowerCase().includes('cena') || a.toLowerCase().includes('comida')));
      filtersTriggered.push("Chef Privado");
    }
    if (query.includes('yacht') || query.includes('yate') || query.includes('boat') || query.includes('barco')) {
      matched = matched.filter(p => p.amenities.some(a => a.toLowerCase().includes('yacht') || a.toLowerCase().includes('yate') || a.toLowerCase().includes('barco')));
      filtersTriggered.push("Alquiler de Yate");
    }
    if (query.includes('heliport') || query.includes('helipuerto') || query.includes('helipad') || query.includes('helicopter') || query.includes('helicóptero') || query.includes('helicoptero') || query.includes('pad')) {
      matched = matched.filter(p => p.amenities.some(a => a.toLowerCase().includes('heliport') || a.toLowerCase().includes('helipuerto') || a.toLowerCase().includes('helipad') || a.toLowerCase().includes('helicopter') || a.toLowerCase().includes('helicóptero') || a.toLowerCase().includes('helicoptero') || a.toLowerCase().includes('pad')));
      filtersTriggered.push("Acceso a Helipuerto");
    }
    if (query.includes('spa') || query.includes('onsen') || query.includes('wellness') || query.includes('bienestar') || query.includes('sauna') || query.includes('massage') || query.includes('masaje')) {
      matched = matched.filter(p => p.amenities.some(a => a.toLowerCase().includes('spa') || a.toLowerCase().includes('onsen') || a.toLowerCase().includes('wellness') || a.toLowerCase().includes('bienestar') || a.toLowerCase().includes('sauna') || a.toLowerCase().includes('massage') || a.toLowerCase().includes('masaje')));
      filtersTriggered.push("Spa de Bienestar");
    }

    // Response construction
    let responseText = "";
    let recommendations = [];

    if (matched.length > 0) {
      const filtersDesc = filtersTriggered.length > 0 ? ` que coinciden con ${filtersTriggered.join(', ')}` : "";
      responseText = `He revisado nuestro portafolio exclusivo para su solicitud. He seleccionado ${matched.length} ${matched.length === 1 ? 'santuario excepcional' : 'santuarios excepcionales'}${filtersDesc} que se alinean perfectamente con sus especificaciones:`;
      recommendations = matched.map(p => ({
        id: p.id,
        name: p.name,
        location: p.location,
        price: p.price,
        image: p.image
      }));
    } else {
      // Fallback: recommend top properties when no exact match is found
      responseText = "Aunque no disponemos de una propiedad que coincida exactamente con esos filtros en nuestra colección de temporada actual, he seleccionado estos santuarios exclusivos que ofrecen un nivel comparable de lujo arquitectónico y absoluta privacidad:";
      recommendations = accommodations.slice(0, 2).map(p => ({
        id: p.id,
        name: p.name,
        location: p.location,
        price: p.price,
        image: p.image
      }));
    }

    return {
      text: responseText,
      recommendations
    };
  };

  const clearChat = () => {
    const welcome = [
      {
        id: 'welcome',
        sender: 'assistant',
        text: "Historial de chat restablecido. Estoy listo para diseñar su próxima escapada. ¿Con qué destino o experiencia puedo asistirle?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendations: []
      }
    ];
    updateMessages(welcome);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 pointer-events-auto"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[460px] bg-black/80 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col justify-between shadow-[0_0_60px_rgba(0,0,0,0.85)] pointer-events-auto"
          />

          {/* Sliding Panel Content (re-enacted inside AnimatePresence) */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[460px] bg-black/80 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col justify-between shadow-[0_0_60px_rgba(0,0,0,0.85)] pointer-events-auto"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkle size={18} className="text-gold-400 animate-pulse" />
                <span className="font-serif tracking-[0.2em] text-white text-base font-semibold">CONSERJE IA</span>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={clearChat}
                  className="text-[9px] uppercase tracking-widest text-gray-500 hover:text-gold transition-colors py-1 px-2 rounded hover:bg-white/5 cursor-pointer"
                  title="Restablecer historial de chat"
                >
                  Restablecer
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Chat Messages List */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar">
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  {/* Sender & Timestamp */}
                  <span className="text-[9px] tracking-wider text-gray-500 mb-1.5 font-mono px-1">
                    {msg.sender === 'user' ? 'HUÉSPED' : 'CONSERJE'} • {msg.timestamp}
                  </span>

                  {/* Message Bubble (Double bezel nested layout for elegance) */}
                  <div className={`p-0.5 rounded-2xl border ${
                    msg.sender === 'user' 
                      ? 'bg-gold/5 border-gold-500/25 rounded-tr-sm' 
                      : 'bg-white/5 border-white/10 rounded-tl-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]'
                  }`}>
                    <div className="bg-obsidian-light/90 px-4 py-3 rounded-[calc(1rem-0.125rem)] text-xs text-gray-200 leading-relaxed font-light font-sans">
                      {msg.text}
                    </div>
                  </div>

                  {/* Property Recommendations Embed */}
                  {msg.recommendations && msg.recommendations.length > 0 && (
                    <div className="w-full mt-3 flex flex-col gap-2">
                      {msg.recommendations.map((rec) => (
                        <div 
                          key={rec.id}
                          onClick={() => {
                            // Find real accommodation object and open details modal
                            const realProp = accommodations.find(p => p.id === rec.id);
                            if (realProp) onSelectProperty(realProp);
                          }}
                          className="bg-white/5 border border-white/10 hover:border-gold-500/40 rounded-xl p-2 cursor-pointer flex gap-3 items-center transition-all duration-300 hover:bg-white/10 active:scale-[0.98] group"
                        >
                          <img 
                            src={rec.image} 
                            alt={rec.name} 
                            className="w-14 h-14 rounded-lg object-cover bg-black"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="font-serif text-white text-xs truncate group-hover:text-gold transition-colors">{rec.name}</h5>
                            <span className="text-[10px] text-gray-400 block truncate">{rec.location}</span>
                            <span className="text-[10px] text-gold font-mono">${rec.price.toLocaleString()} / noche</span>
                          </div>
                          <div className="p-1 rounded-full bg-white/5 border border-white/5 text-gray-400 group-hover:text-gold group-hover:bg-gold-900/20 group-hover:border-gold-500/20 transition-all">
                            →
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="self-start flex flex-col max-w-[85%]">
                  <span className="text-[9px] tracking-wider text-gray-500 mb-1 font-mono px-1">CONSERJE</span>
                  <div className="p-3 bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions Drawer */}
            {messages.length === 1 && !isTyping && (
              <div className="px-6 py-2 flex flex-col gap-2">
                <span className="text-[9px] tracking-wider text-gray-500 font-semibold uppercase">Preguntas Sugeridas</span>
                <div className="flex flex-wrap gap-2 pb-1.5">
                  {quickPrompts.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(p)}
                      className="text-[10px] text-gray-300 bg-white/5 border border-white/10 hover:border-gold-500/40 hover:text-white rounded-full px-3 py-1.5 text-left transition-all active:scale-95 cursor-pointer max-w-full truncate"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="p-6 border-t border-white/10 bg-black/60 flex gap-3 items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Consulte al Conserje..."
                className="flex-1 bg-white/5 border border-white/10 focus:border-gold/50 rounded-xl px-4 py-3 text-xs text-gray-200 outline-none transition-colors"
              />
              <button
                type="submit"
                className="p-3 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-black rounded-xl transition-all duration-300 active:scale-95 flex items-center justify-center cursor-pointer shadow-md"
                aria-label="Enviar mensaje"
              >
                <PaperPlaneRight size={14} weight="bold" />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
