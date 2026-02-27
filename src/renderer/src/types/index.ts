// ─── Enumerations ──────────────────────────────────────────────────────────────

export type GameMode = 'rpg' | 'sandbox'
export type Difficulty = 'easy' | 'normal' | 'hard' | 'super_series'

export type WrestlerAlignment = 'face' | 'heel' | 'tweener'
export type WrestlerStyle = 'technical' | 'powerhouse' | 'high_flyer' | 'brawler' | 'submission' | 'showman' | 'hardcore' | 'luchador'
export type ContractStatus = 'free_agent' | 'contracted' | 'your_roster' | 'injured_out'

export type StaffRole =
  | 'head_writer' | 'writer' | 'announcer' | 'commentator' | 'referee'
  | 'ring_announcer' | 'audio_engineer' | 'video_editor' | 'camera_operator'
  | 'doctor' | 'interviewer' | 'security' | 'accountant' | 'social_media_manager'
  | 'booking_assistant' | 'road_agent' | 'merch_manager'

export type MatchType =
  | 'singles' | 'tag_team' | 'triple_threat' | 'four_way' | 'mixed_tag'
  | 'must_submit' | 'last_man_standing' | 'i_quit' | 'retirement'
  | 'hair_vs_hair' | 'casket' | 'ladder' | 'hardcore' | 'table'
  | 'cage' | 'colosseum' | 'faction_battle' | 'special_guest_referee'
  | 'contract' | 'number_one_contender' | 'number_one_contender_tag' | 'championship'

export type OutcomeDecision = 'random' | 'chosen' | 'wrestlers_decide'

export type Region =
  | 'north_america_north' | 'north_america_south' | 'canada'
  | 'europe' | 'mexico' | 'japan' | 'uk' | 'australia'

export type VenueSize = 'small' | 'medium' | 'large' | 'arena' | 'stadium'

export type ChampionshipTier = 'world' | 'tag' | 'womens' | 'custom'

export type StorylineLength = 'short' | 'medium' | 'long'

export type FanSentiment = 'red_hot' | 'hot' | 'warm' | 'neutral' | 'cold' | 'hostile'

export type MoralityChoice = 'money' | 'popularity' | 'morality'

export type EmailCategory = 'staff' | 'wrestler' | 'legal' | 'sponsor' | 'media' | 'fan' | 'competitor' | 'system'

export type PhoneTab = 'messages' | 'contacts' | 'notifications'
export type LaptopTab = 'email' | 'browser' | 'contracts' | 'finances'
export type TVTab = 'roster' | 'shows' | 'championships' | 'reports' | 'news'

// ─── Wrestler ─────────────────────────────────────────────────────────────────

export interface WrestlerStats {
  physicality: number    // 1–100 strength/conditioning
  ability: number        // 1–100 in-ring skill
  stardom: number        // 1–100 marketability/draw
  fitness: number        // 1–100 health/injury resistance
  morale: number         // 1–100 effort in matches
  psychology: number     // 1–100 storytelling ability
  promoAbility: number   // 1–100 mic work
  creativeInput: number  // 1–100 creative value
  charisma: number       // 1–100 fan connection
}

export interface Wrestler {
  id: string
  name: string
  realName?: string
  height: string          // e.g. "6'2""
  weight: number          // lbs
  billedFrom: string
  age: number
  alignment: WrestlerAlignment
  style: WrestlerStyle[]
  stats: WrestlerStats
  finisher: string
  signatureMove: string
  gimmickItem?: string    // special weapon/prop
  catchphrase?: string
  heelTurn: boolean
  faceTurn: boolean
  // Contract
  contractStatus: ContractStatus
  currentPromotion?: string
  contractEndWeek?: number
  weeklyWage: number
  willingToBreakContract: boolean
  interestedInJoining: boolean
  // Record
  wins: number
  losses: number
  draws: number
  // Status
  injuryWeeksRemaining: number
  injuryDescription?: string
  // Extras
  hasFaction?: string
  manager?: string
  isDead?: boolean        // casket match result
  isRetired?: boolean
  isLocked?: boolean      // requires manager to approach
  // Social
  socialMediaFollowing: number
  socialMediaRestricted: boolean
  // Tags for search
  tags: string[]
}

// ─── Staff ────────────────────────────────────────────────────────────────────

