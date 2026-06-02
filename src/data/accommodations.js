const accommodations = [
  {
    id: "villa-aurelia",
    name: "Villa Aurelia",
    type: "Villa",
    experience: "coastal",
    location: "Positano, Italia",
    price: 4500,
    guestsMax: 8,
    bedrooms: 4,
    bathrooms: 5,
    sizeSqFt: 6200,
    rating: 4.95,
    image: "/images/villa_aurelia.png",
    coordinates: { lat: 40.6281, lng: 14.4850 },
    description: "Ubicada de forma espectacular sobre los acantilados de Positano, Villa Aurelia es una obra maestra de la arquitectura costera. Fusionando a la perfección la elegancia mediterránea clásica con comodidades ultramodernas, la propiedad cuenta con terrazas en cascada, azulejos de cerámica pintados a mano y vistas panorámicas de la costa de Amalfi. Aquí, el aroma de los limoneros privados se mezcla con la brisa marina, ofreciendo una escapada inolvidable de absoluta privacidad y belleza.",
    amenities: [
      "Piscina Infinita",
      "Alquiler de Yate Privado",
      "Servicio de Mayordomo 24/7",
      "Bodega de Vinos en el Acantilado",
      "Chef Privado",
      "Spa de Bienestar y Hammam"
    ]
  },
  {
    id: "amanemu-sanctuary",
    name: "Amanemu Sanctuary",
    type: "Hotel",
    experience: "wellness",
    location: "Kioto, Japón",
    price: 2400,
    guestsMax: 4,
    bedrooms: 2,
    bathrooms: 2,
    sizeSqFt: 3800,
    rating: 4.98,
    image: "/images/amanemu_sanctuary.png",
    coordinates: { lat: 35.0116, lng: 135.7681 },
    description: "Ubicado en las serenas colinas boscosas de Kioto, el Santuario Amanemu es un homenaje moderno a la cultura tradicional de los ryokan. Diseñado en torno a aguas termales minerales naturales, este retiro de bienestar cuenta con líneas limpias, cálidos acabados de madera de cedro y puertas de vidrio del piso al techo que se abren a jardines de rocas cubiertos de musgo. Un santuario de silencio, autorreflexión y antiguos rituales de restauración, perfecto para el viajero exigente.",
    amenities: [
      "Onsen Volcánico",
      "Pabellón de Meditación Zen",
      "Maestro de la Ceremonia del Té",
      "Patio con Jardín Privado",
      "Cena Kaiseki Orgánica",
      "Servicio de Sommelier de Sake"
    ]
  },
  {
    id: "soneva-aqua-pavilion",
    name: "Soneva Aqua Pavilion",
    type: "Villa",
    experience: "coastal",
    location: "Atolón Baa, Maldivas",
    price: 6200,
    guestsMax: 6,
    bedrooms: 3,
    bathrooms: 4,
    sizeSqFt: 7800,
    rating: 5.0,
    image: "/images/soneva_aqua.png",
    coordinates: { lat: 5.1432, lng: 73.0801 },
    description: "Flote suspendido en el paraíso en el Soneva Aqua Pavilion, un santuario sobre el agua en la reserva de la biosfera de la UNESCO del Atolón Baa. Con un techo completamente retráctil para dormir bajo las estrellas, un pabellón de estar con piso de vidrio y un tobogán de agua privado directamente a la laguna turquesa, esta villa de lujo redefine el concepto de elegancia descalza. Experimente un diseño ecológico inigualable combinado con una hospitalidad de clase mundial.",
    amenities: [
      "Techo Retráctil para Estrellas",
      "Tobogán de Agua al Océano",
      "Biólogo Marino Privado",
      "Camas de Red sobre el Agua",
      "Chef en la Villa con Estrella Michelin",
      "Comedor Exterior Hundido"
    ]
  },
  {
    id: "chalet-summit-crest",
    name: "Chalet Summit Crest",
    type: "Villa",
    experience: "alpine",
    location: "Zermatt, Suiza",
    price: 8500,
    guestsMax: 10,
    bedrooms: 5,
    bathrooms: 6,
    sizeSqFt: 9200,
    rating: 4.92,
    image: "/images/chalet_summit.png",
    coordinates: { lat: 46.0207, lng: 7.7491 },
    description: "Posicionado en la cumbre del lujo, el Chalet Summit Crest ofrece vistas impresionantes e ininterrumpidas del icónico Matterhorn. Una obra maestra del diseño alpino moderno, combina una estructura de madera pesada expuesta con enormes paredes de vidrio, una chimenea de hogar abierto y muebles de diseño personalizados. Disfrute de la comodidad de acceso directo a las pistas de esquí (ski-in/ski-out), una sala de cine de última generación y una piscina de bienestar climatizada interior y exterior.",
    amenities: [
      "Helipuerto Privado",
      "Acceso Directo a Pistas de Esquí",
      "Piscina Climatizada Interior/Exterior",
      "Servicio de Valet de Esquí Profesional",
      "Sauna Finlandesa y Baño de Hielo",
      "Bar de Whiskey Completamente Abastecido"
    ]
  },
  {
    id: "singita-mara-lodge",
    name: "Singita Mara Lodge",
    type: "Hotel",
    experience: "safari",
    location: "Serengeti, Tanzania",
    price: 3800,
    guestsMax: 4,
    bedrooms: 2,
    bathrooms: 2.5,
    sizeSqFt: 4500,
    rating: 4.89,
    image: "/images/singita_mara.png",
    coordinates: { lat: -2.1540, lng: 34.6857 },
    description: "Con vistas al serpenteante río Mara, el Singita Mara Lodge ofrece una experiencia de safari inmersiva y de lujo natural. Construido con piedra volcánica local, lona natural y maderas duras recuperadas, el lodge flota sobre las llanuras de la sabana, brindando un asiento en primera fila para la gran migración. Profundamente comprometido con la conservación, ofrece un entorno sostenible de lujo incomparable, alta cocina y encuentros íntimos con la vida silvestre.",
    amenities: [
      "Guía Privado para Safari",
      "Piscina de Inmersión con Vista al Río",
      "Terraza con Telescopio Estelar",
      "Duchas de Piedra al Aire Libre",
      "Catas de Vino Guiadas por Sommelier",
      "Mayordomo y Valet de Safari 24/7"
    ]
  },
  {
    id: "canyon-mesa",
    name: "The Canyon Mesa",
    type: "Hotel",
    experience: "desert",
    location: "Utah, EE. UU.",
    price: 5000,
    guestsMax: 6,
    bedrooms: 3,
    bathrooms: 3,
    sizeSqFt: 5800,
    rating: 4.91,
    image: "/images/canyon_mesa.png",
    coordinates: { lat: 37.0042, lng: -111.9011 },
    description: "Tallado en las atemporales mesetas desérticas del sur de Utah, The Canyon Mesa es un estudio de diseño minimalista y grandeza geológica. Utilizando concreto coloreado, acero y piedra nativa, la estructura se integra orgánicamente en los imponentes acantilados rojos. Disfrute de la quietud del desierto bajo un manto de estrellas infinitas, contemple las vistas de los cañones de Escalante y rejuvenezca en un absoluto aislamiento arquitectónico.",
    amenities: [
      "Guía Privado de Barranquismo en el Desierto",
      "Terraza con Telescopio para Ver Estrellas",
      "Piscina de Inmersión Fría y de Carriles Climatizada",
      "Salón con Fogata al Aire Libre",
      "Suite de Terapia de Bienestar Personalizada",
      "Helipuerto Privado"
    ]
  }
];

export default accommodations;
