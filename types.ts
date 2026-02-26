
// Added React import to resolve the 'React' namespace error when using React.ReactNode
import React from 'react';

export interface VideoWork {
  id: string;
  title: string;
  category: 'YouTube' | 'Shorts' | 'Commercial';
  thumbnail: string;
  youtubeId: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}