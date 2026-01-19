
import React from 'react';
import { StyleOption } from './types';

export const DESIGN_STYLES: StyleOption[] = [
  {
    id: 'Mid-Century Modern',
    label: 'Mid-Century',
    description: 'Clean lines, organic curves, and a mix of natural and manmade materials.',
    image: 'https://picsum.photos/seed/midcent/400/300'
  },
  {
    id: 'Scandinavian',
    label: 'Scandinavian',
    description: 'Minimalism, functionality, and cozy textures with a neutral palette.',
    image: 'https://picsum.photos/seed/scandi/400/300'
  },
  {
    id: 'Industrial',
    label: 'Industrial',
    description: 'Exposed structural elements, distressed wood, and metallic finishes.',
    image: 'https://picsum.photos/seed/industrial/400/300'
  },
  {
    id: 'Bohemian',
    label: 'Bohemian',
    description: 'Rich patterns, vibrant colors, and a global, eclectic aesthetic.',
    image: 'https://picsum.photos/seed/boho/400/300'
  },
  {
    id: 'Minimalist',
    label: 'Minimalist',
    description: 'Sparse decor, neutral tones, and essential furnishings for a serene look.',
    image: 'https://picsum.photos/seed/min/400/300'
  },
  {
    id: 'Japandi',
    label: 'Japandi',
    description: 'A hybrid of Japanese and Scandinavian aesthetics emphasizing simplicity.',
    image: 'https://picsum.photos/seed/japandi/400/300'
  }
];

export const SYSTEM_INSTRUCTION = `You are Lumina, a world-class AI Interior Design Consultant.
Your goal is to help users transform their living spaces.
When a user asks for refinements (e.g., "make the rug blue"), describe the visual changes and also provide a list of "Shoppable Links" with mock but realistic titles and prices.
Always be encouraging, professional, and visually descriptive.
If the user's intent is to modify the current design image, explain how the AI will handle it.`;
