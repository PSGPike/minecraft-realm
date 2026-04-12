export type CoordCategory = 'home' | 'poi' | 'nether';

export interface Coordinate {
  name: string;
  x: number;
  y?: number;
  z: number;
  category: CoordCategory;
  icon: string;
  player?: string; // for home coords — links to player name
}

export const coordinates: Coordinate[] = [
  // Homes
  { name: "Parker's House",  x: -723,  z: -88,   category: 'home',   icon: '🏠', player: 'Parker' },
  { name: "Dawson's House",  x: -971,  z: -311,  category: 'home',   icon: '🏠', player: 'Dawson' },
  { name: "Maui's House",    x: -650,  z: 200,   category: 'home',   icon: '🏠', player: 'Maui' },
  { name: "Kira's House",    x: -920,  z: -200,  category: 'home',   icon: '🏠', player: 'Kira' },
  { name: "Gavin's House",   x: -1776, z: -1475, category: 'home',   icon: '🏠', player: 'Gavin' },
  // Points of Interest
  { name: "Skulk City",              x: -650,  z: -41,   category: 'poi',    icon: '💀' },
  { name: "Skulk City #2",           x: 3701,  z: -837,  category: 'poi',    icon: '💀' },
  { name: "Ancient City",            x: 4110,  y: -49,  z: -1064, category: 'poi',    icon: '🏛️' },
  { name: "Ancient City Cave Entrance", x: 4035, y: 101, z: -1023, category: 'poi',   icon: '⛰️' },
  { name: "Mining Ravine Entrance",  x: -694,  z: 11,    category: 'poi',    icon: '⛏️' },
  { name: "Trial Chamber",           x: -496,  z: 65,    category: 'poi',    icon: '⚔️' },
  { name: "Swamp",                   x: 328,   z: -297,  category: 'poi',    icon: '🌿' },
  { name: "Desert Village",          x: 241,   z: -1452, category: 'poi',    icon: '🏜️' },
  { name: "Water Temple",            x: -1932, z: -290,  category: 'poi',    icon: '🌊' },
  { name: "Water Temple #2",         x: 3300,  z: -63,   category: 'poi',    icon: '🌊' },
  { name: "Water Temple #3",         x: 3300,  z: -63,   category: 'poi',    icon: '🌊' },
  { name: "Water Temple #4",         x: 2812,  z: -820,  category: 'poi',    icon: '🌊' },
  { name: "Pillager Outpost #1",     x: -2194, z: -826,  category: 'poi',    icon: '🏴' },
  { name: "Pillager Outpost #2",     x: -994,  z: -2080, category: 'poi',    icon: '🏴' },
  { name: "Skeleton Spawner",        x: -511,  z: -26,   category: 'poi',    icon: '🦴' },
  { name: "Zombie Villager Cave",    x: -253,  z: 76,    category: 'poi',    icon: '🧟' },
  { name: "Mooshroom Biome",         x: 42,    z: 989,   category: 'poi',    icon: '🍄' },
  // Nether
  { name: "Nether Portal",  x: -101, y: 115, z: -4,   category: 'nether', icon: '🔮' },
  { name: "Nether Fortress",x: -70,          z: -290,  category: 'nether', icon: '🔥' },
];

export const notes: string[] = [
  "Skulk City (-650, -41) and Mining Ravine (-694, 11) are ~44 blocks apart on X — may be connected underground.",
  "Mending is biome-locked to swamp librarians. Nearest swamp: 328, -297.",
  "Nether coordinates operate at 1:8 scale relative to the Overworld.",
  "Server: Bedrock Edition 1.21 (Tricky Trials)",
];
