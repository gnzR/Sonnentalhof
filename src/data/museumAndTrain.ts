import { HarvestQuality } from '../types/game';

export const MUSEUM_BOUNDS = {
  x: 10.5,
  y: 0.5,
  width: 3.5,
  height: 2.4,
  doorX: 12.25,
  doorY: 2.9,
} as const;

export const TRAIN_STATION_BOUNDS = {
  x: 16.4,
  y: 23.9,
  width: 4.4,
  height: 1.7,
  doorX: 18.2,
  doorY: 25.6,
  trackY: 25.35,
  platformX: 16.6,
} as const;

export const TRAIN_UNLOCK_LEVEL = 5;
export const TRAIN_STAY_DURATION_MS = 5 * 60 * 1000; // 5 real minutes at station
export const TRAIN_COOLDOWN_MS = 3 * 60 * 1000; // 3 real minutes between trains

export type MuseumWingId = 'wing_relics' | 'wing_fish' | 'wing_quality' | 'wing_artisan';

export type MuseumExhibitRequirement =
  | { kind: 'relic'; resourceId: string }
  | { kind: 'item'; itemId: string }
  | { kind: 'quality'; quality: Exclude<HarvestQuality, 'normal'>; category?: 'crop' | 'mushroom' | 'tree' };

export interface MuseumExhibitSpec {
  id: string;
  wingId: MuseumWingId;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  requirement: MuseumExhibitRequirement;
  rewardCoins: number;
  rewardXp: number;
  color: string;
  accentColor: string;
}

export interface MuseumWingSpec {
  id: MuseumWingId;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  bonusLabel: string;
  bonusLabelEn: string;
}

export const MUSEUM_WINGS: MuseumWingSpec[] = [
  {
    id: 'wing_relics',
    title: 'Kristall- & Bergbau-Halle',
    titleEn: 'Crystal & Mining Hall',
    description: 'Seltene Fossilien, Geoden und Kristalle aus der Alten Waldmine.',
    descriptionEn: 'Rare fossils, geodes, and crystals from the Old Forest Mine.',
    bonusLabel: '+15 % Minen-Erlös & +15 Max-Ausdauer',
    bonusLabelEn: '+15% Mine Sell Value & +15 Max Stamina',
  },
  {
    id: 'wing_fish',
    title: 'Talbach-Aquarium',
    titleEn: 'Valley River Aquarium',
    description: 'Die prächtigsten Flussfische aus Nord-, Mittel- und Südlauf.',
    descriptionEn: 'The finest river fish from the North, Middle, and South runs.',
    bonusLabel: '+12 % Fischgröße & +15 % Angel-XP',
    bonusLabelEn: '+12% Fish Size & +15% Fishing XP',
  },
  {
    id: 'wing_quality',
    title: 'Goldene Erntekammer',
    titleEn: 'Golden Harvest Chamber',
    description: 'Prämierte Glitzer- und Riesen-Ernten aus deinen fruchtbarsten Beeten.',
    descriptionEn: 'Prized Golden & Giant harvests from your richest soil.',
    bonusLabel: '+6 % Chance auf Gold- & Riesen-Ernten',
    bonusLabelEn: '+6% Golden & Giant Harvest Chance',
  },
  {
    id: 'wing_artisan',
    title: 'Sonnentaler Meisterküche',
    titleEn: 'Sonnental Artisan Gallery',
    description: 'Kulinarische Hof-Spezialitäten von Ofen, Käserei und Räucherhaus.',
    descriptionEn: 'Culinary farm specialties from the bakery, cheese press, and smoker.',
    bonusLabel: '+10 % Verkaufserlös & +4 Hofladen-Besucher',
    bonusLabelEn: '+10% All Sale Prices & +4 Shop Visitors',
  },
];

