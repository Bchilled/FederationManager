import { Wrestler } from '../types'
import { v4 as uuid } from 'uuid'

const w = (data: Omit<Wrestler, 'id' | 'wins' | 'losses' | 'draws' | 'injuryWeeksRemaining' | 'socialMediaFollowing' | 'socialMediaRestricted' | 'tags' | 'heelTurn' | 'faceTurn' | 'willingToBreakContract' | 'interestedInJoining'>): Wrestler => ({
  id: uuid(),
  wins: 0,
  losses: 0,
  draws: 0,
  injuryWeeksRemaining: 0,
  socialMediaFollowing: Math.floor(Math.random() * 500000) + 10000,
  socialMediaRestricted: false,
  heelTurn: false,
  faceTurn: false,
  willingToBreakContract: false,
  interestedInJoining: true,
  tags: [],
  ...data
})

export const WWG_WRESTLERS: Wrestler[] = [
  // The two story characters — always specific IDs
  {
    id: 'wwg-burt-hard',
    name: 'Burt Hard',
    height: '6\'3"',
    weight: 255,
    billedFrom: 'Las Vegas, Nevada',
    age: 38,
    alignment: 'heel',
    style: ['powerhouse', 'brawler'],
    stats: { physicality: 88, ability: 78, stardom: 85, fitness: 72, morale: 65, psychology: 80, promoAbility: 82, creativeInput: 45, charisma: 78 },
    finisher: 'Hard Landing (running powerslam)',
    signatureMove: 'Hard Drop (spinebuster)',
    gimmickItem: 'Steel chain',
    catchphrase: "Nobody's harder than Burt Hard.",
    contractStatus: 'contracted',
    currentPromotion: 'WWG',
    weeklyWage: 8500,
    wins: 142, losses: 67, draws: 8,
    injuryWeeksRemaining: 0,
    heelTurn: false, faceTurn: false,
    willingToBreakContract: false,
    interestedInJoining: false,
    socialMediaFollowing: 1200000,
    socialMediaRestricted: false,
    tags: ['main event', 'champion', 'wwg', 'heel', 'veteran'],
    isLocked: false
  },
  {
    id: 'wwg-dhawn-masters',
    name: 'Dhawn Masters',
    height: '6\'1"',
    weight: 230,
    billedFrom: 'Detroit, Michigan',
    age: 35,
    alignment: 'face',
    style: ['technical', 'showman'],
    stats: { physicality: 82, ability: 91, stardom: 93, fitness: 85, morale: 15, psychology: 89, promoAbility: 95, creativeInput: 88, charisma: 95 },
    finisher: 'Bitter Bruised Broadkick (superkick)',
    signatureMove: 'Masters Submission (crossface)',
    gimmickItem: 'Detroit Tigers baseball cap',
    catchphrase: "Detroit never quits.",
    contractStatus: 'contracted',
    currentPromotion: 'WWA',
    contractEndWeek: 0,
    weeklyWage: 0,
    wins: 198, losses: 89, draws: 12,
    injuryWeeksRemaining: 0,
    heelTurn: true, faceTurn: false,
    willingToBreakContract: false,
    interestedInJoining: false,
    socialMediaFollowing: 3100000,
    socialMediaRestricted: false,
    tags: ['main event', 'legend', 'wwa', 'face', 'veteran'],
    isLocked: false
  }
]