export interface StaffMember {
  id: string
  name: string
  role: StaffRole
  quality: number         // 1–100
  weeklyWage: number
  morale: number          // 1–100
  isAutomated: boolean
  automationSettings?: Record<string, string | number | boolean>
  isWrestlerDoubling?: boolean  // wrestler covering a staff role
  wrestlerId?: string
  weeksEmployed: number
}

// ─── Venue ────────────────────────────────────────────────────────────────────

export interface Venue {
  id: string
  name: string
  city: string
  region: Region
  capacity: number
  size: VenueSize
  weeklyRate: number
  logistics: number       // travel/logistics cost multiplier
  available: boolean
  qualityRating: number   // 1–5 chairs, acoustics, etc.
}

// ─── Championships ────────────────────────────────────────────────────────────

export interface ChampionshipReign {
  wrestlerId: string
  wrestlerName: string
  wonWeek: number
  lostWeek?: number
  defenses: number
}

export interface Championship {
  id: string
  name: string
  tier: ChampionshipTier
  isTagTeam: boolean
  currentHolderId?: string
  currentHolderName?: string
  currentHolderIds?: string[]   // tag team
  currentHolderNames?: string[] // tag team
  reignStartWeek?: number
  history: ChampionshipReign[]
  legacyScore: number     // 0–1000, builds over time
  weeklyPrestigeCost: number
  isRetired: boolean
  createdWeek: number
  stolenFrom?: string     // promotion name if stolen
}

// ─── Shows & Matches ──────────────────────────────────────────────────────────

export interface BookedMatch {
  id: string
  matchType: MatchType
  participants: string[]      // wrestler IDs
  participantNames: string[]
  tagTeams?: string[][]       // for tag: [[id1,id2],[id3,id4]]
  championshipId?: string     // if title on the line
  isNumberOneContender?: boolean
  guestRefereeId?: string
  outcomeDecision: OutcomeDecision
  chosenWinnerId?: string     // if outcomeDecision === 'chosen'
  result?: MatchResult
  position: number            // slot on card 0=opener ... n=main event
  isPreShow?: boolean
  segmentType?: 'match' | 'promo' | 'video_package' | 'entrance' | 'break'
  promoWrestlerId?: string
  promoType?: string
  notes?: string
}

export interface MatchResult {
  winnerId?: string
  winnerName?: string
  winnerIds?: string[]
  method: 'pinfall' | 'submission' | 'dq' | 'countout' | 'escape' | 'no_contest' | 'last_standing'
  popScore: number        // 0–100
  matchQuality: number    // 0–100
  duration: number        // minutes
  incidents: string[]     // injuries, surprises, etc.
  crowdChant?: string
}

export interface Show {
  id: string
  name: string
  venueId: string
  venueName: string
  region: Region
  week: number
  card: BookedMatch[]
  ticketPrice: number
  attendance?: number
  capacity: number
  result?: ShowResult
  isBooked: boolean
  isTwoNight?: boolean
  ppv?: boolean
}

export interface ShowResult {
  attendance: number
  gateRevenue: number
  merchandiseRevenue: number
  costs: number
  unknownCosts: number
  overallPop: number      // 0–100 average
  ratings?: number        // TV ratings if applicable
  securityIncidents: string[]
  injuries: string[]
  fanSentiment: FanSentiment
  notes: string[]
}

// ─── Storylines & Feuds ───────────────────────────────────────────────────────

export interface StorylineTemplate {
  id: string
  title: string
  description: string
  length: StorylineLength
  weeksTotal: number
  keywords: string[]
  participantCount: number
  isTagTeam: boolean
  bestFor: WrestlerAlignment[]
  heatGain: number
  popularityGain: number
  moralityImpact: number
  steps: string[]         // narrative beats
}

export interface ActiveStoryline {
  id: string
  templateId: string
  title: string
  participants: string[]      // wrestler IDs
  participantNames: string[]
  startWeek: number
  endWeek: number
  currentStep: number
  completed: boolean
  heatAccumulated: number
}

export interface Feud {
  id: string
  wrestlerAId: string
  wrestlerBId: string
  wrestlerAName: string
  wrestlerBName: string
  intensity: number       // 0–100
  weekStarted: number
  isActive: boolean
  origin: 'ring' | 'social_media' | 'backstage' | 'irl'
  storylineId?: string
}

// ─── Factions ────────────────────────────────────────────────────────────────

