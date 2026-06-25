export type TripType = {
  id: string;
  name: string;
  icon: string;
  remark: string;
  list: string[];
};

export const defaultTrips: TripType[] = [
  { id: 'beach', name: 'Beach', icon: '🌴', remark: 'sun, sand, soft towels', list: ['Swimsuits', 'Sunscreen', 'Cover-ups', 'Sandals', 'Beach bag', 'After-sun lotion'] },
  { id: 'city', name: 'City', icon: '🏙️', remark: 'walkable, polished, ready', list: ['Comfortable shoes', 'Light jacket', 'Crossbody bag', 'Dinner outfit', 'Chargers', 'Reusable bottle'] },
  { id: 'family', name: 'Family', icon: '🧸', remark: 'less chaos, more snacks', list: ['Kids outfits', 'Pajamas', 'Snacks', 'Medicine pouch', 'Entertainment', 'Laundry bag'] },
  { id: 'camping', name: 'Camping', icon: '⛺', remark: 'cozy, outdoorsy, prepared', list: ['Flashlight', 'Bug spray', 'Warm layers', 'First-aid kit', 'Camp shoes', 'Reusable plates'] },
  { id: 'work', name: 'Work', icon: '💼', remark: 'sharp but not overpacked', list: ['Laptop', 'Blazer', 'Notebook', 'Work shoes', 'Presentation outfit', 'Backup charger'] },
  { id: 'weekend', name: 'Weekend', icon: '🧳', remark: 'small bag, good mood', list: ['Two outfits', 'Toiletries', 'Pajamas', 'Book', 'Phone charger', 'Light sweater'] },
];

export const roadmap = [
  'AI category brainstorm from one word',
  'AI-generated icon and cute trip remark',
  'Destination and weather-aware packing suggestions',
  'Family profiles and reusable traveler templates',
  'Affiliate shopping recommendations for missing items',
  'Refill reminders for sunscreen, toiletries, and medicine',
  'Ad slots that can be enabled later without redesigning the app',
  'Premium upgrade path: no ads, saved trips, smarter lists',
  'PWA install support now; Capacitor wrapper later for App Store / Google Play',
  'Optional trip-in-a-suitcase or pre-packed kit concept later',
];
