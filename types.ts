
export interface TattooProject {
  id: string;
  title: string;
  category: 'Blackwork' | 'Fine Line' | 'Realismo' | 'Autoral';
  imageUrl: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum TattooStyle {
  BLACKWORK = 'Blackwork',
  FINE_LINE = 'Fine Line',
  REALISMO = 'Realismo',
  AUTORAL = 'Autoral'
}