export const MUSEUM_EXHIBITS: MuseumExhibitSpec[] = [
  // Wing 1: Relics (6)
  {
    id: 'ex_amber_beetle',
    wingId: 'wing_relics',
    title: 'Bernstein-Käfer',
    titleEn: 'Amber Beetle',
    subtitle: 'Minen-Relikt (ab Ebene 1)',
    subtitleEn: 'Mine Relic (Floor 1+)',
    requirement: { kind: 'relic', resourceId: 'amber_beetle' },
    rewardCoins: 240,
    rewardXp: 140,
    color: '#d97706',
    accentColor: '#fef08a',
  },
  {
    id: 'ex_fern_fossil',
    wingId: 'wing_relics',
    title: 'Uraltes Farn-Fossil',
    titleEn: 'Ancient Fern Fossil',
    subtitle: 'Minen-Relikt (ab Ebene 3)',
    subtitleEn: 'Mine Relic (Floor 3+)',
    requirement: { kind: 'relic', resourceId: 'fern_fossil' },
    rewardCoins: 320,
    rewardXp: 180,
    color: '#78716c',
    accentColor: '#86efac',
  },
  {
    id: 'ex_sun_geode',
    wingId: 'wing_relics',
    title: 'Sonnental-Geode',
    titleEn: 'Sonnental Geode',
    subtitle: 'Minen-Relikt (ab Ebene 5)',
    subtitleEn: 'Mine Relic (Floor 5+)',
    requirement: { kind: 'relic', resourceId: 'sun_geode' },
    rewardCoins: 440,
    rewardXp: 240,
    color: '#f59e0b',
    accentColor: '#fde047',
  },
  {
    id: 'ex_dwarf_compass',
    wingId: 'wing_relics',
    title: 'Alter Bergbau-Kompass',
    titleEn: 'Old Mining Compass',
    subtitle: 'Minen-Relikt (ab Ebene 7)',
    subtitleEn: 'Mine Relic (Floor 7+)',
    requirement: { kind: 'relic', resourceId: 'dwarf_compass' },
    rewardCoins: 560,
    rewardXp: 300,
    color: '#b45309',
    accentColor: '#38bdf8',
  },
  {
    id: 'ex_star_quartz',
    wingId: 'wing_relics',
    title: 'Sternen-Quarz',
    titleEn: 'Star Quartz',
    subtitle: 'Minen-Relikt (ab Ebene 10)',
    subtitleEn: 'Mine Relic (Floor 10+)',
    requirement: { kind: 'relic', resourceId: 'star_quartz' },
    rewardCoins: 720,
    rewardXp: 380,
    color: '#ec4899',
    accentColor: '#fbcfe8',
  },
  {
    id: 'ex_dragon_crystal',
    wingId: 'wing_relics',
    title: 'Herz des Tals',
    titleEn: 'Heart of the Valley',
    subtitle: 'Legendäres Relikt (ab Ebene 14)',
    subtitleEn: 'Legendary Relic (Floor 14+)',
    requirement: { kind: 'relic', resourceId: 'dragon_crystal' },
    rewardCoins: 1100,
    rewardXp: 560,
    color: '#06b6d4',
    accentColor: '#f8fafc',
  },

  // Wing 2: Fish (4)
  {
    id: 'ex_fish_trout',
    wingId: 'wing_fish',
    title: 'Bachforelle',
    titleEn: 'Brook Trout',
    subtitle: 'Flussfisch aus dem Talbach',
    subtitleEn: 'River fish from Valley Creek',
    requirement: { kind: 'item', itemId: 'fish_trout' },
    rewardCoins: 260,
    rewardXp: 160,
    color: '#0284c7',
    accentColor: '#fde68a',
  },
  {
    id: 'ex_fish_pike',
    wingId: 'wing_fish',
    title: 'Silberhecht',
    titleEn: 'Silver Pike',
    subtitle: 'Raubfisch der Flussmitte',
    subtitleEn: 'Mid-river predator',
    requirement: { kind: 'item', itemId: 'fish_pike' },
    rewardCoins: 420,
    rewardXp: 240,
    color: '#15803d',
    accentColor: '#e2e8f0',
  },
  {
    id: 'ex_fish_sturgeon',
    wingId: 'wing_fish',
    title: 'Sonnental-Stör',
    titleEn: 'Sonnental Sturgeon',
    subtitle: 'Urtümlicher Großfisch',
    subtitleEn: 'Ancient river sturgeon',
    requirement: { kind: 'item', itemId: 'fish_sturgeon' },
    rewardCoins: 680,
    rewardXp: 360,
    color: '#475569',
    accentColor: '#bae6fd',
  },
  {
    id: 'ex_fish_crystal_salmon',
    wingId: 'wing_fish',
    title: 'Kristall-Lachs',
    titleEn: 'Crystal Salmon',
    subtitle: 'Seltener Schimmerlachs',
    subtitleEn: 'Rare shimmering salmon',
    requirement: { kind: 'item', itemId: 'fish_crystal_salmon' },
    rewardCoins: 980,
    rewardXp: 520,
    color: '#06b6d4',
    accentColor: '#f8fafc',
  },

  // Wing 3: Quality Harvests (4)
  {
    id: 'ex_gold_crop',
    wingId: 'wing_quality',
    title: '★ Gold-Feldpflanze',
    titleEn: '★ Golden Crop',
    subtitle: 'Beliebige Pflanze in Gold-Qualität',
    subtitleEn: 'Any crop in Golden quality',
    requirement: { kind: 'quality', quality: 'gold', category: 'crop' },
    rewardCoins: 340,
    rewardXp: 210,
    color: '#eab308',
    accentColor: '#fef9c3',
  },
  {
    id: 'ex_gold_mushroom',
    wingId: 'wing_quality',
    title: '★ Gold-Waldpilz',
    titleEn: '★ Golden Mushroom',
    subtitle: 'Beliebiger Pilz in Gold-Qualität',
    subtitleEn: 'Any mushroom in Golden quality',
    requirement: { kind: 'quality', quality: 'gold', category: 'mushroom' },
    rewardCoins: 420,
    rewardXp: 260,
    color: '#f59e0b',
    accentColor: '#fef08a',
  },
  {
    id: 'ex_gold_tree',
    wingId: 'wing_quality',
    title: '★ Gold-Baumfrucht',
    titleEn: '★ Golden Orchard Fruit',
    subtitle: 'Beliebige Baumfrucht in Gold-Qualität',
    subtitleEn: 'Any orchard fruit in Golden quality',
    requirement: { kind: 'quality', quality: 'gold', category: 'tree' },
    rewardCoins: 540,
    rewardXp: 320,
    color: '#ca8a04',
    accentColor: '#fde047',
  },
  {
    id: 'ex_giant_prize',
    wingId: 'wing_quality',
    title: '✦ Riesen-Prachtstück',
    titleEn: '✦ Giant Prize Harvest',
    subtitle: 'Beliebige Ernte in Riesen-Qualität',
    subtitleEn: 'Any crop, mushroom, or fruit in Giant quality',
    requirement: { kind: 'quality', quality: 'giant' },
    rewardCoins: 850,
    rewardXp: 480,
    color: '#ea580c',
    accentColor: '#fef08a',
  },

  // Wing 4: Artisan Masterpieces (4)
  {
    id: 'ex_strawberry_jam',
    wingId: 'wing_artisan',
    title: 'Erdbeer-Marmelade',
    titleEn: 'Strawberry Jam',
    subtitle: 'Aus dem Einmachkessel',
    subtitleEn: 'From the Preserve Jar',
    requirement: { kind: 'item', itemId: 'strawberry_jam' },
    rewardCoins: 240,
    rewardXp: 150,
    color: '#dc2626',
    accentColor: '#fecaca',
  },
  {
    id: 'ex_apple_pie',
    wingId: 'wing_artisan',
    title: 'Omas Apfelkuchen',
    titleEn: "Grandma's Apple Pie",
    subtitle: 'Aus dem Stein-Backofen',
    subtitleEn: 'From the Bakery Oven',
    requirement: { kind: 'item', itemId: 'apple_pie' },
    rewardCoins: 380,
    rewardXp: 220,
    color: '#b45309',
    accentColor: '#fde68a',
  },
  {
    id: 'ex_truffle_butter',
    wingId: 'wing_artisan',
    title: 'Edle Trüffel-Butter',
    titleEn: 'Fine Truffle Butter',
    subtitle: 'Aus der Hof-Käserei',
    subtitleEn: 'From the Cheese Press',
    requirement: { kind: 'item', itemId: 'truffle_butter' },
    rewardCoins: 560,
    rewardXp: 310,
    color: '#facc15',
    accentColor: '#78350f',
  },
  {
    id: 'ex_smoked_deluxe',
    wingId: 'wing_artisan',
    title: 'Edle Räucherplatte',
    titleEn: 'Deluxe Smoked Platter',
    subtitle: 'Aus dem Räucherofen',
    subtitleEn: 'From the Fish Smoker',
    requirement: { kind: 'item', itemId: 'smoked_deluxe' },
    rewardCoins: 760,
    rewardXp: 420,
    color: '#92400e',
    accentColor: '#fdba74',
  },
];
