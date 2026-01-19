
export type DesignStyle = 'Mid-Century Modern' | 'Scandinavian' | 'Industrial' | 'Bohemian' | 'Minimalist' | 'Japandi' | 'Art Deco';

export interface StyleOption {
  id: DesignStyle;
  label: string;
  description: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface DesignHistory {
  originalImage: string;
  generatedImage: string;
  style: DesignStyle;
  prompt: string;
}