export const FREE_AGENT_WRESTLERS: Wrestler[] = [
  w({ name: 'The Bulldozer', height: '6\'5"', weight: 295, billedFrom: 'Houston, Texas', age: 32, alignment: 'heel', style: ['powerhouse', 'brawler'], stats: { physicality: 94, ability: 72, stardom: 74, fitness: 88, morale: 78, psychology: 65, promoAbility: 58, creativeInput: 30, charisma: 65 }, finisher: 'Bulldozer Bomb (running crossbody)', signatureMove: 'Demolition Slam', contractStatus: 'free_agent', weeklyWage: 3200 }),
  w({ name: 'Scarlett Venom', height: '5\'7"', weight: 135, billedFrom: 'Miami, Florida', age: 27, alignment: 'heel', style: ['technical', 'showman'], stats: { physicality: 75, ability: 82, stardom: 86, fitness: 80, morale: 85, psychology: 79, promoAbility: 88, creativeInput: 72, charisma: 90 }, finisher: 'Venom Kiss (jumping DDT)', signatureMove: 'Scorpion Lock', contractStatus: 'free_agent', weeklyWage: 2800 }),
  w({ name: 'El Maestro', height: '5\'9"', weight: 185, billedFrom: 'Mexico City, Mexico', age: 29, alignment: 'face', style: ['luchador', 'high_flyer'], stats: { physicality: 72, ability: 91, stardom: 79, fitness: 87, morale: 88, psychology: 82, promoAbility: 70, creativeInput: 65, charisma: 80 }, finisher: 'Maestro Splash (swanton)', signatureMove: 'El Tormenta (lucha arm drag)', contractStatus: 'free_agent', weeklyWage: 2400 }),
  w({ name: 'Iron Mike Stafford', height: '6\'0"', weight: 240, billedFrom: 'Chicago, Illinois', age: 36, alignment: 'face', style: ['technical', 'submission'], stats: { physicality: 80, ability: 88, stardom: 71, fitness: 74, morale: 82, psychology: 90, promoAbility: 75, creativeInput: 84, charisma: 72 }, finisher: 'Stafford Lock (armbar)', signatureMove: 'Chicago Special (suplex)', contractStatus: 'free_agent', weeklyWage: 3500 }),
  w({ name: 'Raven Black', height: '5\'11"', weight: 210, billedFrom: 'New Orleans, Louisiana', age: 30, alignment: 'heel', style: ['hardcore', 'brawler'], stats: { physicality: 79, ability: 75, stardom: 82, fitness: 77, morale: 72, psychology: 70, promoAbility: 85, creativeInput: 55, charisma: 80 }, finisher: 'Darkness Falls (chokeslam)', signatureMove: 'Blackout', contractStatus: 'free_agent', weeklyWage: 2900 }),
  w({ name: 'Thunder Walsh', height: '6\'4"', weight: 270, billedFrom: 'Dublin, Ireland', age: 33, alignment: 'face', style: ['powerhouse', 'brawler'], stats: { physicality: 90, ability: 75, stardom: 76, fitness: 82, morale: 80, psychology: 68, promoAbility: 72, creativeInput: 40, charisma: 75 }, finisher: 'Thunder Crash (spinebuster)', signatureMove: 'Celtic Smash', contractStatus: 'free_agent', weeklyWage: 3100 }),
  w({ name: 'Hiroshi Tanaka', height: '5\'10"', weight: 195, billedFrom: 'Tokyo, Japan', age: 31, alignment: 'face', style: ['technical', 'submission'], stats: { physicality: 80, ability: 93, stardom: 80, fitness: 90, morale: 91, psychology: 92, promoAbility: 65, creativeInput: 78, charisma: 74 }, finisher: 'Rising Sun Lock (STF)', signatureMove: 'Tanaka Driver', contractStatus: 'free_agent', weeklyWage: 3600 }),
  w({ name: 'Big Country Cletus', height: '6\'6"', weight: 310, billedFrom: 'Tulsa, Oklahoma', age: 34, alignment: 'heel', style: ['powerhouse'], stats: { physicality: 96, ability: 58, stardom: 70, fitness: 80, morale: 65, psychology: 55, promoAbility: 62, creativeInput: 25, charisma: 65 }, finisher: 'Country Stampede (running splash)', signatureMove: 'Oklahoma Slam', contractStatus: 'free_agent', weeklyWage: 2700 }),
  w({ name: 'Phoenix Rising', height: '5\'11"', weight: 215, billedFrom: 'Phoenix, Arizona', age: 25, alignment: 'face', style: ['high_flyer', 'showman'], stats: { physicality: 74, ability: 84, stardom: 85, fitness: 88, morale: 90, psychology: 77, promoAbility: 80, creativeInput: 68, charisma: 87 }, finisher: 'Phoenix Splash (450 splash)', signatureMove: 'Rising Star (top rope elbow)', contractStatus: 'free_agent', weeklyWage: 2200 }),
  w({ name: 'The Countess', height: '5\'6"', weight: 125, billedFrom: 'London, England', age: 28, alignment: 'heel', style: ['technical', 'showman'], stats: { physicality: 72, ability: 85, stardom: 88, fitness: 82, morale: 78, psychology: 82, promoAbility: 90, creativeInput: 77, charisma: 93 }, finisher: 'Royal Decree (armbar)', signatureMove: 'The Sneer', contractStatus: 'free_agent', weeklyWage: 2600 }),
  w({ name: 'Cobra Strike', height: '5\'9"', weight: 190, billedFrom: 'Bangkok, Thailand', age: 27, alignment: 'heel', style: ['submission', 'technical'], stats: { physicality: 82, ability: 89, stardom: 72, fitness: 88, morale: 80, psychology: 85, promoAbility: 60, creativeInput: 55, charisma: 68 }, finisher: 'Cobra Clutch', signatureMove: 'Thailand Sweep', contractStatus: 'free_agent', weeklyWage: 2300 }),
  w({ name: 'King Casanova', height: '6\'1"', weight: 228, billedFrom: 'Atlanta, Georgia', age: 30, alignment: 'face', style: ['showman', 'high_flyer'], stats: { physicality: 75, ability: 80, stardom: 90, fitness: 81, morale: 85, psychology: 76, promoAbility: 92, creativeInput: 82, charisma: 94 }, finisher: 'Royal Flush (pedigree)', signatureMove: 'Casanova Charm', contractStatus: 'free_agent', weeklyWage: 3400 }),
  w({ name: 'Mama Bear', height: '5\'8"', weight: 150, billedFrom: 'Portland, Oregon', age: 32, alignment: 'face', style: ['powerhouse', 'brawler'], stats: { physicality: 86, ability: 74, stardom: 80, fitness: 84, morale: 88, psychology: 70, promoAbility: 82, creativeInput: 58, charisma: 84 }, finisher: 'Bear Hug', signatureMove: 'Mama\'s Wrath (lariat)', contractStatus: 'free_agent', weeklyWage: 2500 }),
  w({ name: 'The Architect', height: '6\'2"', weight: 240, billedFrom: 'New York City, New York', age: 28, alignment: 'heel', style: ['technical', 'submission'], stats: { physicality: 82, ability: 90, stardom: 83, fitness: 85, morale: 77, psychology: 88, promoAbility: 84, creativeInput: 90, charisma: 80 }, finisher: 'Blueprint (crossface chickenwing)', signatureMove: 'Foundation (double underhook suplex)', contractStatus: 'free_agent', weeklyWage: 3800 }),
  w({ name: 'Diesel Danny Moon', height: '6\'3"', weight: 258, billedFrom: 'Nashville, Tennessee', age: 35, alignment: 'face', style: ['powerhouse', 'showman'], stats: { physicality: 86, ability: 70, stardom: 81, fitness: 72, morale: 74, psychology: 72, promoAbility: 78, creativeInput: 48, charisma: 82 }, finisher: 'Moon Landing (big boot + pin)', signatureMove: 'Diesel Driver', contractStatus: 'free_agent', weeklyWage: 3200 }),
  w({ name: 'La Pantera Negra', height: '5\'8"', weight: 180, billedFrom: 'Guadalajara, Mexico', age: 24, alignment: 'face', style: ['luchador', 'high_flyer'], stats: { physicality: 70, ability: 88, stardom: 78, fitness: 92, morale: 92, psychology: 79, promoAbility: 68, creativeInput: 60, charisma: 78 }, finisher: 'Pantera Moonsault', signatureMove: 'Black Cat Dive', contractStatus: 'free_agent', weeklyWage: 1900 }),
  w({ name: 'Hammerhead Jones', height: '6\'4"', weight: 282, billedFrom: 'Memphis, Tennessee', age: 38, alignment: 'heel', style: ['brawler', 'hardcore'], stats: { physicality: 85, ability: 65, stardom: 73, fitness: 65, morale: 68, psychology: 60, promoAbility: 72, creativeInput: 35, charisma: 70 }, finisher: 'Hammerhead Headbutt', signatureMove: 'Memphis Mauler', contractStatus: 'free_agent', weeklyWage: 2800, injuryWeeksRemaining: 0 }),
  w({ name: 'Neon Goddess', height: '5\'5"', weight: 120, billedFrom: 'Las Vegas, Nevada', age: 23, alignment: 'face', style: ['high_flyer', 'showman'], stats: { physicality: 68, ability: 82, stardom: 89, fitness: 90, morale: 94, psychology: 74, promoAbility: 85, creativeInput: 72, charisma: 92 }, finisher: 'Neon Drop (shooting star press)', signatureMove: 'Glitter Kick', contractStatus: 'free_agent', weeklyWage: 1800 }),
  w({ name: 'The Undertaker of Deals', height: '6\'5"', weight: 290, billedFrom: 'Death Valley', age: 42, alignment: 'heel', style: ['powerhouse', 'showman'], stats: { physicality: 75, ability: 72, stardom: 88, fitness: 58, morale: 70, psychology: 80, promoAbility: 88, creativeInput: 65, charisma: 85 }, finisher: 'Final Contract (tombstone)', signatureMove: 'Deadline (big boot)', contractStatus: 'free_agent', weeklyWage: 4200, isLocked: false }),
  w({ name: 'Blaze Nakamura', height: '5\'11"', weight: 205, billedFrom: 'Osaka, Japan', age: 29, alignment: 'face', style: ['technical', 'high_flyer'], stats: { physicality: 78, ability: 92, stardom: 82, fitness: 88, morale: 87, psychology: 88, promoAbility: 72, creativeInput: 78, charisma: 82 }, finisher: 'Blaze Bomb (knee strike)', signatureMove: 'Osaka Drop', contractStatus: 'free_agent', weeklyWage: 3000 }),
  w({ name: 'Steel Curtain Valerie', height: '5\'7"', weight: 138, billedFrom: 'Pittsburgh, Pennsylvania', age: 30, alignment: 'face', style: ['technical', 'submission'], stats: { physicality: 77, ability: 86, stardom: 78, fitness: 83, morale: 85, psychology: 83, promoAbility: 79, creativeInput: 74, charisma: 78 }, finisher: 'Pittsburgh Lock (ankle lock)', signatureMove: 'Steel Slam', contractStatus: 'free_agent', weeklyWage: 2400 }),
  w({ name: 'Apocalypse', height: '6\'7"', weight: 320, billedFrom: 'Unknown', age: 40, alignment: 'heel', style: ['powerhouse', 'hardcore'], stats: { physicality: 97, ability: 60, stardom: 82, fitness: 70, morale: 62, psychology: 55, promoAbility: 68, creativeInput: 28, charisma: 72 }, finisher: 'Armageddon (chokeslam + pin)', signatureMove: 'Apocalyptic Slam', contractStatus: 'free_agent', weeklyWage: 5500, gimmickItem: 'Apocalypse mask' }),
  w({ name: 'The Maestro of Pain', height: '6\'0"', weight: 222, billedFrom: 'Vienna, Austria', age: 33, alignment: 'heel', style: ['submission', 'technical'], stats: { physicality: 84, ability: 90, stardom: 74, fitness: 86, morale: 76, psychology: 91, promoAbility: 68, creativeInput: 70, charisma: 72 }, finisher: 'Vienna Waltz (crossface)', signatureMove: 'Austrian Death Lock', contractStatus: 'free_agent', weeklyWage: 3300 }),
  w({ name: 'Crimson King', height: '6\'2"', weight: 245, billedFrom: 'New Orleans, Louisiana', age: 31, alignment: 'heel', style: ['brawler', 'showman'], stats: { physicality: 82, ability: 76, stardom: 86, fitness: 80, morale: 74, psychology: 74, promoAbility: 88, creativeInput: 62, charisma: 87 }, finisher: 'Crimson Kiss (RKO style)', signatureMove: 'King\'s Crown', contractStatus: 'free_agent', weeklyWage: 3100, gimmickItem: 'Red-tipped cane' }),
  w({ name: 'Duchess DeLacroix', height: '5\'6"', weight: 130, billedFrom: 'Paris, France', age: 26, alignment: 'heel', style: ['technical', 'showman'], stats: { physicality: 70, ability: 84, stardom: 90, fitness: 84, morale: 80, psychology: 80, promoAbility: 92, creativeInput: 78, charisma: 94 }, finisher: 'French Kiss (DDT)', signatureMove: 'Parisian Sweep', contractStatus: 'free_agent', weeklyWage: 2700 }),
  w({ name: 'The Canuck', height: '6\'1"', weight: 235, billedFrom: 'Toronto, Canada', age: 32, alignment: 'face', style: ['technical', 'submission'], stats: { physicality: 80, ability: 91, stardom: 77, fitness: 84, morale: 86, psychology: 88, promoAbility: 76, creativeInput: 80, charisma: 76 }, finisher: 'Maple Leaf Lock (sharpshooter)', signatureMove: 'Great White North Suplex', contractStatus: 'free_agent', weeklyWage: 3200 }),
  w({ name: 'Gangsta Brawl', height: '5\'11"', weight: 218, billedFrom: 'Compton, California', age: 29, alignment: 'face', style: ['brawler', 'hardcore'], stats: { physicality: 83, ability: 74, stardom: 84, fitness: 82, morale: 82, psychology: 68, promoAbility: 86, creativeInput: 56, charisma: 86 }, finisher: 'West Coast Smash (superman punch)', signatureMove: 'Compton Drop', contractStatus: 'free_agent', weeklyWage: 2600 }),
  w({ name: 'Valkyrie', height: '5\'8"', weight: 145, billedFrom: 'Stockholm, Sweden', age: 27, alignment: 'face', style: ['powerhouse', 'technical'], stats: { physicality: 85, ability: 82, stardom: 80, fitness: 90, morale: 88, psychology: 78, promoAbility: 74, creativeInput: 66, charisma: 80 }, finisher: 'Valkyrie Slam', signatureMove: 'Norse Fury (running knee)', contractStatus: 'free_agent', weeklyWage: 2500 }),
  w({ name: 'Professor Proctor', height: '5\'10"', weight: 210, billedFrom: 'Boston, Massachusetts', age: 44, alignment: 'heel', style: ['technical', 'submission'], stats: { physicality: 65, ability: 90, stardom: 70, fitness: 60, morale: 72, psychology: 94, promoAbility: 80, creativeInput: 92, charisma: 72 }, finisher: 'Proctor\'s Proof (rings of saturn)', signatureMove: 'The Lecture (headlock takeover)', contractStatus: 'free_agent', weeklyWage: 3800, gimmickItem: 'Clipboard' }),
  w({ name: 'El Toro Loco', height: '5\'10"', weight: 198, billedFrom: 'Monterrey, Mexico', age: 26, alignment: 'face', style: ['luchador', 'high_flyer'], stats: { physicality: 74, ability: 87, stardom: 82, fitness: 91, morale: 90, psychology: 80, promoAbility: 72, creativeInput: 62, charisma: 82 }, finisher: 'Loco Splash (moonsault)', signatureMove: 'Toro Dive (tope suicida)', contractStatus: 'free_agent', weeklyWage: 2100 }),
  w({ name: 'Gemini', height: '5\'11"', weight: 200, billedFrom: 'Las Vegas, Nevada', age: 24, alignment: 'tweener', style: ['showman', 'high_flyer'], stats: { physicality: 72, ability: 80, stardom: 88, fitness: 88, morale: 84, psychology: 74, promoAbility: 88, creativeInput: 80, charisma: 90 }, finisher: 'Twin Stars (split-leg moonsault)', signatureMove: 'Duality Drop', contractStatus: 'free_agent', weeklyWage: 2000 }),
  w({ name: 'Widow Maker', height: '5\'7"', weight: 140, billedFrom: 'Salem, Massachusetts', age: 31, alignment: 'heel', style: ['technical', 'submission'], stats: { physicality: 74, ability: 86, stardom: 83, fitness: 82, morale: 76, psychology: 82, promoAbility: 85, creativeInput: 72, charisma: 84 }, finisher: 'Web of Lies (triangle choke)', signatureMove: 'The Widow\'s Peak', contractStatus: 'free_agent', weeklyWage: 2500 }),
  w({ name: 'Rocky Mountain Rex', height: '6\'3"', weight: 268, billedFrom: 'Denver, Colorado', age: 37, alignment: 'face', style: ['powerhouse', 'brawler'], stats: { physicality: 88, ability: 70, stardom: 74, fitness: 76, morale: 78, psychology: 65, promoAbility: 70, creativeInput: 38, charisma: 72 }, finisher: 'Altitude Drop (military press slam)', signatureMove: 'Rockslide (running shoulder block)', contractStatus: 'free_agent', weeklyWage: 2900 }),
]

