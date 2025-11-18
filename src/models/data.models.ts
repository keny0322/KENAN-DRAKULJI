export interface User { 
  uid: string;
  email: string;
  displayName: string;
  neighborhood: string;
}

export interface Event { 
  id: string;
  title: string;
  description: string;
  date: string;
  imageUrl: string; 
}

export interface Post { 
  id: string;
  userId: string;
  neighborhood: string;
  content: string;
  timestamp: number;
}

export interface Business { 
  id: string;
  name: string;
  shortName: string;
  category: string;
  address: string;
  registrationDate: string;
  phone?: string;
  mapUrl?: string;
  email?: string;
  website?: string;
  location?: { 
    latitude: number;
    longitude: number;
  };
}


export interface WasteSchedule { 
  neighborhood: string;
  type: string;
  dayOfWeek: string;
  monthSchedule: string;
}

export interface NewsItem { 
  id: string;
  title: string;
  summary: string;
  body: string;
  timestamp: number;
  imageUrl: string;
}

// Kept from old file for transport component
export interface TransportLinija {
  id: string;
  name: string;
  route: string;
}

export interface TaxiSluzba {
  id: string;
  name: string;
  phone: string;
}