export interface Faction {
  id: string
  name: string
  memberIds: string[]
  memberNames: string[]
  leaderId: string
  alignment: WrestlerAlignment
  popularity: number
  loyalty: number         // 0–100
  createdWeek: number
  hasMerch: boolean
  merchandiseRevenue: number
}

// ─── Finance ─────────────────────────────────────────────────────────────────

export interface FinanceLedger {
  week: number
  income: number
  expenses: number
  net: number
  breakdown: {
    gate: number
    merch: number
    tv: number
    sponsorship: number
    wages: number
    venue: number
    production: number
    security: number
    medical: number
    legal: number
    other: number
  }
}

export interface MerchandiseItem {
  id: string
  name: string
  type: 'tshirt' | 'belt_replica' | 'foam_finger' | 'signed_photo' | 'meet_greet' | 'limited'
  price: number
  weeklySales: number
  associatedWrestlerId?: string
  associatedFactionId?: string
  associatedChampionshipId?: string
}

// ─── Emails ───────────────────────────────────────────────────────────────────

export interface Email {
  id: string
  from: string
  subject: string
  body: string
  week: number
  category: EmailCategory
  isRead: boolean
  isStarred: boolean
  isUrgent: boolean
  choices?: EmailChoice[]
  hasBeenActedOn?: boolean
}

export interface EmailChoice {
  id: string
  label: string
  consequence?: string
  moneyImpact?: number
  moraleImpact?: number
  moralityImpact?: number
  popularityImpact?: number
}

// ─── Phone Messages ───────────────────────────────────────────────────────────

export interface PhoneMessage {
  id: string
  contactId: string
  contactName: string
  message: string
  fromPlayer: boolean
  week: number
  timestamp: number
}

export interface PhoneContact {
  id: string
  name: string
  role: string
  isWrestler: boolean
  isStaff: boolean
  messages: PhoneMessage[]
  unread: number
}

// ─── Events & Dark Events ────────────────────────────────────────────────────

export interface DarkEvent {
  id: string
  week: number
  type: 'drug_death' | 'bar_assault' | 'fan_assault' | 'stalker' | 'steroid_scandal' | 'head_trauma' | 'contract_dispute' | 'walkout' | 'media_story'
  wrestlerId?: string
  wrestlerName?: string
  description: string
  moneyImpact: number
  moraleImpact: number
  moralityImpact: number
  popularityImpact: number
  resolved: boolean
  resolution?: string
}

// ─── Company ─────────────────────────────────────────────────────────────────

export interface Ring {
  size: 'small' | 'standard' | 'large'
  ropeType: 'rope' | 'wire'
  cushionQuality: 'basic' | 'standard' | 'premium'
  cost: number
}

export interface Company {
  id: string
  name: string
  playerName: string
  foundedWeek: number
  money: number
  ring: Ring
  // Scores (0–100)
  reputation: number
  fanbase: number
  moralityScore: number
  // TV deal
  hasTVDeal: boolean
  tvDealRevenue: number
  tvNetwork?: string
  // Records
  totalShows: number
  totalRevenue: number
  totalWages: number
}

// ─── Game State ───────────────────────────────────────────────────────────────

export interface WeekNews {
  week: number
  headlines: string[]
}

export interface GameState {
  // Meta
  gameMode: GameMode
  difficulty: Difficulty
  currentWeek: number
  currentQuarter: number   // 1–4
  currentYear: number
  isPaused: boolean
  isRunning: boolean       // game started
  phase: GamePhase

  // Company
  company: Company | null

  // People
  roster: Wrestler[]
  staff: StaffMember[]
  availableWrestlers: Wrestler[]   // free agents / other promotions
  factions: Faction[]

  // Shows
  upcomingShow: Show | null
  showHistory: Show[]

  // Championships
  championships: Championship[]

  // Storylines
  storylineTemplates: StorylineTemplate[]
  activeStorylines: ActiveStoryline[]
  feuds: Feud[]

  // Finance
  ledger: FinanceLedger[]
  merchandise: MerchandiseItem[]

  // Communication
  emails: Email[]
  contacts: PhoneContact[]

  // Events
  darkEvents: DarkEvent[]
  weekNews: WeekNews[]

  // Morality triangle (0–100 each)
  money: number
  popularity: number
  morality: number

  // RPG story tracking
  storyFlags: Record<string, boolean | string | number>
}

export type GamePhase =
  | 'intro'
  | 'main_menu'
  | 'story_opening'
  | 'mode_select'
  | 'company_setup'
  | 'game'
