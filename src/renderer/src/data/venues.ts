import { Venue } from '../types'
import { v4 as uuid } from 'uuid'

export const VENUES: Venue[] = [
  // Small — colleges and gyms
  { id: uuid(), name: 'Riverside College Gym', city: 'Riverside', region: 'north_america_south', capacity: 400, size: 'small', weeklyRate: 800, logistics: 1.0, available: true, qualityRating: 2 },
  { id: uuid(), name: 'The Pit (Community Center)', city: 'Tulsa', region: 'north_america_south', capacity: 600, size: 'small', weeklyRate: 600, logistics: 1.0, available: true, qualityRating: 1 },
  { id: uuid(), name: 'Westbrook Community Hall', city: 'Portland', region: 'north_america_north', capacity: 350, size: 'small', weeklyRate: 700, logistics: 1.0, available: true, qualityRating: 2 },
  { id: uuid(), name: 'Hamilton College Field House', city: 'Hamilton', region: 'canada', capacity: 500, size: 'small', weeklyRate: 750, logistics: 1.1, available: true, qualityRating: 2 },
  { id: uuid(), name: 'Palacio del Pueblo', city: 'Tijuana', region: 'mexico', capacity: 700, size: 'small', weeklyRate: 500, logistics: 1.2, available: true, qualityRating: 2 },

  // Medium
  { id: uuid(), name: 'Frontier Civic Center', city: 'Dallas', region: 'north_america_south', capacity: 2200, size: 'medium', weeklyRate: 4500, logistics: 1.0, available: true, qualityRating: 3 },
  { id: uuid(), name: 'Lakewood Pavilion', city: 'Cleveland', region: 'north_america_north', capacity: 3000, size: 'medium', weeklyRate: 5500, logistics: 1.0, available: true, qualityRating: 3 },
  { id: uuid(), name: 'The Hangar', city: 'Phoenix', region: 'north_america_south', capacity: 2800, size: 'medium', weeklyRate: 5000, logistics: 1.0, available: true, qualityRating: 3 },
  { id: uuid(), name: 'Maple Leaf Hall', city: 'Toronto', region: 'canada', capacity: 3500, size: 'medium', weeklyRate: 6000, logistics: 1.1, available: true, qualityRating: 4 },
  { id: uuid(), name: 'Arena Mexico Secundaria', city: 'Mexico City', region: 'mexico', capacity: 4000, size: 'medium', weeklyRate: 4000, logistics: 1.3, available: true, qualityRating: 3 },
  { id: uuid(), name: 'The Coliseum (Birmingham)', city: 'Birmingham', region: 'uk', capacity: 3200, size: 'medium', weeklyRate: 7000, logistics: 1.5, available: true, qualityRating: 3 },
  { id: uuid(), name: 'Konigsaal', city: 'Hamburg', region: 'europe', capacity: 2900, size: 'medium', weeklyRate: 7500, logistics: 1.6, available: true, qualityRating: 4 },

  // Large arenas
  { id: uuid(), name: 'Steel City Arena', city: 'Pittsburgh', region: 'north_america_north', capacity: 8500, size: 'large', weeklyRate: 18000, logistics: 1.0, available: true, qualityRating: 4 },
  { id: uuid(), name: 'Lone Star Coliseum', city: 'Houston', region: 'north_america_south', capacity: 9200, size: 'large', weeklyRate: 20000, logistics: 1.0, available: true, qualityRating: 4 },
  { id: uuid(), name: 'Pacific Coast Center', city: 'Los Angeles', region: 'north_america_south', capacity: 11000, size: 'large', weeklyRate: 28000, logistics: 1.0, available: true, qualityRating: 5 },
  { id: uuid(), name: 'Chicago Grand Hall', city: 'Chicago', region: 'north_america_north', capacity: 10000, size: 'large', weeklyRate: 24000, logistics: 1.0, available: true, qualityRating: 5 },
  { id: uuid(), name: 'Rogers Centre East', city: 'Toronto', region: 'canada', capacity: 12000, size: 'large', weeklyRate: 26000, logistics: 1.1, available: true, qualityRating: 5 },
  { id: uuid(), name: 'CDMX Arena Principal', city: 'Mexico City', region: 'mexico', capacity: 14000, size: 'large', weeklyRate: 16000, logistics: 1.3, available: true, qualityRating: 4 },
  { id: uuid(), name: 'The O2 (Dublin)', city: 'Dublin', region: 'europe', capacity: 8000, size: 'large', weeklyRate: 22000, logistics: 1.6, available: true, qualityRating: 4 },
  { id: uuid(), name: 'Wembley Arena', city: 'London', region: 'uk', capacity: 12500, size: 'arena', weeklyRate: 35000, logistics: 1.6, available: true, qualityRating: 5 },

  // Stadiums (PPV only)
  { id: uuid(), name: 'MetLife Mega Dome', city: 'New York', region: 'north_america_north', capacity: 82500, size: 'stadium', weeklyRate: 250000, logistics: 1.0, available: true, qualityRating: 5 },
  { id: uuid(), name: 'AT&T Super Bowl Ready', city: 'Dallas', region: 'north_america_south', capacity: 80000, size: 'stadium', weeklyRate: 240000, logistics: 1.0, available: true, qualityRating: 5 },
  { id: uuid(), name: 'Azteca Massive', city: 'Mexico City', region: 'mexico', capacity: 87500, size: 'stadium', weeklyRate: 180000, logistics: 1.3, available: true, qualityRating: 4 },
]
