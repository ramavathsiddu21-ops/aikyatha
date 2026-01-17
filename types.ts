
import React from 'react';

export interface TeamMember {
  id: number;
  name: string;
  designation: string;
  phone: string;
  image: string;
}

export interface Event {
  id: number;
  title: string;
  description: string;
  // Use React.ReactNode for components/icons
  icon: React.ReactNode;
  image: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  image: string;
}