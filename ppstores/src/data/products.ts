import { Product } from '../types';

export const initialProducts: Product[] = [
  {
    id: 'prod-smart-tag',
    name: {
      en: 'CanisCore Smart Tag & Radar Collar',
      ru: 'CanisCore Смарт-Ошейник с Радаром',
      es: 'Collar y Placa Inteligente CanisCore'
    },
    category: 'tags',
    price: { USD: 129.99, RUB: 11800, EUR: 119.99 },
    stock: 45,
    isExotic: true,
    rating: 4.9,
    reviewsCount: 184,
    description: {
      en: 'Proprietary hardware tag with Bluetooth LE 5.3, dual-frequency GPS, HRV optical sensor, and chest expansion respiration monitor.',
      ru: 'Фирменный смарт-ошейник с BLE 5.3, двухчастотным GPS, оптическим датчиком HRV и монитором дыхания.',
      es: 'Placa con hardware exclusivo BLE 5.3, GPS de doble frecuencia, sensor óptico de HRV y monitor respiratorio.'
    },
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=800',
    badge: 'Hardware Core'
  },
  {
    id: 'prod-titanium-leash',
    name: {
      en: 'Titanium-Core Tactical Ultra Leash',
      ru: 'Титановый Тактический Поводок',
      es: 'Correa Táctica con Núcleo de Titanio'
    },
    category: 'leashes',
    price: { USD: 79.99, RUB: 7200, EUR: 74.99 },
    stock: 28,
    isExotic: true,
    rating: 4.8,
    reviewsCount: 92,
    description: {
      en: 'Aircraft-grade flexible titanium cable core braided with ballistic nylon. Uncuttable, shock-absorbing, aircraft aluminium carabiner.',
      ru: 'Гнущийся титановый кабель во внешней нейлоновой оплетке. Неразрезаемый, с амортизатором и карабином из авиационного алюминия.',
      es: 'Núcleo de cable de titanio flexible de grado aeronáutico con nylon balístico. Anticortes y mosquetón de aluminio.'
    },
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=800',
    badge: 'Uncuttable'
  },
  {
    id: 'prod-hemp-leash',
    name: {
      en: 'Eco-Friendly Bio Hemp Braided Leash',
      ru: 'Эко-Поводок из Органического Пенька',
      es: 'Correa Bio-Ecológica de Cáñamo'
    },
    category: 'leashes',
    price: { USD: 39.99, RUB: 3600, EUR: 36.99 },
    stock: 80,
    isExotic: false,
    rating: 4.7,
    reviewsCount: 65,
    description: {
      en: '100% organic, hypoallergenic hemp fibers. Antimicrobial, ultra-soft in hands, with solid recycled brass hardware.',
      ru: '100% органическое пеньковое волокно. Гипоаллергенный, мягкий в руках, с латунной фурнитурой.',
      es: 'Fibra de cáñamo 100% orgánica y de alta resistencia. Antibacteriano con herrajes de latón reciclado.'
    },
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'prod-led-leash',
    name: {
      en: 'LuminoWalk Dual-Chroma LED Night Leash',
      ru: 'Светящийся LED-Поводок LuminoWalk',
      es: 'Correa LED Nocturna LuminoWalk'
    },
    category: 'leashes',
    price: { USD: 49.99, RUB: 4500, EUR: 46.99 },
    stock: 62,
    isExotic: false,
    rating: 4.9,
    reviewsCount: 118,
    description: {
      en: '360° neon optical fibers with 500m visibility. USB-C rechargeable battery lasts up to 18 hours per charge.',
      ru: '360° неоновые оптоволоконные нити с видимостью до 500м. Зарядка Type-C, до 18 часов работы.',
      es: 'Fibras ópticas de neón de 360° visibles a 500m. Recargable por USB-C con 18h de autonomía.'
    },
    image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'prod-silver-tag',
    name: {
      en: 'Hand-Crafted 925 Sterling Silver Tag',
      ru: 'Серебряный Жетон Ручной Работы (925)',
      es: 'Placa Grabada de Plata Esterlina 925'
    },
    category: 'tags',
    price: { USD: 89.99, RUB: 8100, EUR: 82.99 },
    stock: 15,
    isExotic: true,
    rating: 5.0,
    reviewsCount: 42,
    description: {
      en: 'Custom hand-engraved solid 925 sterling silver ID medal. Embedded with micro QR code linked to emergency owner contacts.',
      ru: 'Эксклюзивный жетон из серебра 925 пробы с ручной гравировкой и микро QR-кодом для быстрых контактов.',
      es: 'Medalla de plata esterlina 925 grabada a mano con microcódigo QR integrado para contactos de emergencia.'
    },
    image: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=800',
    badge: 'Limited Edition'
  },
  {
    id: 'prod-kevlar-vest',
    name: {
      en: 'Kevlar® Thermal Protection Vest',
      ru: 'Кевларовый Защитный Жилет',
      es: 'Chaleco de Protección Kevlar®'
    },
    category: 'apparel',
    price: { USD: 119.99, RUB: 10900, EUR: 110.99 },
    stock: 20,
    isExotic: true,
    rating: 4.8,
    reviewsCount: 54,
    description: {
      en: 'Ballistic Kevlar weave protecting working and hunting dogs against thorns, bites, and rugged terrain. Breathable mesh inner cooling.',
      ru: 'Защитный жилет из плетёного кевлара для служебных и охотничьих собак. Охлаждающая внутренняя подкладка.',
      es: 'Tejido de Kevlar balístico para perros de trabajo. Malla interior transpirable con tecnología de refrigeración.'
    },
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'prod-cashmere-sweater',
    name: {
      en: 'Royal Cashmere Fine Knit Sweater',
      ru: 'Кашемировый Свитер Ручной Вязкой',
      es: 'Suéter de Casmir Real para Perro'
    },
    category: 'apparel',
    price: { USD: 69.99, RUB: 6300, EUR: 64.99 },
    stock: 35,
    isExotic: false,
    rating: 4.9,
    reviewsCount: 77,
    description: {
      en: '100% Mongolian Cashmere for small and medium breeds. Ultra light, super thermal insulation, non-static, non-scratchy.',
      ru: '100% монгольский кашемир для небольших пород. Невероятно мягкий, теплый и гипоаллергенный.',
      es: 'Casmir 100% mongol para razas pequeñas y medianas. Ultra ligero, térmico y de tacto sumamente suave.'
    },
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'prod-organic-shampoo',
    name: {
      en: 'Probiotic Oat & Lavender Coat Therapy',
      ru: 'Пробиотический Шампунь с Лавандой',
      es: 'Champú Probiótico de Avena y Lavanda'
    },
    category: 'grooming',
    price: { USD: 24.99, RUB: 2200, EUR: 22.99 },
    stock: 120,
    isExotic: false,
    rating: 4.7,
    reviewsCount: 140,
    description: {
      en: 'Soothes dry skin, eliminates itching, restores natural fur oil balance. Organic certification.',
      ru: 'Успокаивает сухую кожу, устраняет зуд, восстанавливает естественный блеск шерсти.',
      es: 'Calma la piel seca, elimina el picor y restaura el equilibrio natural del pelaje. Certificado orgánico.'
    },
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800'
  }
];
