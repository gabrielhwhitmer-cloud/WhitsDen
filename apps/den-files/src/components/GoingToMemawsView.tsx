import { copyText, downloadText, printText } from '../utils/export';
import React, { useState, useEffect } from 'react';
import { PackingItem, MemawRecipe, ScrapbookMemory } from '../types';
import { MEMAW_HOUSE_RULES, MEMAW_BIG_RULE } from '../data/mockData';
import confetti from 'canvas-confetti';
import { 
  HeartHandshake, 
  CheckSquare, 
  Square, 
  Plus, 
  Trash2, 
  Car, 
  UtensilsCrossed, 
  Image as ImageIcon, 
  Sparkles, 
  RotateCcw, 
  Clock, 
  Users, 
  Timer, 
  Play, 
  Pause, 
  Check, 
  MapPin, 
  Tag, 
  FileText,
  Share2,
  Heart,
  Home,
  BookOpen,
  ChevronDown
} from 'lucide-react';

interface GoingToMemawsViewProps {
  packingItems: PackingItem[];
  onTogglePackingItem: (id: string) => void;
  onAddPackingItem: (
    text: string, 
    category: PackingItem['category'], 
    tripType?: PackingItem['tripType'], 
    forWhom?: PackingItem['forWhom'],
    tip?: string
  ) => void;
  onDeletePackingItem: (id: string) => void;
  onResetPackingList: () => void;
  recipes: MemawRecipe[];
  memories: ScrapbookMemory[];
  onAddMemory: (memory: ScrapbookMemory) => void;
}

type PackingSectionId = 'night-before' | 'absolutes' | 'documents' | 'medicine' | 'vehicle' | 'dont-forget' | 'clothes' | 'toiletries' | 'little-ones' | 'pets' | 'food' | 'car' | 'entertainment' | 'nice-to-have' | 'leaving';