export const CONTRACTED_WRESTLERS: Wrestler[] = [
  w({ name: 'The Colossus', height: '6\'8"', weight: 340, billedFrom: 'Moscow, Russia', age: 34, alignment: 'heel', style: ['powerhouse'], stats: { physicality: 98, ability: 55, stardom: 78, fitness: 88, morale: 72, psychology: 50, promoAbility: 55, creativeInput: 22, charisma: 70 }, finisher: 'Iron Curtain (powerbomb)', signatureMove: 'Soviet Slam', contractStatus: 'contracted', currentPromotion: 'WWG', contractEndWeek: 40, weeklyWage: 5200, willingToBreakContract: false }),
  w({ name: 'Superstar Sierra', height: '5\'6"', weight: 128, billedFrom: 'Hollywood, California', age: 26, alignment: 'face', style: ['showman', 'high_flyer'], stats: { physicality: 70, ability: 81, stardom: 92, fitness: 85, morale: 82, psychology: 78, promoAbility: 90, creativeInput: 74, charisma: 95 }, finisher: 'Star Power (split-leg moonsault)', signatureMove: 'Hollywood Kick', contractStatus: 'contracted', currentPromotion: 'WWG', contractEndWeek: 32, weeklyWage: 4000, willingToBreakContract: false }),
  w({ name: 'The Franchise', height: '6\'2"', weight: 242, billedFrom: 'Philadelphia, Pennsylvania', age: 39, alignment: 'face', style: ['technical', 'showman'], stats: { physicality: 78, ability: 88, stardom: 90, fitness: 70, morale: 80, psychology: 88, promoAbility: 90, creativeInput: 85, charisma: 90 }, finisher: 'Franchise Driver (cradle piledriver)', signatureMove: 'Philly Clutch', contractStatus: 'contracted', currentPromotion: 'WWA', contractEndWeek: 28, weeklyWage: 6800, willingToBreakContract: true }),
  w({ name: 'Lady Destroyer', height: '5\'7"', weight: 138, billedFrom: 'Detroit, Michigan', age: 29, alignment: 'face', style: ['powerhouse', 'brawler'], stats: { physicality: 88, ability: 80, stardom: 82, fitness: 86, morale: 84, psychology: 74, promoAbility: 78, creativeInput: 58, charisma: 80 }, finisher: 'Detroit Destruction (running lariat)', signatureMove: 'Lady\'s Wrath', contractStatus: 'contracted', currentPromotion: 'WWA', contractEndWeek: 20, weeklyWage: 3500, willingToBreakContract: true }),
]

export const ALL_WRESTLERS: Wrestler[] = [
  ...WWG_WRESTLERS,
  ...FREE_AGENT_WRESTLERS,
  ...CONTRACTED_WRESTLERS
]
