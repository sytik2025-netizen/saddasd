import { Pillar, GalleryItem, Plan } from './types';

export const PILLARS: Pillar[] = [
  {
    id: 'evaluaciones',
    title: 'Evaluaciones precisas',
    description: 'Análisis minucioso de tus patrones de movimiento, desbalances musculares y rango de movilidad para identificar la raíz de tu dolor o limitación, no solo el síntoma.',
    iconName: 'Activity'
  },
  {
    id: 'movimiento-activo',
    title: 'Movimiento activo',
    description: 'Rehabilitación moderna basada en el ejercicio terapéutico. Dejamos de lado el reposo absoluto y ponemos tu cuerpo en movimiento de forma segura e inteligente.',
    iconName: 'Dumbbell'
  },
  {
    id: 'coaching-mentalidad',
    title: 'Mentalidad y constancia',
    description: 'Coaching deportivo para educarte sobre tu cuerpo, derribar mitos del dolor, construir hábitos duraderos y mantener la motivación a lo largo de todo tu proceso.',
    iconName: 'BrainCircuit'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    type: 'video',
    title: 'Estabilidad de rodilla y activación de glúteo con minibands',
    category: 'Estabilidad',
    imageUrl: '/src/assets/images/gallery_stability_band_1782429739219.jpg',
    videoUrl: 'https://player.vimeo.com/external/459389137.sd.mp4?s=87201c90068b9ecf5c156467c4ec4d97f1f417f3&profile_id=165&oauth2_token_id=57447761',
    likes: '245',
    comments: '18',
    duration: '0:15'
  },
  {
    id: 'gal-2',
    type: 'video',
    title: 'Patrón de bisagra de cadera con kettlebell y transferencia a fuerza',
    category: 'Fuerza',
    imageUrl: '/src/assets/images/gallery_kettlebell_swing_1782429754011.jpg',
    videoUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3ccee5dffd471ca97ca13c44dbec2b4f5&profile_id=165&oauth2_token_id=57447761',
    likes: '312',
    comments: '27',
    duration: '0:12'
  },
  {
    id: 'gal-3',
    type: 'video',
    title: 'Evaluación de movilidad articular y terapia manual de tobillo',
    category: 'Rehabilitación',
    imageUrl: '/src/assets/images/gallery_manual_therapy_1782429769976.jpg',
    videoUrl: 'https://player.vimeo.com/external/434045526.sd.mp4?s=c27c2d19f5ad0f508a82b0b14d5e9b8b7625e17a&profile_id=165&oauth2_token_id=57447761',
    likes: '198',
    comments: '12',
    duration: '0:18'
  },
  {
    id: 'gal-4',
    type: 'video',
    title: 'Trabajo dinámico de flexibilidad y control motor de cadena posterior',
    category: 'Rendimiento',
    imageUrl: '/src/assets/images/gallery_stretching_mobility_1782429785789.jpg',
    videoUrl: 'https://player.vimeo.com/external/517602120.sd.mp4?s=d0db5884968c93b6e2da56ebcf0ca2bc0c634be9&profile_id=165&oauth2_token_id=57447761',
    likes: '289',
    comments: '21',
    duration: '0:14'
  }
];

export const PLANS: Plan[] = [
  {
    id: 'basico',
    name: 'Plan Básico',
    tagline: 'Ideal para mantenimiento, molestias leves o inicio de readaptación',
    price: '$45.000',
    priceDetail: '/ mes o por sesión de evaluación',
    features: [
      { text: 'Evaluación kinésica y funcional inicial detallada', included: true },
      { text: '4 Sesiones personalizadas al mes (1 por semana)', included: true },
      { text: 'Pauta de ejercicios guiados y adaptados para el hogar', included: true },
      { text: 'Soporte vía WhatsApp para dudas en horario laboral', included: true },
      { text: 'Planificación de entrenamiento de alto rendimiento', included: false },
      { text: 'Monitoreo diario de hábitos y progreso deportivo', included: false },
      { text: 'Respuestas priorizadas 24/7 de urgencia', included: false }
    ],
    buttonText: 'Cotizar Plan Básico',
    isPopular: false,
    colorTheme: 'dark'
  },
  {
    id: 'domiciliaria',
    name: 'Atención Domiciliaria',
    tagline: 'Kinesiología y rehabilitación en la comodidad de tu hogar',
    price: '$20.000',
    priceDetail: '/ por sesión individual a domicilio',
    features: [
      { text: 'Evaluación kinésica y funcional en tu propio espacio', included: true },
      { text: 'Sesión personalizada de rehabilitación activa', included: true },
      { text: 'Llevamos todo el equipamiento necesario (bandas, implementos)', included: true },
      { text: 'Pauta de ejercicios adaptados para realizar en casa', included: true },
      { text: 'Soporte vía WhatsApp para consultas del tratamiento', included: true },
      { text: 'Planificación mensual estructurada de alto rendimiento', included: false }
    ],
    buttonText: 'Cotizar Atención a Domicilio',
    isPopular: false,
    colorTheme: 'dark'
  },
  {
    id: 'full',
    name: 'Plan Full Readaptación',
    tagline: 'El recomendado para alto rendimiento o recuperación integral de lesiones',
    price: '$85.000',
    priceDetail: '/ mes — Entrenamiento y Kine integral',
    features: [
      { text: 'Evaluación kinésica y funcional inicial detallada', included: true },
      { text: '8 Sesiones personalizadas al mes (2 por semana presenciales u online)', included: true },
      { text: 'Pauta de ejercicios guiados y adaptados para el hogar', included: true },
      { text: 'Soporte vía WhatsApp para dudas en horario laboral', included: true },
      { text: 'Planificación de entrenamiento funcional adaptada mes a mes', included: true },
      { text: 'Monitoreo constante de progreso, control de cargas y coaching', included: true },
      { text: 'Soporte de hábitos y respuestas prioritarias en el día', included: true }
    ],
    buttonText: 'Cotizar Plan Full',
    isPopular: true,
    colorTheme: 'volt'
  }
];

export const HERO_IMAGE_PATH = '/src/assets/images/hero_rehab_training_1782429723655.jpg';

export const WHATSAPP_PHONE = '56933020401'; // Simulated professional number for @kinenico.reyes (Nico Reyes)
