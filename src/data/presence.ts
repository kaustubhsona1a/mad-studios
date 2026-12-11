export interface CityPresence {
  name: string;
  state: string;
  x: number; // Percentage on map canvas
  y: number; // Percentage on map canvas
  activeProjects: string[];
  type: string;
}

export const PRESENCE_CITIES: CityPresence[] = [
  { name: 'Mumbai', state: 'Maharashtra', x: 18, y: 62, activeProjects: ['M.A.D Studio Office (Lower Parel)', 'Bandra & Pali Hill Bespoke Interiors', 'Aggarwals House', 'Espirit Stones HQ (Goregaon)', 'Fine Tone Realtors', 'Shaikh’s House', 'Poptates Colaba', 'Minimal Haven'], type: 'Studio HQ, Bandra Luxury Interiors, Worli, Khar & Commercial Spaces' },
  { name: 'Karjat', state: 'Maharashtra', x: 20, y: 61, activeProjects: ['Casa Verde (4-Bedroom Villa)'], type: 'Private Hillside Villas & Weekend Homes' },
  { name: 'Lonavala', state: 'Maharashtra', x: 20, y: 64, activeProjects: ['Indus Villa 8 & 9 (Sadapur)', 'Utopia Dream Villas (22-Bungalow Colony)', 'Utopia Dream Villa'], type: 'Hill Retreats, Turnkey Villas & Bungalow Communities' },
  { name: 'Goa', state: 'Goa', x: 21, y: 72, activeProjects: ['Casa Sylva (Siolim)', 'Sol Coastal Kitchen & Bar (Siolim)', 'Michael’s Villa (Mapusa)', 'Mannat Bungalow (Fatorda)', 'Shaikh Residency (Raia)'], type: 'Tropical Holiday Villas & Coastal Hospitality' },
  { name: 'Chalisgaon', state: 'Maharashtra', x: 24, y: 56, activeProjects: ['The Crest Resto-Bar', 'Naveen’s Den 3BHK Home'], type: 'Dining Spaces & Family Homes' },
  { name: 'Ahmedabad', state: 'Gujarat', x: 16, y: 48, activeProjects: ['Modern Commercial & Office Developments'], type: 'Workplaces & Commercial' },
  { name: 'Lucknow', state: 'Uttar Pradesh', x: 42, y: 35, activeProjects: ['Hospitality & Family Living Spaces'], type: 'Restaurants & Homes' },
  { name: 'Hyderabad', state: 'Telangana', x: 36, y: 66, activeProjects: ['Complete Turnkey Home Builds'], type: 'Private Residences' },
  { name: 'Bangalore', state: 'Karnataka', x: 33, y: 80, activeProjects: ['Modern Family Bungalows & Interiors'], type: 'Bungalows & Modern Interiors' },
  { name: 'Dharwad', state: 'Karnataka', x: 25, y: 72, activeProjects: ['Airani Mane (4-Bedroom House)', 'Patil House'], type: 'Brick & Concrete Homes' }
];

export const PRESENCE_STATS = [
  { value: '10 +', label: 'cities across India', sublabel: 'Where we build' },
  { value: '25 +', label: 'projects designed', sublabel: 'Homes, offices & stays' },
  { value: '1', label: 'clear vision: design that feels great', sublabel: 'Our guiding principle' },
  { value: '98%', label: 'client satisfaction', sublabel: 'Happy homeowners' },
  { value: '15 +', label: 'projects under construction', sublabel: 'Active on site today' },
  { value: '10 +', label: 'projects completed & handed over', sublabel: 'Lived in & loved' }
];

export const SECTORS = [
  { id: 'commercial', title: 'Offices & Workspaces', iconName: 'Briefcase' },
  { id: 'res-interiors', title: 'Home Interiors', iconName: 'Home' },
  { id: 'hospitality', title: 'Restaurants & Stays', iconName: 'UtensilsCrossed' },
  { id: 'res-buildings', title: 'Apartment Buildings', iconName: 'Building2' },
  { id: 'res-colonies', title: 'Gated Villa Colonies', iconName: 'Compass' },
  { id: 'res-bungalows', title: 'Private Bungalows', iconName: 'Trees' }
];

export const PRESENCE_QUOTE = 'Every space tells a story. We design homes and places you will love coming back to.';
