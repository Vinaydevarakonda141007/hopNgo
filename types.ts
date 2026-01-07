
export interface Place {
  title: string;
  uri: string;
  address?: string;
  rating?: number;
}

export interface ItineraryItem {
  time: string;
  activity: string;
  location: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface VisitorStory {
  visitorName: string;
  destination: string;
  hotel: string;
  restaurants: string[];
  places: string[];
  vibe: string;
  rating: number;
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  NEARBY = 'nearby',
  ITINERARY = 'itinerary',
  TRANSLATE = 'translate',
  EMERGENCY = 'emergency'
}