const PACKING_SECTIONS_CONFIG: {
  id: PackingSectionId;
  title: string;
  subtitle: string;
  icon: string;
  badge: string;
  borderTheme: string;
  headerGradient: string;
  badgeColor: string;
}[] = [
  {
    id: 'night-before',
    title: "The Night Before",
    subtitle: "Charge, pack, download, and plan the route",
    icon: "🌙",
    badge: "Prep",
    borderTheme: "border-indigo-900/40",
    headerGradient: "from-indigo-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  },
  {
    id: 'absolutes',
    title: "Absolute Must-Haves",
    subtitle: "The things that ruin a trip if you forget them",
    icon: "🚨",
    badge: "Must Have",
    borderTheme: "border-red-900/40",
    headerGradient: "from-red-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-red-500/15 text-red-300 border-red-500/30",
  },
  {
    id: 'documents',
    title: "Money & Papers",
    subtitle: "IDs, cards, insurance, and numbers to have on hand",
    icon: "🪪",
    badge: "Papers",
    borderTheme: "border-amber-900/40",
    headerGradient: "from-amber-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  {
    id: 'medicine',
    title: "Medicine & First Aid",
    subtitle: "What to have if someone gets sick or hurt",
    icon: "🩹",
    badge: "Health",
    borderTheme: "border-rose-900/40",
    headerGradient: "from-rose-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  },
  {
    id: 'vehicle',
    title: "Check the Car",
    subtitle: "Tires, fluids, lights, and a roadside kit",
    icon: "🚗",
    badge: "Car Check",
    borderTheme: "border-slate-700/50",
    headerGradient: "from-slate-900/60 via-stone-900 to-stone-900",
    badgeColor: "bg-slate-500/15 text-slate-300 border-slate-500/30",
  },
  {
    id: 'dont-forget',
    title: "Don’t Forget",
    subtitle: "The stuff people usually leave on the counter",
    icon: "📌",
    badge: "Easy to Forget",
    borderTheme: "border-amber-900/40",
    headerGradient: "from-amber-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  {
    id: 'clothes',
    title: "Clothes",
    subtitle: "Pack a little extra of the basics",
    icon: "👕",
    badge: "Wear",
    borderTheme: "border-sky-900/40",
    headerGradient: "from-sky-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  },
  {
    id: 'toiletries',
    title: "Toiletries",
    subtitle: "Everything for the bathroom and the shower",
    icon: "🧼",
    badge: "Fresh",
    borderTheme: "border-teal-900/40",
    headerGradient: "from-teal-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-teal-500/15 text-teal-300 border-teal-500/30",
  },
  {
    id: 'little-ones',
    title: "If You Have Little Ones",
    subtitle: "Diapers, bottles, spare outfits, and comfort items",
    icon: "🍼",
    badge: "Babies & Toddlers",
    borderTheme: "border-pink-900/40",
    headerGradient: "from-pink-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-pink-500/15 text-pink-300 border-pink-500/30",
  },
  {
    id: 'pets',
    title: "If You Have a Pet",
    subtitle: "Food, leash, records, and a safe ride",
    icon: "🐾",
    badge: "Pets",
    borderTheme: "border-orange-900/40",
    headerGradient: "from-orange-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  },
  {
    id: 'food',
    title: "Food & Drinks",
    subtitle: "A cooler, snacks, and everything for a picnic stop",
    icon: "🥪",
    badge: "Eat",
    borderTheme: "border-lime-900/40",
    headerGradient: "from-lime-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-lime-500/15 text-lime-300 border-lime-500/30",
  },
  {
    id: 'car',
    title: "In the Car",
    subtitle: "Comfort and cleanup for the ride",
    icon: "🛋️",
    badge: "On the Road",
    borderTheme: "border-emerald-900/40",
    headerGradient: "from-emerald-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  {
    id: 'entertainment',
    title: "Entertainment",
    subtitle: "Games, books, and music for the ride",
    icon: "🎲",
    badge: "Fun",
    borderTheme: "border-violet-900/40",
    headerGradient: "from-violet-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  },
  {
    id: 'nice-to-have',
    title: "Nice to Have",
    subtitle: "Small extras that make the trip better",
    icon: "🌟",
    badge: "Extras",
    borderTheme: "border-yellow-900/40",
    headerGradient: "from-yellow-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-yellow-500/15 text-yellow-300 border-yellow-500/30",
  },
  {
    id: 'leaving',
    title: "Before You Leave the House",
    subtitle: "A quick check before you lock the door",
    icon: "🔑",
    badge: "Last Check",
    borderTheme: "border-cyan-900/40",
    headerGradient: "from-cyan-950/40 via-stone-900 to-stone-900",
    badgeColor: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  },
];

const WaterTowerIcon: React.FC<{ isMarked?: boolean }> = ({ isMarked }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`w-7 h-7 transition-transform group-hover:scale-110 ${
      isMarked ? 'text-stone-950 stroke-[2.2]' : 'text-sky-300'
    }`}
  >
    {/* Tank Body: Elevated cylinder/tank with dome */}
    <ellipse cx="12" cy="6" rx="5.5" ry="2.5" fill="currentColor" fillOpacity={isMarked ? '0.25' : '0.2'} />
    <path d="M6.5 6v4.5c0 1.38 2.46 2.5 5.5 2.5s5.5-1.12 5.5-2.5V6" fill="currentColor" fillOpacity={isMarked ? '0.25' : '0.2'} />
    <ellipse cx="12" cy="6" rx="5.5" ry="2.5" />
    <ellipse cx="12" cy="10.5" rx="5.5" ry="2.5" />
    {/* 4 Steel Tower Support Legs */}
    <line x1="7.5" y1="13" x2="5.5" y2="22" />
    <line x1="16.5" y1="13" x2="18.5" y2="22" />
    <line x1="10.5" y1="13" x2="9.5" y2="22" />
    <line x1="13.5" y1="13" x2="14.5" y2="22" />
    {/* Horizontal and Cross Bracing */}
    <line x1="6.8" y1="17.5" x2="17.2" y2="17.5" />
    <line x1="6.8" y1="17.5" x2="18.5" y2="22" />
    <line x1="17.2" y1="17.5" x2="5.5" y2="22" />
  </svg>
);

const AmericanFlagIcon: React.FC<{ isMarked?: boolean }> = ({ isMarked }) => (
  <svg 
    viewBox="0 0 24 24" 
    className="w-7 h-6 transition-transform group-hover:scale-110 drop-shadow-sm my-0.5"
  >
    {/* Flagpole */}
    <line x1="2.5" y1="2" x2="2.5" y2="22" stroke={isMarked ? "#1c1917" : "#d6d3d1"} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="2.5" cy="2" r="1.2" fill={isMarked ? "#1c1917" : "#f59e0b"} />
    
    {/* Flag Cloth with Red and White Stripes */}
    <g transform="translate(3.5, 3)">
      <rect width="18" height="12" rx="0.75" fill="#dc2626" />
      {/* 3 alternating white stripes */}
      <rect y="1.85" width="18" height="1.85" fill="#ffffff" />
      <rect y="5.54" width="18" height="1.85" fill="#ffffff" />
      <rect y="9.23" width="18" height="1.85" fill="#ffffff" />
      {/* Blue Canton Box */}
      <rect width="8" height="6.5" rx="0.5" fill="#1d4ed8" />
      {/* White Stars */}
      <circle cx="2.2" cy="2" r="0.65" fill="#ffffff" />
      <circle cx="5.8" cy="2" r="0.65" fill="#ffffff" />
      <circle cx="4" cy="3.25" r="0.65" fill="#ffffff" />
      <circle cx="2.2" cy="4.5" r="0.65" fill="#ffffff" />
      <circle cx="5.8" cy="4.5" r="0.65" fill="#ffffff" />
      {/* Crisp Outline */}
      <rect width="18" height="12" rx="0.75" fill="none" stroke={isMarked ? "#1c1917" : "#57534e"} strokeWidth="0.6" />
    </g>
  </svg>
);

interface BingoTile {
  text: string;
  icon?: string;
  isWaterTower?: boolean;
  isAmericanFlag?: boolean;
  isSpecial?: boolean;
  isFree?: boolean;
}

// 5x5 Classic Bingo Layout (25 tiles) with Free Space positioned in the exact geometric center (Index 12: Row 3, Column 3)
// Carefully balanced with ~75% common roadside finds + ~25% special backroad discoveries
const CAR_BINGO_TILES: BingoTile[] = [
  // --- ROW 1 (0 to 4) ---
  { text: 'Tractor', icon: '🚜' },
  { text: 'Water Tower', isWaterTower: true, isSpecial: true },
  { text: 'Dog in a Car', icon: '🐶' },
  { text: 'Old Wooden Barn', icon: '🛖', isSpecial: true },
  { text: 'School Bus', icon: '🚌' },

  // --- ROW 2 (5 to 9) ---
  { text: 'Cows on Hillside', icon: '🐄' },
  { text: 'American Flag', isAmericanFlag: true },
  { text: 'Motorcycle', icon: '🏍️' },
  { text: 'Hay Bales', icon: '🌾' },
  { text: 'Police or Fire Truck', icon: '🚒' },

  // --- ROW 3 (10 to 14) — FREE SPACE IN EXACT CENTER AT INDEX 12 ---
  { text: 'Roadside Peach Stand', icon: '🍑' },
  { text: 'Red Classic Pickup', icon: '🛻', isSpecial: true },
  { text: 'FREE SPACE (Memaw’s Porch)', icon: '🏡', isFree: true },
  { text: 'Horses in Pasture', icon: '🐎' },
  { text: 'Bridge over River', icon: '🌉', isSpecial: true },

  // --- ROW 4 (15 to 19) ---
  { text: 'Out-of-State Plate', icon: '🚘' },
  { text: 'Train Crossing', icon: '🚂', isSpecial: true },
  { text: 'Deer or Wild Turkeys', icon: '🦌' },
  { text: 'Camper or RV', icon: '🚐' },
  { text: 'Windmill or Grain Silo', icon: '🌾', isSpecial: true },

  // --- ROW 5 (20 to 24) ---
  { text: 'Construction Digger', icon: '🚧' },
  { text: 'Gravel Country Church', icon: '⛪', isSpecial: true },
  { text: 'Mailbox with Flag Up', icon: '📬' },
  { text: 'Big Semi Truck', icon: '🚛' },
  { text: 'Wildflower Patch', icon: '🌻' },
];

const ROAD_TRIP_QUESTIONS = [
  "What is the first thing you want to eat as soon as you walk through Memaw’s screen door?",
  "What is the funniest memory you have from previous holiday dinners?",
  "If Memaw asked you to sing a song on the front porch, what are you singing?",
  "What old family heirloom in her house do you find most fascinating?",
  "Which road trip snack is an absolute non-negotiable for this highway stretch?",
  "What advice has Memaw given you that you still think about regularly?",
];

export const GoingToMemawsView: React.FC<GoingToMemawsViewProps> = ({
  packingItems,
  onTogglePackingItem,
  onAddPackingItem,
  onDeletePackingItem,
  onResetPackingList,
  recipes,
  memories,
  onAddMemory,
}) => {
  const [activeTab, setActiveTab] = useState<'pack' | 'rules' | 'roadtrip' | 'kitchen' | 'scrapbook'>('pack');

  // Packing list state & filtering
  const [tripTypeFilter, setTripTypeFilter] = useState<'all' | 'day' | 'overnight'>('all');
  const [sectionFilter, setSectionFilter] = useState<'all' | PackingSectionId>('all');

  // Which checklist sections are open
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ 'absolutes': true });
  const toggleSection = (id: string) => setOpenSections((p) => ({ ...p, [id]: !p[id] }));

  // Custom Item Form
  const [newItemText, setNewItemText] = useState('');
  const [newItemTip, setNewItemTip] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<PackingItem['category']>('dont-forget');
  const [newItemTripType, setNewItemTripType] = useState<PackingItem['tripType']>('both');
  const [newItemForWhom, setNewItemForWhom] = useState<PackingItem['forWhom']>('all');
  const [copiedChecklist, setCopiedChecklist] = useState(false);

  // Road trip game state (Index 12 is the exact center FREE SPACE in 5x5 grid)
  const [bingoState, setBingoState] = useState<Record<number, boolean>>({ 12: true });
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  // Recipe viewer state
  const [selectedRecipe, setSelectedRecipe] = useState<MemawRecipe>(recipes[0]);
  const [recipeTimerSeconds, setRecipeTimerSeconds] = useState<number | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Memory creation modal state
  const [memoryModalOpen, setMemoryModalOpen] = useState(false);
  const [newMemTitle, setNewMemTitle] = useState('');
  const [newMemLocation, setNewMemLocation] = useState('Memaw’s Porch');
  const [newMemCaption, setNewMemCaption] = useState('');
  const [newMemMoments, setNewMemMoments] = useState('');

  // Helper to resolve an item's canonical section
  const getItemSection = (item: PackingItem): PackingSectionId => {
    const known = PACKING_SECTIONS_CONFIG.some((s) => s.id === item.section);
    if (item.section && known) return item.section as PackingSectionId;
    if (item.category === 'overnight' || item.tripType === 'overnight') return 'clothes';
    if (item.category === 'treats' || item.category === 'keepsakes' || item.category === 'make-memaw-smile') return 'nice-to-have';
    if (item.category === 'roadtrip' || item.category === 'adventure') return 'car';
    return 'dont-forget';
  };

  // Filter items based on active criteria
  const filteredPackingItems = packingItems.filter((item) => {
    // Section Filter
    const itemSec = getItemSection(item);
    if (sectionFilter !== 'all' && itemSec !== sectionFilter) {
      return false;
    }

    // Trip type check
    const matchTrip = 
      tripTypeFilter === 'all' || 
      item.tripType === 'both' || 
      item.tripType === tripTypeFilter;

    return matchTrip;
  });

  const packedCount = filteredPackingItems.filter((i) => i.packed).length;
  const totalCount = filteredPackingItems.length;
  const progressPercent = totalCount > 0 ? Math.round((packedCount / totalCount) * 100) : 0;

  // Celebrate on 100% packed
  useEffect(() => {
    if (progressPercent === 100 && totalCount > 0) {
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ea580c', '#d97706', '#fbbf24', '#16a34a'],
        });
      } catch {
        // ignore
      }
    }
  }, [progressPercent, totalCount]);

  // Kitchen Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && recipeTimerSeconds !== null && recipeTimerSeconds > 0) {
      interval = setInterval(() => {
        setRecipeTimerSeconds((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
      }, 1000);
    } else if (recipeTimerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      try {
        confetti({ particleCount: 50, spread: 50 });
      } catch {}
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, recipeTimerSeconds]);

  const handleToggleBingo = (idx: number) => {
    const BINGO_LINES = [
      // Rows
      [0, 1, 2, 3, 4],
      [5, 6, 7, 8, 9],
      [10, 11, 12, 13, 14],
      [15, 16, 17, 18, 19],
      [20, 21, 22, 23, 24],
      // Columns
      [0, 5, 10, 15, 20],
      [1, 6, 11, 16, 21],
      [2, 7, 12, 17, 22],
      [3, 8, 13, 18, 23],
      [4, 9, 14, 19, 24],
      // Diagonals
      [0, 6, 12, 18, 24],
      [4, 8, 12, 16, 20],
    ];

    setBingoState((prev) => {
      const nextState = {
        ...prev,
        [idx]: !prev[idx],
      };
      if (!prev[idx]) {
        const completedLine = BINGO_LINES.some((line) => line.every((cell) => nextState[cell]));
        if (completedLine) {
          try {
            confetti({
              particleCount: 75,
              spread: 65,
              origin: { y: 0.65 },
              colors: ['#ea580c', '#d97706', '#fbbf24', '#22c55e', '#38bdf8'],
            });
          } catch {}
        }
      }
      return nextState;
    });
  };

  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    onAddPackingItem(
      newItemText.trim(), 
      newItemCategory, 
      newItemTripType, 
      newItemForWhom,
      newItemTip.trim() || undefined
    );
    setNewItemText('');
    setNewItemTip('');
  };

  const getPackingListText = () => {
    const tripLabel = tripTypeFilter === 'day' ? 'DAY VISIT' : tripTypeFilter === 'overnight' ? 'OVERNIGHT SLEEPOVER' : 'COMPLETE TRIP';
    
    let text = `ROAD TRIP PACKING LIST — ${tripLabel}\n` +
      `Progress: ${packedCount}/${totalCount} Packed (${progressPercent}%)\n\n`;

    PACKING_SECTIONS_CONFIG.forEach((sec) => {
      const secItems = filteredPackingItems.filter((i) => getItemSection(i) === sec.id);
      if (secItems.length > 0) {
        text += `\n${sec.icon} ${sec.title.toUpperCase()}:\n`;
        secItems.forEach((i) => {
          text += `[${i.packed ? 'X' : ' '}] ${i.text}`;
          if (i.tip) text += ` — Tip: "${i.tip}"`;
          text += `\n`;
        });
      }
    });

    text += `\n“In this house, you are loved. Even when you make a mistake.”\nCurated with love at whitsden.com`;

    return text;
  };

  const handleCopyPackingList = async () => {
    if (!(await copyText(getPackingListText()))) return;
    setCopiedChecklist(true);
    setTimeout(() => setCopiedChecklist(false), 2500);
  };

  const handleCreateMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemTitle.trim()) return;

    const newMemory: ScrapbookMemory = {
      id: `mem-${Date.now()}`,
      title: newMemTitle.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      location: newMemLocation.trim() || 'Memaw’s House',
      caption: newMemCaption.trim() || 'Another unforgettable family moment.',
      tags: ['Family', 'Memaw', 'The Den Files'],
      imageUrl: '/assets/photos/1511632765486-a01980e01a18.webp',
      favoriteMoments: newMemMoments.split(',').map((s) => s.trim()).filter(Boolean),
    };

    onAddMemory(newMemory);
    setMemoryModalOpen(false);
    setNewMemTitle('');
    setNewMemCaption('');
    setNewMemMoments('');
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950/80 rounded-3xl p-6 sm:p-10 border border-amber-900/50 relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono-code">
            <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
            <span>HEIRLOOM TRADITIONS & TRAVEL HUB</span>
          </div>

          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-50">
            Going To Memaw’s
          </h1>

          <p className="text-amber-100/90 text-sm sm:text-base leading-relaxed">
            Whether you're packing for the road, playing car bingo on the backroads, baking Sweet Treats, or logging porch memories — everything you need for the journey is right here.
          </p>

          {/* Sub Navigation Tabs */}
          <div className="pt-2 flex flex-wrap gap-2">
            {[
              { id: 'pack', label: 'Road Trip Packing List', icon: <CheckSquare className="w-4 h-4" /> },
              { id: 'rules', label: 'Memaw’s House Rules', icon: <Home className="w-4 h-4" /> },
              { id: 'roadtrip', label: 'Car Bingo & Road Games', icon: <Car className="w-4 h-4" /> },
              { id: 'kitchen', label: 'Memaw’s Kitchen Recipes', icon: <UtensilsCrossed className="w-4 h-4" /> },
              { id: 'scrapbook', label: 'Porch Memory Scrapbook', icon: <ImageIcon className="w-4 h-4" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                id={`memaw-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-stone-950 shadow-md scale-[1.02]'
                    : 'bg-stone-900/80 text-stone-300 hover:bg-stone-800 hover:text-white border border-stone-800'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TAB 1: Packing Hub (Day Visit vs Overnight Stay) */}
      {activeTab === 'pack' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Packing checklist */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-stone-900/80 rounded-3xl p-6 sm:p-8 border border-stone-800 space-y-6 shadow-lg">
              {/* Header & Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">🧳</span>
                    <h3 className="font-serif-heading text-2xl font-bold text-stone-100">
                      Road Trip Packing Checklist
                    </h3>
                  </div>
                  <p className="text-xs text-stone-400">
                    Pick a day trip or an overnight, then tick things off as you pack. Your checkmarks stay on your own phone and are never sent anywhere.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleCopyPackingList}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium transition-colors border border-stone-700/50"
                  >
                    {copiedChecklist ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                    <span>{copiedChecklist ? 'Copied!' : 'Copy'}</span>
                  </button>

                  <button type="button" onClick={() => downloadText('Road Trip Packing List.txt', getPackingListText())}
                    className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium border border-stone-700/50">
                    Download
                  </button>
                  <button type="button" onClick={() => printText(getPackingListText())}
                    className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium border border-stone-700/50">
                    Print
                  </button>
                  <button
                    onClick={onResetPackingList}
                    className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-stone-200 transition-colors border border-stone-700/50"
                    title="Reset All Checkboxes"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Filters & Control Bar */}
              <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-4">
                {/* 1. Category / Section Tabs */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono-code uppercase text-amber-400 font-bold tracking-wider">
                      Browse By Category:
                    </span>
                    <span className="text-[11px] text-stone-500 font-mono-code">
                      15 Checklists
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => setSectionFilter('all')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        sectionFilter === 'all'
                          ? 'bg-amber-500 text-stone-950 font-bold shadow'
                          : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
                      }`}
                    >
                      All Categories ({packingItems.length})
                    </button>
                    {PACKING_SECTIONS_CONFIG.map((sec) => {
                      const count = packingItems.filter((i) => getItemSection(i) === sec.id).length;
                      const isSelected = sectionFilter === sec.id;
                      return (
                        <button
                          key={sec.id}
                          onClick={() => setSectionFilter(sec.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-amber-600 text-stone-950 font-bold shadow'
                              : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
                          }`}
                        >
                          <span>{sec.icon}</span>
                          <span>{sec.title}</span>
                          <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-stone-950/40 text-stone-950' : 'bg-stone-800 text-stone-400'}`}>
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Trip Type, Audience, and Diaper Stage Toggles */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-stone-850">
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Trip Mode */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono-code uppercase text-stone-400 font-medium">Trip:</span>
                      <div className="inline-flex rounded-xl bg-stone-900 p-1 border border-stone-800 text-xs">
                        <button
                          onClick={() => setTripTypeFilter('all')}
                          className={`px-2.5 py-1 rounded-lg transition-all ${
                            tripTypeFilter === 'all' ? 'bg-amber-600 text-stone-950 font-bold shadow' : 'text-stone-400'
                          }`}
                        >
                          Both
                        </button>
                        <button
                          onClick={() => setTripTypeFilter('day')}
                          className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
                            tripTypeFilter === 'day' ? 'bg-amber-600 text-stone-950 font-bold shadow' : 'text-stone-400'
                          }`}
                        >
                          <span>☀️</span>
                          <span>Day Only</span>
                        </button>
                        <button
                          onClick={() => setTripTypeFilter('overnight')}
                          className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
                            tripTypeFilter === 'overnight' ? 'bg-amber-600 text-stone-950 font-bold shadow' : 'text-stone-400'
                          }`}
                        >
                          <span>🌙</span>
                          <span>Overnight</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Helpful mode descriptor */}
                <div className="text-[11px] text-stone-400 bg-stone-900/60 px-3.5 py-2.5 rounded-xl border border-stone-850 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {sectionFilter !== 'all' ? (
                      <span>{PACKING_SECTIONS_CONFIG.find((s) => s.id === sectionFilter)?.icon} <strong>{PACKING_SECTIONS_CONFIG.find((s) => s.id === sectionFilter)?.title}:</strong> {PACKING_SECTIONS_CONFIG.find((s) => s.id === sectionFilter)?.subtitle}.</span>
                    ) : tripTypeFilter === 'day' ? (
                      <span>☀️ <strong>Day Trip:</strong> Only the items you need for a trip home the same day.</span>
                    ) : tripTypeFilter === 'overnight' ? (
                      <span>🌙 <strong>Overnight:</strong> Everything for the trip, including pajamas and bedtime items.</span>
                    ) : (
                      <span>🎒 <strong>Road Trip List:</strong> Fifteen checklists you can open one at a time. Tap a heading to open it.</span>
                    )}
                  </div>
                  <span className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setOpenSections(Object.fromEntries(PACKING_SECTIONS_CONFIG.map((s) => [s.id, true])))}
                      className="text-amber-300 underline underline-offset-2"
                    >
                      Open all
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenSections({})}
                      className="text-amber-300 underline underline-offset-2"
                    >
                      Close all
                    </button>
                    <span className="text-amber-400/90 font-mono-code font-bold">
                      {filteredPackingItems.length} items shown
                    </span>
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono-code">
                  <span className="text-stone-400">Packed & Ready to Load:</span>
                  <span className="font-bold text-amber-300">
                    {packedCount} / {totalCount} Packed ({progressPercent}%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-stone-900 overflow-hidden border border-stone-800">
                  <div
                    className="h-full bg-gradient-to-r from-amber-600 via-amber-500 to-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Grouped Category Sections */}
              <div className="space-y-6">
                {filteredPackingItems.length === 0 ? (
                  <div className="p-8 text-center bg-stone-950/50 rounded-2xl border border-stone-800 text-stone-400 text-xs">
                    No packing items matching this filter combination. Try selecting "All Categories".
                  </div>
                ) : (
                  PACKING_SECTIONS_CONFIG.map((sec) => {
                    const secItems = filteredPackingItems.filter((i) => getItemSection(i) === sec.id);
                    if (secItems.length === 0) return null;

                    const secPackedCount = secItems.filter((i) => i.packed).length;
                    const secTotalCount = secItems.length;
                    const isAllSecPacked = secPackedCount === secTotalCount;
                    const isOpen = sectionFilter !== 'all' || !!openSections[sec.id];

                    return (
                      <div
                        key={sec.id}
                        id={`packing-section-${sec.id}`}
                        className={`rounded-2xl border ${sec.borderTheme} bg-stone-950/60 overflow-hidden shadow-sm space-y-2`}
                      >
                        {/* Section Header */}
                        <button
                          type="button"
                          onClick={() => toggleSection(sec.id)}
                          aria-expanded={isOpen}
                          className={`w-full text-left p-4 bg-gradient-to-r ${sec.headerGradient} ${isOpen ? 'border-b border-stone-800/80' : ''} flex flex-wrap items-center justify-between gap-3 cursor-pointer`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{sec.icon}</span>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-serif-heading text-lg font-bold text-stone-100">
                                  {sec.title}
                                </h4>
                                <span className={`text-[10px] font-mono-code px-2 py-0.5 rounded-full border ${sec.badgeColor} uppercase font-bold`}>
                                  {sec.badge}
                                </span>
                              </div>
                              <p className="text-[11px] text-stone-400 leading-tight">
                                {sec.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono-code text-stone-400 bg-stone-900/80 px-2.5 py-1 rounded-lg border border-stone-800">
                              <strong className="text-amber-300">{secPackedCount}</strong>/{secTotalCount} Packed
                            </span>
                            <ChevronDown className={`w-5 h-5 text-amber-300 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                          </div>
                        </button>

                        {/* Items in Section */}
                        {isOpen && (<div className="p-3 space-y-2">
                          {secItems.map((item) => (
                            <div
                              key={item.id}
                              id={`packing-item-${item.id}`}
                              onClick={() => onTogglePackingItem(item.id)}
                              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                                item.packed
                                  ? 'bg-amber-950/15 border-amber-900/30 text-stone-400'
                                  : 'bg-stone-900/70 border-stone-800 hover:border-amber-700/50 text-stone-200'
                              }`}
                            >
                              <div className="flex items-start sm:items-center gap-3">
                                <button type="button" className="text-amber-400 shrink-0 mt-0.5 sm:mt-0">
                                  {item.packed ? (
                                    <CheckSquare className="w-5 h-5 text-amber-400" />
                                  ) : (
                                    <Square className="w-5 h-5 text-stone-600 hover:text-stone-400" />
                                  )}
                                </button>

                                <div className="space-y-1">
                                  <span className={`text-sm block leading-snug ${item.packed ? 'line-through opacity-70' : 'font-medium'}`}>
                                    {item.text}
                                  </span>

                                  {/* Insightful & humorous tip quote */}
                                  {item.tip && (
                                    <div className="text-[11px] text-amber-300/90 italic flex items-center gap-1.5 font-serif-heading">
                                      <span className="text-amber-400 shrink-0 text-xs">💡</span>
                                      <span>"{item.tip}"</span>
                                    </div>
                                  )}

                                  {/* Badges / metadata */}
                                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono-code pt-0.5">
                                    {item.isKidEssential && (
                                      <span className="text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-600/40 font-bold flex items-center gap-1">
                                        <span>🦊</span>
                                        <span>Kid Essential</span>
                                      </span>
                                    )}
                                    {item.tripType === 'overnight' && (
                                      <span className="text-indigo-300 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-700/40 flex items-center gap-1">
                                        <span>🌙</span>
                                        <span>Overnight Only</span>
                                      </span>
                                    )}
                                    {item.subType && (
                                      <span className="text-stone-400 bg-stone-800/80 px-2 py-0.5 rounded border border-stone-700/50 uppercase">
                                        {item.subType}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center pl-8 sm:pl-0">
                                {item.isCustom && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onDeletePackingItem(item.id);
                                    }}
                                    className="p-1 text-stone-500 hover:text-red-400 transition-colors"
                                    title="Delete custom item"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>)}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Add Custom Item form */}
              <form onSubmit={handleAddNewItem} className="pt-6 border-t border-stone-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-code uppercase text-amber-400 font-semibold flex items-center gap-1.5">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Custom Packing Item:</span>
                  </span>
                  <span className="text-[11px] text-stone-500 font-mono-code">
                    Assigns directly into your preferred category
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <input
                    type="text"
                    placeholder="Item name (e.g. Sourdough starter, baby monitor, sourwood honey jar...)"
                    value={newItemText}
                    onChange={(e) => setNewItemText(e.target.value)}
                    className="sm:col-span-6 px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-sm focus:border-amber-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Optional tip or note (e.g. Keep chilled in ice cooler)"
                    value={newItemTip}
                    onChange={(e) => setNewItemTip(e.target.value)}
                    className="sm:col-span-6 px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value as any)}
                    className="px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 text-xs font-mono-code focus:outline-none"
                  >
                    <option value="absolutes">🚨 Absolute Must-Haves</option>
                    <option value="dont-forget">📌 Don’t Forget</option>
                    <option value="clothes">👕 Clothes</option>
                    <option value="toiletries">🧼 Toiletries</option>
                    <option value="car">🚗 In the Car</option>
                    <option value="nice-to-have">🌟 Nice to Have</option>
                    <option value="leaving">🔑 Before You Leave the House</option>
                  </select>

                  <select
                    value={newItemTripType}
                    onChange={(e) => setNewItemTripType(e.target.value as any)}
                    className="px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 text-xs font-mono-code focus:outline-none"
                  >
                    <option value="both">☀️/🌙 Day & Overnight</option>
                    <option value="day">☀️ Day Visit Only</option>
                    <option value="overnight">🌙 Overnight Only</option>
                  </select>

                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow shrink-0 ml-auto"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Item</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Kid-Friendly Kits & Memaw's House Rules */}
          <div className="lg:col-span-4 space-y-6">
            {/* The Little Paws Child Kit Callout */}
            <div className="bg-gradient-to-b from-amber-950/80 to-stone-900/90 rounded-3xl p-6 border border-amber-600/40 space-y-4 shadow-lg relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono-code px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                  🦊 NEW FOR LITTLE ONES
                </span>
                <span className="text-xs text-stone-400 font-mono-code">14.5 oz Light</span>
              </div>

              <div>
                <h4 className="font-serif-heading text-lg font-bold text-amber-100">
                  The Little Paws Explorer Kit
                </h4>
                <p className="text-xs text-amber-200/80 mt-1 leading-relaxed">
                  A lighter, gentler go-bag created specifically for kids staying at Memaw’s house.
                </p>
              </div>

              <div className="space-y-2 text-xs text-stone-300 bg-stone-950/60 p-3.5 rounded-2xl border border-stone-850">
                <div className="flex items-center gap-2 font-medium text-amber-200">
                  <span>📖</span>
                  <span>Amber Bedtime Book Light</span>
                </div>
                <div className="flex items-center gap-2 font-medium text-amber-200">
                  <span>🦊</span>
                  <span>Gripper Fox Paw Sleep Socks</span>
                </div>
                <div className="flex items-center gap-2 font-medium text-amber-200">
                  <span>🖍️</span>
                  <span>Drawing Pad & 6 Beeswax Crayons</span>
                </div>
                <div className="flex items-center gap-2 font-medium text-amber-200">
                  <span>🍯</span>
                  <span>Secret River Rock & Sweet Treat Tin</span>
                </div>
                <div className="flex items-center gap-2 font-medium text-amber-200">
                  <span>🔍</span>
                  <span>Pocket Wood Nature Magnifier</span>
                </div>
              </div>

              <p className="text-[11px] text-stone-400 italic">
                “Everything a child actually needs for bedtime comfort and screened-porch discovery.”
              </p>
            </div>

            {/* Memaw's House Rules Spotlight */}
            <div className="bg-stone-900/80 rounded-3xl p-6 border border-amber-900/40 space-y-4 shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-400 font-serif-heading text-lg font-bold">
                  <span>🦊🏡</span>
                  <span>Memaw’s House Rules</span>
                </div>
                <button
                  onClick={() => setActiveTab('rules')}
                  className="text-[11px] font-mono-code text-amber-400 hover:text-amber-300 underline"
                >
                  View All (12)
                </button>
              </div>

              {/* The Big Rule Banner */}
              <div className="p-3.5 rounded-2xl bg-amber-950/60 border border-amber-500/40 text-center space-y-1">
                <span className="text-[10px] font-mono-code uppercase tracking-wider text-amber-400">The Big Rule</span>
                <p className="font-serif-heading text-xs sm:text-sm font-bold text-amber-100 italic">
                  {MEMAW_BIG_RULE}
                </p>
              </div>

              <ul className="space-y-2.5 text-xs text-stone-300">
                {MEMAW_HOUSE_RULES.slice(0, 3).map((item, idx) => (
                  <li key={idx} className="p-3 rounded-xl bg-stone-950/60 border border-stone-800/80 space-y-0.5">
                    <div className="flex items-center gap-2 font-medium text-amber-200">
                      <span>{item.icon}</span>
                      <span>{item.rule}</span>
                    </div>
                    <p className="text-stone-400 text-[11px] pl-6 italic">
                      {item.subtext}
                    </p>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setActiveTab('rules')}
                className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-stone-750 text-amber-300 text-xs font-semibold flex items-center justify-center gap-2 border border-stone-700 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read All {MEMAW_HOUSE_RULES.length} House Rules</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB: Memaw's House Rules (Dedicated Full View) */}
      {activeTab === 'rules' && (
        <div className="space-y-8">
          {/* Golden Big Rule Hero Card */}
          <div className="rounded-3xl bg-gradient-to-r from-amber-950/90 via-amber-900/60 to-amber-950/90 border-2 border-amber-500/50 p-8 sm:p-10 text-center space-y-3 shadow-2xl relative overflow-hidden">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono-code">
              <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>THE BIG RULE ABOVE ALL OTHERS</span>
            </div>
            
            <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-amber-50 max-w-2xl mx-auto leading-relaxed">
              {MEMAW_BIG_RULE}
            </h2>
            <p className="text-amber-200/80 text-xs font-mono-code">
              🦊🏡 Handcrafted for the family home & screened porch
            </p>
          </div>

          {/* Grid of all 12 House Rules */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MEMAW_HOUSE_RULES.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-stone-900/80 border border-stone-800 hover:border-amber-700/60 transition-all space-y-2 shadow-sm flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-[10px] font-mono-code text-stone-500 font-bold">RULE #{idx + 1}</span>
                  </div>
                  <h4 className="font-serif-heading font-bold text-stone-100 text-base leading-snug group-hover:text-amber-200 transition-colors">
                    {item.rule}
                  </h4>
                </div>
                <p className="text-xs text-stone-300/90 leading-relaxed italic bg-stone-950/50 p-2.5 rounded-xl border border-stone-850">
                  {item.subtext}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Car Bingo & Roadtrip Games */}
      {activeTab === 'roadtrip' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 5x5 Bingo Card */}
          <div className="lg:col-span-8 bg-stone-900/80 rounded-3xl p-5 sm:p-7 border border-stone-800 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-serif-heading text-2xl font-bold text-stone-100 flex items-center gap-2">
                  <span>🚗</span>
                  <span>Backroads Car Bingo</span>
                </h3>
                <p className="text-xs text-amber-200/90 mt-0.5 font-medium">
                  Keep your eyes out the window and see what you can spot on the way to Memaw’s house.
                </p>
              </div>
              <button
                onClick={() => setBingoState({ 12: true })}
                className="text-xs text-stone-400 hover:text-amber-300 font-mono-code px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-800 transition-colors shrink-0 self-start sm:self-auto"
              >
                Reset Board
              </button>
            </div>

            {/* Score & Info Bar */}
            <div className="flex flex-wrap items-center justify-between px-3.5 py-2.5 rounded-xl bg-stone-950/80 border border-stone-850 text-xs font-mono-code gap-2">
              <span className="text-stone-400">
                Found: <strong className="text-amber-400">{Object.values(bingoState).filter(Boolean).length}</strong> / 25 Spots
              </span>
              <span className="text-[11px] text-amber-300/80">
                ⭐ Get 5 in a row (horizontal, vertical, or diagonal) to win!
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
              {CAR_BINGO_TILES.map((tile, idx) => {
                const isMarked = !!bingoState[idx];
                return (
                  <button
                    key={idx}
                    id={`bingo-tile-${idx}`}
                    onClick={() => handleToggleBingo(idx)}
                    className={`h-24 sm:h-28 p-2 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1 relative overflow-hidden group ${
                      tile.isFree
                        ? isMarked
                          ? 'bg-gradient-to-br from-amber-500 to-amber-700 text-stone-950 font-bold border-amber-300 shadow-lg scale-98'
                          : 'bg-amber-950/50 border-amber-500/70 text-amber-200 ring-2 ring-amber-500/30'
                        : isMarked
                        ? 'bg-amber-600 text-stone-950 font-bold border-amber-400 shadow-md scale-95'
                        : 'bg-stone-950/70 border-stone-800 hover:border-amber-600/50 hover:bg-stone-950 text-stone-200'
                    }`}
                  >
                    {/* Badge for Special Finds & Free Space */}
                    {tile.isFree ? (
                      <span className="absolute top-1 left-1.5 text-[8px] font-mono-code px-1.5 py-0.2 rounded-full bg-stone-950/70 text-amber-300 font-bold uppercase tracking-wider">
                        Center Free
                      </span>
                    ) : tile.isSpecial && !isMarked ? (
                      <span className="absolute top-1 right-1.5 text-[7.5px] font-mono-code px-1 rounded bg-amber-950/70 text-amber-400 border border-amber-700/40">
                        ⭐ Special
                      </span>
                    ) : null}

                    {/* Tile Icon */}
                    {tile.isWaterTower ? (
                      <div className="my-0.5">
                        <WaterTowerIcon isMarked={isMarked} />
                      </div>
                    ) : tile.isAmericanFlag ? (
                      <AmericanFlagIcon isMarked={isMarked} />
                    ) : (
                      <span className={`text-xl sm:text-2xl transition-transform group-hover:scale-110 ${isMarked ? 'filter drop-shadow' : ''}`}>
                        {tile.icon}
                      </span>
                    )}

                    {/* Tile Text */}
                    <span className={`text-[11px] sm:text-xs leading-tight px-1 line-clamp-2 ${isMarked ? 'text-stone-950 font-bold' : 'font-medium'}`}>
                      {tile.text}
                    </span>

                    {/* Checked Overlay Checkmark */}
                    {isMarked && (
                      <div className="absolute bottom-1 right-1 flex items-center justify-center w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-stone-950 text-amber-400 shadow">
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Roadtrip Story Starters */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-stone-900/80 rounded-3xl p-6 border border-stone-800 space-y-5">
              <div className="flex items-center gap-2 text-amber-400 font-serif-heading text-lg font-bold">
                <Car className="w-4 h-4" />
                <span>Car Ride Story Prompts</span>
              </div>

              <div className="p-5 rounded-2xl bg-stone-950 border border-amber-900/50 space-y-3 min-h-[140px] flex flex-col justify-center">
                <span className="text-[10px] font-mono-code text-amber-400 uppercase">Question of the Mile:</span>
                <p className="text-sm text-stone-100 font-serif-heading italic leading-relaxed">
                  "{ROAD_TRIP_QUESTIONS[currentQuestionIdx]}"
                </p>
              </div>

              <button
                onClick={() => setCurrentQuestionIdx((prev) => (prev + 1) % ROAD_TRIP_QUESTIONS.length)}
                className="w-full py-2.5 rounded-xl bg-amber-700/40 hover:bg-amber-700/60 border border-amber-600/40 text-amber-200 text-xs font-semibold transition-colors"
              >
                Next Story Question →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Memaw's Kitchen & Heirloom Recipes */}
      {activeTab === 'kitchen' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Recipe Selector Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-mono-code uppercase text-stone-400 px-2">Heirloom Recipe Vault:</h3>
            {recipes.map((rec) => {
              const isSelected = selectedRecipe.id === rec.id;
              return (
                <button
                  key={rec.id}
                  id={`recipe-selector-${rec.id}`}
                  onClick={() => {
                    setSelectedRecipe(rec);
                    setRecipeTimerSeconds(null);
                    setIsTimerRunning(false);
                  }}
                  className={`w-full p-4 rounded-2xl text-left border transition-all space-y-1.5 ${
                    isSelected
                      ? 'bg-amber-950/40 border-amber-500/70 text-stone-100 shadow'
                      : 'bg-stone-900/70 border-stone-800 hover:border-stone-700 text-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-code text-amber-400">{rec.category}</span>
                    <span className="text-stone-400">{rec.prepTime} prep</span>
                  </div>
                  <div className="font-serif-heading text-base font-bold text-stone-100">{rec.title}</div>
                </button>
              );
            })}

            {/* Kitchen Timer Tool */}
            <div className="bg-stone-900/80 rounded-2xl p-4 border border-stone-800 space-y-3 mt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-code text-stone-400 flex items-center gap-1.5">
                  <Timer className="w-3.5 h-3.5 text-amber-400" />
                  <span>KITCHEN TIMER</span>
                </span>
                <span className="font-mono-code text-amber-300 font-bold">
                  {recipeTimerSeconds !== null ? formatTimer(recipeTimerSeconds) : '00:00'}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setRecipeTimerSeconds(10 * 60); // 10 min steep
                    setIsTimerRunning(true);
                  }}
                  className="flex-1 py-1.5 rounded-lg bg-stone-950 hover:bg-stone-800 text-[11px] text-stone-300 font-mono-code"
                >
                  10m (Steep)
                </button>
                <button
                  onClick={() => {
                    setRecipeTimerSeconds(14 * 60); // 14 min biscuits
                    setIsTimerRunning(true);
                  }}
                  className="flex-1 py-1.5 rounded-lg bg-stone-950 hover:bg-stone-800 text-[11px] text-stone-300 font-mono-code"
                >
                  14m (Biscuits)
                </button>
                <button
                  onClick={() => {
                    setRecipeTimerSeconds(45 * 60); // 45 min cobbler
                    setIsTimerRunning(true);
                  }}
                  className="flex-1 py-1.5 rounded-lg bg-stone-950 hover:bg-stone-800 text-[11px] text-stone-300 font-mono-code"
                >
                  45m (Cobbler)
                </button>
              </div>

              {recipeTimerSeconds !== null && (
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="flex-1 py-1.5 rounded-lg bg-amber-600 text-stone-950 text-xs font-bold flex items-center justify-center gap-1"
                  >
                    {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    <span>{isTimerRunning ? 'Pause' : 'Resume'}</span>
                  </button>
                  <button
                    onClick={() => {
                      setRecipeTimerSeconds(null);
                      setIsTimerRunning(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-stone-800 text-stone-400 hover:text-white text-xs"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Main Recipe Card */}
          <div className="lg:col-span-8 bg-stone-900/80 rounded-3xl p-6 sm:p-8 border border-stone-800 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono-code text-amber-400 uppercase tracking-wider">
                {selectedRecipe.category} Recipe
              </span>
              <h2 className="font-serif-heading text-3xl font-bold text-stone-100">
                {selectedRecipe.title}
              </h2>
              <p className="text-stone-300 italic text-sm font-serif-heading">
                "{selectedRecipe.story}"
              </p>
            </div>

            {/* Servings scaler */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-stone-950/70 border border-stone-800 text-xs">
              <div className="flex items-center gap-4 text-stone-300">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  Prep: {selectedRecipe.prepTime}
                </span>
                <span className="flex items-center gap-1">
                  <Timer className="w-3.5 h-3.5 text-amber-400" />
                  Cook: {selectedRecipe.cookTime}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-amber-400" />
                  {selectedRecipe.yieldUnit === 'pieces'
                    ? `Yield: ~${selectedRecipe.servings} pcs`
                    : selectedRecipe.yieldUnit
                    ? `Yield: ${selectedRecipe.servings} ${selectedRecipe.yieldUnit}`
                    : `Serves: ${selectedRecipe.servings}`}
                </span>
              </div>

            </div>

            {/* Ingredients */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono-code uppercase text-stone-400">Ingredients Checklist:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {selectedRecipe.ingredients.map((ing, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-stone-950/60 border border-stone-800/80 flex items-center gap-2 text-stone-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>
                      <strong className="text-amber-300">{ing.amount} {ing.unit || ''}</strong> {ing.item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step by step */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono-code uppercase text-stone-400">Step-by-Step Method:</h4>
              <div className="space-y-2.5">
                {selectedRecipe.instructions.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-stone-950/60 border border-stone-800 flex items-start gap-3 text-xs text-stone-200"
                  >
                    <span className="w-5 h-5 rounded-full bg-amber-900/60 text-amber-300 flex items-center justify-center font-mono-code text-[11px] shrink-0">
                      {idx + 1}
                    </span>
                    <p className="leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Memaw's Secret Tips */}
            <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-900/40 space-y-2 text-xs">
              <span className="font-serif-heading font-bold text-amber-300 block">✨ Memaw’s Golden Rule:</span>
              <ul className="space-y-1 text-stone-300">
                {selectedRecipe.tips.map((t, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Porch Memory Scrapbook */}
      {activeTab === 'scrapbook' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-serif-heading text-2xl font-bold text-stone-100">
                The Porch Memory Album
              </h3>
              <p className="text-xs text-stone-400">
                Snapshots, singalongs, and firefly chronicles from visits to Memaw’s.
              </p>
            </div>

            <button
              onClick={() => setMemoryModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs transition-colors shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add a Family Memory</span>
            </button>
          </div>

          {/* Memories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {memories.map((mem) => (
              <div
                key={mem.id}
                className="group rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-amber-700/50 shadow-md transition-all overflow-hidden flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="relative h-48 overflow-hidden bg-stone-950">
                    <img
                      src={mem.imageUrl}
                      alt={mem.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-stone-950/80 text-[11px] font-mono-code text-amber-300">
                      {mem.date}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-stone-400">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>{mem.location}</span>
                    </div>

                    <h4 className="font-serif-heading text-lg font-bold text-stone-100 group-hover:text-amber-200 transition-colors">
                      {mem.title}
                    </h4>

                    <p className="text-xs text-stone-300 italic">"{mem.caption}"</p>

                    {mem.favoriteMoments && (
                      <div className="pt-2 space-y-1">
                        <span className="text-[10px] font-mono-code uppercase text-stone-400">Favorite Moments:</span>
                        <ul className="text-xs text-stone-300 space-y-0.5">
                          {mem.favoriteMoments.map((mom, idx) => (
                            <li key={idx} className="flex items-center gap-1.5">
                              <span className="w-1 h-1 rounded-full bg-amber-400" />
                              <span>{mom}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5 pt-0 flex flex-wrap gap-1">
                  {mem.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded-full bg-stone-800 text-stone-400 font-mono-code">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Add Memory Modal */}
          {memoryModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-sm">
              <div className="w-full max-w-lg bg-stone-900 rounded-3xl border border-amber-900/60 p-6 sm:p-8 space-y-5 shadow-2xl">
                <h3 className="font-serif-heading text-2xl font-bold text-stone-100">
                  Add a Family Memory
                </h3>

                <form onSubmit={handleCreateMemory} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-stone-300 font-medium">Memory Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Catching Lightning Bugs with Cousins"
                      value={newMemTitle}
                      onChange={(e) => setNewMemTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-stone-300 font-medium">Location</label>
                    <input
                      type="text"
                      placeholder="e.g. The Screened Back Porch"
                      value={newMemLocation}
                      onChange={(e) => setNewMemLocation(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-stone-300 font-medium">Caption / Story Note</label>
                    <textarea
                      rows={2}
                      placeholder="What was the feeling or quote that made this moment special?"
                      value={newMemCaption}
                      onChange={(e) => setNewMemCaption(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-stone-300 font-medium">Highlights (comma separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. Peach cobbler seconds, Playing acoustic guitar, Watching lightning bugs"
                      value={newMemMoments}
                      onChange={(e) => setNewMemMoments(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="pt-3 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setMemoryModalOpen(false)}
                      className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold"
                    >
                      Pin to Album
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
