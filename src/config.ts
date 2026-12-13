import logoNavy from './assets/logo-ana-cervantes.png';
import logoLight from './assets/logo-ana-cervantes-claro.png';
import doctoraHero from './assets/doctora-hero.png';
import consulta from './assets/consulta-golden.jpg';

export const siteConfig = {
  name: 'Ana Cervantes',
  tagline: 'Cuidar bien empieza por escuchar.',
  role: 'Médica Veterinaria, UNAM',
  since: '2020',
  // Dominio demo .com.mx, coherente con Web Elemental.
  // TODO cliente: reemplazar por el dominio real antes de publicar.
  domain: 'https://ana-cervantes.abadsolus.com',
  whatsapp: {
    // TODO cliente: reemplazar por el WhatsApp real (52 + 10 dígitos).
    // Placeholder de ceros: no es un número real ni debe publicarse así.
    number: '520000000000',
    message:
      'Hola, Dra. Ana. Me gustaría agendar una consulta para mi mascota. ¿Qué horarios tiene disponibles?',
  },
  // El teléfono visible no se incluye en Web Elemental; el canal es WhatsApp.
  phone: '',
  contact: {
    // Web Elemental no incluye dirección ni horario visibles.
    // Se dejan vacíos para no publicar placeholders; se completan en productos superiores.
    address: '',
    hours: '',
    attention: 'Perros y gatos',
    modality: 'Consulta con cita',
  },
  aboutFacts: [
    { label: 'Formación', value: 'Médica Veterinaria, UNAM' },
    { label: 'Atención', value: 'Perros y gatos' },
    { label: 'Modalidad', value: 'Consulta con cita' },
  ],
  servicesTitle: 'Servicios para cuidar a tu mascota.',
  servicesIntro:
    'La consulta es el punto de partida. A partir de lo que tu mascota necesita, se define el tratamiento y el acompañamiento.',
  services: [
    {
      title: 'Consulta general',
      description: 'Revisión completa, diagnóstico y un plan de tratamiento claro.',
    },
    {
      title: 'Medicina preventiva',
      description: 'Vacunación, desparasitación y revisiones periódicas.',
    },
    {
      title: 'Seguimiento y control',
      description: 'Control de tratamientos y acompañamiento en casa.',
    },
  ],
  productsNote:
    'Los productos se recomiendan en consulta, según cada caso. Pregunta por disponibilidad.',
  images: {
    hero: doctoraHero,
    service: consulta,
  },
  logo: {
    navy: logoNavy,
    light: logoLight,
  },
  seo: {
    title: 'Ana Cervantes | Veterinaria con criterio y trato cercano',
    description:
      'Conoce a la Dra. Ana Cervantes, médica veterinaria de la UNAM. Consulta, prevención y seguimiento para perros y gatos. Agenda por WhatsApp.',
    ogImage: '/og-b.jpg',
  },
} as const;

export const whatsappHref = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
  siteConfig.whatsapp.message,
)}`;
