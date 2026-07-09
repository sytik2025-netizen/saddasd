export interface Pillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  type: 'video' | 'image';
  title: string;
  category: 'Rehabilitación' | 'Estabilidad' | 'Rendimiento' | 'Fuerza';
  imageUrl: string;
  likes: string;
  comments: string;
  duration?: string; // If video
  videoUrl?: string; // Video URL if available
}

export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface Plan {
  id: 'basico' | 'full' | 'domiciliaria';
  name: string;
  tagline: string;
  price: string;
  priceDetail: string;
  features: PlanFeature[];
  buttonText: string;
  isPopular: boolean;
  colorTheme: 'dark' | 'volt';
}

export interface WhatsAppConfig {
  phoneNumber: string;
  defaultMessage: string;
}
