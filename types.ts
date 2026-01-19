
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

export interface SavedDesign {
  id: string;
  timestamp: number;
  originalImage: string;
  generatedImage: string;
  style: DesignStyle;
  name: string;
  isArchived?: boolean;
}

export interface StylePreset {
  id: string;
  name: string;
  style: DesignStyle;
  refinementPrompt: string;
}

export interface DesignSet {
  id: string;
  name: string;
  designIds: string[];
  timestamp: number;
}
