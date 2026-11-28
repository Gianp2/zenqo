export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'sistemas' | 'web' | 'turnos' | 'gestion';
  categoryLabel: string;
  image: string;
  features: string[];
  solvedProblem: string;
  devices: string[];
  highlight: string;
  whatsappMessage: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
  suitableFor: string;
}
