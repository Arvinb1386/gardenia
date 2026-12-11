export type LightLevel = 'Low' | 'Medium' | 'Bright Indirect';
export type MoistureLevel = 'Moist' | 'Moderate' | 'Low';
export type LeafPattern = 'Variegated' | 'Glossy Dewy' | 'Striped Emerald' | 'Ribbed Velvet';

export interface PlantItem {
  id: string;
  name: string;
  subtitle: string;
  scientificName: string;
  image: string;
  staggered: boolean;
  defaultFavorited: boolean;
  light: LightLevel;
  moisture: MoistureLevel;
  soilMoistureRange: string;
  idealMoisturePercent: number;
  wateringSchedule: string;
  temperature: string;
  petFriendly: boolean;
  leafPattern: LeafPattern;
  workspaceFit: string;
  description: string;
}

export const NEW_PLANTS: PlantItem[] = [
  {
    id: 'peperomia-variegata',
    name: 'Peperomia Plants',
    subtitle: 'Moist but well-drained',
    scientificName: 'Peperomia obtusifolia',
    image: './assets/gardenia/plant-1.jpg',
    staggered: false,
    defaultFavorited: false,
    light: 'Medium',
    moisture: 'Moist',
    soilMoistureRange: 'R:30-55%',
    idealMoisturePercent: 40,
    wateringSchedule: 'Every 7-10 days',
    temperature: '18°C – 26°C',
    petFriendly: true,
    leafPattern: 'Variegated',
    workspaceFit: 'Compact desk & shelf foliage',
    description:
      'Lush mottled foliage with warm golden-olive and plum undertones. Compact, air-purifying, and resilient for bright indoor corners and calm workspaces.',
  },
  {
    id: 'fiddle-leaf-fig',
    name: 'Fiddle-Leaf Fig',
    subtitle: 'medium moisture, well-draining',
    scientificName: 'Ficus lyrata',
    image: './assets/gardenia/plant-2.jpg',
    staggered: true,
    defaultFavorited: false,
    light: 'Bright Indirect',
    moisture: 'Moderate',
    soilMoistureRange: 'R:25-60%',
    idealMoisturePercent: 35,
    wateringSchedule: 'Every 7-9 days',
    temperature: '18°C – 24°C',
    petFriendly: false,
    leafPattern: 'Glossy Dewy',
    workspaceFit: 'Statement architectural corner plant',
    description:
      'Sculptural deep-green violin-shaped leaves that anchor sunlit living rooms and studio spaces with bold botanical presence.',
  },
  {
    id: 'calathea-orbifolia',
    name: 'Calathea Orbifolia',
    subtitle: 'Moist but well-drained',
    scientificName: 'Goeppertia orbifolia',
    image: './assets/gardenia/plant-3.jpg',
    staggered: false,
    defaultFavorited: false,
    light: 'Low',
    moisture: 'Moist',
    soilMoistureRange: 'R:45-70%',
    idealMoisturePercent: 55,
    wateringSchedule: 'Every 5-7 days',
    temperature: '18°C – 25°C',
    petFriendly: true,
    leafPattern: 'Striped Emerald',
    workspaceFit: 'Shaded lounge & studio greenery',
    description:
      'Broad, richly veined emerald leaves that gently fold upward at dusk. Thrives in filtered shade with consistent humidity and evenly moist soil.',
  },
  {
    id: 'peperomia-emerald',
    name: 'Peperomia Plants',
    subtitle: 'Moist but well-drained',
    scientificName: 'Peperomia caperata',
    image: './assets/gardenia/plant-4.jpg',
    staggered: true,
    defaultFavorited: true,
    light: 'Medium',
    moisture: 'Moist',
    soilMoistureRange: 'R:30-55%',
    idealMoisturePercent: 42,
    wateringSchedule: 'Every 7-10 days',
    temperature: '18°C – 24°C',
    petFriendly: true,
    leafPattern: 'Ribbed Velvet',
    workspaceFit: 'Tabletop & positive workspace accent',
    description:
      'Deeply corrugated velvet-green leaves with luminous chartreuse edges. Effortlessly adds rich botanical texture to tabletops and minimalist planters.',
  },
];

export interface GardenIdea {
  id: string;
  title: string;
  space: 'Indoor Workspace' | 'Patio & Balcony' | 'Container Garden';
  light: LightLevel;
  plants: string[];
  summary: string;
}

export const GARDEN_IDEAS: GardenIdea[] = [
  {
    id: 'calm-workspace',
    title: 'Positive Workspace Sanctuary',
    space: 'Indoor Workspace',
    light: 'Medium',
    plants: ['Peperomia Plants', 'Calathea Orbifolia'],
    summary:
      'Pair low-glare emerald foliage near desks with breathable ceramic planters and a 25–60% soil moisture rhythm for calm visual focus.',
  },
  {
    id: 'sunlit-terrace',
    title: 'Warm Terracotta Patio',
    space: 'Patio & Balcony',
    light: 'Bright Indirect',
    plants: ['Fiddle-Leaf Fig', 'Peach Garden Roses'],
    summary:
      'Contrast warm peach and apricot blooms against deep waxy green stems in staggered travertine and matte clay containers.',
  },
  {
    id: 'shaded-courtyard',
    title: 'Layered Shade Container Corner',
    space: 'Container Garden',
    light: 'Low',
    plants: ['Calathea Orbifolia', 'Peperomia Caperata'],
    summary:
      'Combine ribbed velvet leaves with broad striped fronds at three heights for an effortless, lush botanical vignette.',
  },
];
