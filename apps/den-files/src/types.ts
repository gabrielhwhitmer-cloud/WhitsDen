export type NavSection = 
  | 'home' 
  | 'memaws' 
  | 'letters' 
  | 'kitchen' 
  | 'traditions' 
  | 'custom-list' 
  | 'scrapbook' 
  | 'about'
  | 'kits' // backwards-compatibility alias for traditions
  | 'kit-builder' // backwards-compatibility alias for custom-list
  | 'journal' 
  | 'ledger';

export interface WelcomeLetter {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  setting: string;
  date: string;
  envelopeNote: string;
  content: string[];
  postscript?: string;
  stampIcon: string;
  paperTone: 'parchment' | 'cream' | 'yellow-pad' | 'kraft';
  audioClipDuration?: string;
  /** Shown only during this season (December for 'christmas'). */
  season?: 'christmas';
}

export interface TraditionItem {
  id: string;
  name: string;
  category: 'comfort' | 'storytelling' | 'kitchen' | 'outdoor' | 'kids' | 'keepsake';
  storyWhy: string;
  memorySnippet: string;
  tag: string;
  essential?: boolean;
}

// For backwards compatibility and rich tradition bags
export type KitItem = TraditionItem & { weightOz?: number; description?: string };

export interface TraditionBag {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  traditionCategory: 'Family & Porch' | 'Kids & Little Paws' | 'Sunday Dinner' | 'Papaw’s Woodshop' | 'Backroads & Creek';
  story: string;
  image: string;
  badge?: string;
  carrierType: string;
  items: TraditionItem[];
  familyMemories: string[];
  memawAdvice: string;
  vibe: string;
}

// Backwards compatibility alias
export type WhitsKit = TraditionBag & {
  category?: any;
  dimensions?: string;
  totalWeight?: string;
  idealFor?: string[];
  description?: string;
};

export interface CustomPackingList {
  id: string;
  title: string;
  plannerName: string;
  tripLength: 'day' | 'overnight' | 'weekend';
  paperStyle: 'ruled' | 'parchment' | 'yellow-pad';
  introNote: string;
  items: { id: string; text: string; category: string; checked: boolean; note?: string }[];
  createdAt: string;
}

// Backwards compatibility alias for custom kit
export type CustomKit = CustomPackingList & {
  name?: string;
  creatorName?: string;
  containerType?: string;
  colorTheme?: string;
  notes?: string;
};

export type PackingSection = 
  | 'absolutes'
  | 'night-before'
  | 'documents'
  | 'medicine'
  | 'vehicle'
  | 'little-ones'
  | 'pets'
  | 'food'
  | 'entertainment'
  | 'dont-forget'
  | 'clothes'
  | 'toiletries'
  | 'car'
  | 'nice-to-have'
  | 'leaving'
  | 'adventure'
  | 'make-memaw-smile'
  | 'overnight';

export type PackingCategory = 
  | 'absolutes'
  | 'night-before'
  | 'documents'
  | 'medicine'
  | 'vehicle'
  | 'little-ones'
  | 'pets'
  | 'food'
  | 'entertainment'
  | 'clothes'
  | 'toiletries'
  | 'car'
  | 'nice-to-have'
  | 'leaving'
  | 'dont-forget'
  | 'adventure'
  | 'make-memaw-smile'
  | 'overnight'
  | 'essentials' 
  | 'treats' 
  | 'comfort' 
  | 'roadtrip' 
  | 'keepsakes' 
  | 'kids' 
  | 'clothing';

export interface PackingItem {
  id: string;
  text: string;
  category: PackingCategory;
  section?: PackingSection;
  subType?: 'clothing' | 'essentials' | 'roadtrip' | 'kids' | 'keepsakes' | 'treats' | 'comfort' | 'sleep';
  tripType: 'both' | 'day' | 'overnight';
  forWhom: 'all' | 'kids' | 'grownups';
  packed: boolean;
  notes?: string;
  tip?: string;
  isKidEssential?: boolean;
  isDiaperRelated?: boolean;
  isCustom?: boolean;
}

export interface MemawRecipe {
  id: string;
  title: string;
  subtitle?: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  yieldUnit?: string;
  yieldText?: string;
  category: 'Sweet Treats & Candy' | 'Sunday Dinner' | 'Heirloom Baking' | 'Porch Refreshments';
  isHoneyTreat?: boolean;
  /** Shown only during this season (December for 'christmas'). */
  season?: 'christmas';
  story: string;
  handwrittenSecret: string;
  ingredients: { amount: string; unit?: string; item: string; note?: string }[];
  instructions: string[];
  tips: string[];
}

export interface ScrapbookMemory {
  id: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  tags: string[];
  imageUrl?: string;
  favoriteMoments?: string[];
}

export interface JournalArticle {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: 'Family Heritage' | 'Kitchen Lore' | 'Woodshop Notes' | 'Field & Creek';
  excerpt: string;
  content: string[];
  tags: string[];
  author: string;
}

export interface GuestbookEntry {
  id: string;
  author: string;
  location: string;
  message: string;
  stamp: 'cabin' | 'compass' | 'hammer' | 'heart' | 'mug' | 'tree' | 'honey' | 'pie';
  date: string;
}
