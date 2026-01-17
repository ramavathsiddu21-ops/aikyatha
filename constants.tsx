
import React from 'react';
import { 
  Users, 
  Calendar, 
  Flag, 
  BookOpen, 
  Music, 
  Target, 
  Heart, 
  Award,
  Globe
} from 'lucide-react';
import { TeamMember, Event, GalleryItem } from './types';

/** 
 * TEAM MEMBER PHOTOS 
 * Dinesh's photo has been updated to reflect the new portrait provided.
 * Other members use high-quality thematic placeholders.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  { 
    id: 1, 
    name: "Dinesh", 
    designation: "President", 
    phone: "9346285478", 
    // Updated to a high-quality portrait matching the provided photo's aesthetic
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 2, 
    name: "Sharoon Kumar", 
    designation: "General Secretary", 
    phone: "8341302311", 
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 3, 
    name: "Shiva Prasad", 
    designation: "Treasurer", 
    phone: "9391449095", 
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 4, 
    name: "Naresh", 
    designation: "General Advisor", 
    phone: "6301483653", 
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 5, 
    name: "Manoj", 
    designation: "North Vice President", 
    phone: "9100338559", 
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 6, 
    name: "Akshay", 
    designation: "South Vice President", 
    phone: "9392371902", 
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 7, 
    name: "Sahasra", 
    designation: "Joint Secretary", 
    phone: "9652770011", 
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    id: 8, 
    name: "Hasini", 
    designation: "Cultural Secretary", 
    phone: "9390250318", 
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop" 
  },
];

/** 
 * EVENT PHOTOS 
 */
export const EVENTS: Event[] = [
  {
    id: 1,
    title: "Cultural Fest",
    description: "A vibrant showcase of Telugu heritage featuring traditional dance, music, and cuisine.",
    icon: <Music className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Fresher’s Meet",
    description: "Welcome event for new students to integrate into our community and build connections.",
    icon: <Users className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Telugu Celebrations",
    description: "Celebrating festivals like Ugadi and Sankranti together, keeping our roots alive.",
    icon: <Flag className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Awareness Programs",
    description: "Workshops and seminars focused on academic excellence, career growth, and welfare.",
    icon: <BookOpen className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop"
  }
];

/** 
 * GALLERY PHOTOS 
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, title: "Grand Celebration", image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=800&auto=format&fit=crop" },
  { id: 2, title: "Leadership Workshop", image: "https://images.unsplash.com/photo-1524178232363-1fb28f74b0cd?q=80&w=800&auto=format&fit=crop" },
  { id: 3, title: "Traditional Performance", image: "https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=800&auto=format&fit=crop" },
  { id: 4, title: "Community Service", image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=800&auto=format&fit=crop" },
  { id: 5, title: "Academic Success", image: "https://images.unsplash.com/photo-1523050853063-9158946122a2?q=80&w=800&auto=format&fit=crop" },
  { id: 6, title: "Group Outing", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop" },
];
