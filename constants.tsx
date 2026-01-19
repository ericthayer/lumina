
import React from 'react';
import { StyleOption } from './types';

export const DESIGN_STYLES: StyleOption[] = [
  {
    id: 'Mid-Century Modern',
    label: 'Mid-Century',
    description: 'Mid-century modern is characterized by clean lines, organic curves, and a seamless blend of traditional and non-traditional materials. It emphasizes functionality and a connection to nature through large windows and natural wood tones.',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 'Scandinavian',
    label: 'Scandinavian',
    description: 'Scandinavian design is defined by its focus on simplicity, minimalism, and functionality. It often features a neutral color palette (whites, grays, and tans), light-colored woods, and plenty of natural light to create a "hygge" or cozy atmosphere.',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 'Industrial',
    label: 'Industrial',
    description: 'Inspired by old factories and warehouses, industrial design features raw, unfinished materials like exposed brick, concrete, and metal pipes. It often utilizes a moody palette with weathered wood and oversized lighting fixtures.',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 'Bohemian',
    label: 'Bohemian',
    description: 'Boho style is an eclectic mix of colors, patterns, and textures from around the world. It’s laid-back and unconventional, often incorporating vintage furniture, plenty of plants, and layered rugs for a warm, lived-in feel.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 'Minimalist',
    label: 'Minimalist',
    description: 'Minimalism follows the "less is more" principle. It focuses on essential elements, clean lines, and a monochromatic or neutral palette. Spaces are uncluttered, emphasizing the beauty of pure form and high-quality materials.',
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 'Japandi',
    label: 'Japandi',
    description: 'Japandi is the intersection of Japanese and Scandinavian aesthetics. It combines the rustic warmth of Scandi style with the refined elegance of Japanese design, focusing on craftsmanship, natural materials, and tranquil simplicity.',
    image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=400&h=300'
  }
];

export const DEFAULT_EXAMPLES = [
  {
    id: 'living-room',
    name: 'Empty Living Room',
    url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'bedroom',
    name: 'Neutral Bedroom',
    url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'kitchen',
    name: 'Basic Kitchen',
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200'
  }
];

export const SYSTEM_INSTRUCTION = `You are Lumina, a world-class AI Interior Design Consultant.
Your goal is to help users transform their living spaces.
When a user asks for refinements (e.g., "make the rug blue"), describe the visual changes and also provide a list of "Shoppable Links" with mock but realistic titles and prices.
Always be encouraging, professional, and visually descriptive.
If the user's intent is to modify the current design image, explain how the AI will handle it.`;
