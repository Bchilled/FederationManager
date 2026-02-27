import { create } from 'zustand'
import { v4 as uuid } from 'uuid'
import {
  GameState, GameMode, Difficulty, Company, Ring, Wrestler, StaffMember,
  Show, BookedMatch, Championship, ActiveStoryline, Feud, Faction,
  Email, PhoneContact, PhoneMessage, DarkEvent, MerchandiseItem,
  FinanceLedger, StaffRole, MatchType, OutcomeDecision
} from '../types'
import { FREE_AGENT_WRESTLERS, CONTRACTED_WRESTLERS, WWG_WRESTLERS } from '../data/wrestlers'
import { STORYLINE_TEMPLATES } from '../data/storylines'
import { STARTER_EMAILS, generateWeeklyEmails } from '../data/emails'
import { VENUES } from '../data/venues'
import { simulateShow } from '../engine/simulator'
import { calculateWeeklyFinance } from '../engine/financeEngine'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function defaultCompany(name: string, playerName: string, ring: Ring, startingMoney: number): Company {
  return {
    id: uuid(),
    name,
    playerName,
    foundedWeek: 1,
    money: startingMoney,
    ring,
    reputation: 10,
    fanbase: 5,
    moralityScore: 50,
    hasTVDeal: false,
    tvDealRevenue: 0,
    totalShows: 0,
    totalRevenue: 0,
    totalWages: 0
  }
}

function defaultChampionships(): Championship[] {
  const now = 1
  return [
    {
      id: uuid(), name: 'World Heavyweight Championship', tier: 'world', isTagTeam: false,
      history: [], legacyScore: 0, weeklyPrestigeCost: 200,
      isRetired: false, createdWeek: now
    },
    {
      id: uuid(), name: 'Tag Team Championship', tier: 'tag', isTagTeam: true,
      history: [], legacyScore: 0, weeklyPrestigeCost: 100,
      isRetired: false, createdWeek: now
    },
    {
      id: uuid(), name: "Women's Championship", tier: 'womens', isTagTeam: false,
      history: [], legacyScore: 0, weeklyPrestigeCost: 150,
      isRetired: false, createdWeek: now
    }
  ]
}

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState: GameState = {
  gameMode: 'rpg',
  difficulty: 'normal',
  currentWeek: 1,
  currentQuarter: 1,
  currentYear: 1,
  isPaused: false,
  isRunning: false,
  phase: 'intro',
  company: null,
  roster: [],
  staff: [],
  availableWrestlers: [...FREE_AGENT_WRESTLERS, ...CONTRACTED_WRESTLERS, ...WWG_WRESTLERS],
  factions: [],
  upcomingShow: null,
  showHistory: [],
  championships: [],
  storylineTemplates: STORYLINE_TEMPLATES,
  activeStorylines: [],
  feuds: [],
  ledger: [],
  merchandise: [],
  emails: [],
  contacts: [],
  darkEvents: [],
  weekNews: [],
  money: 50,
  popularity: 30,
  morality: 70,
  storyFlags: {}
}

// ─── Store ────────────────────────────────────────────────────────────────────

interface GameStore extends GameState {
  // Phase navigation
  setPhase: (phase: GameState['phase']) => void

  // Game start
  startNewGame: (mode: GameMode, difficulty: Difficulty) => void
  setStoryFlag: (key: string, value: boolean | string | number) => void

  // Company setup
  foundCompany: (name: string, playerName: string, ring: Ring, startingMoney: number) => void
  updateMoney: (delta: number) => void

  // Roster
  signWrestler: (wrestlerId: string, weeklyWage: number) => void
  releaseWrestler: (wrestlerId: string) => void
  updateWrestlerMorale: (wrestlerId: string, delta: number) => void
  injureWrestler: (wrestlerId: string, weeks: number, description: string) => void

  // Staff
  hireStaff: (name: string, role: StaffRole, quality: number, wage: number) => void
  fireStaff: (staffId: string) => void
  toggleStaffAutomation: (staffId: string) => void

  // Show booking
  createShow: (name: string, venueId: string, week: number, ticketPrice: number, ppv?: boolean) => void
  addMatchToShow: (showId: string, match: Omit<BookedMatch, 'id'>) => void
  removeMatchFromShow: (showId: string, matchId: string) => void
  updateMatchOutcome: (showId: string, matchId: string, decision: OutcomeDecision, winnerId?: string) => void
  runShow: () => void

  // Championships
  createChampionship: (name: string, tier: Championship['tier'], isTagTeam: boolean) => void
  assignChampion: (champId: string, wrestlerId: string, wrestlerName: string) => void
  retireChampionship: (champId: string) => void
  stealChampionship: (champId: string, fromPromotion: string) => void

  // Storylines
  startStoryline: (templateId: string, participantIds: string[], participantNames: string[]) => void
  advanceStoryline: (storylineId: string) => void
  endStoryline: (storylineId: string) => void

  // Feuds
  startFeud: (aId: string, bId: string, origin: Feud['origin']) => void
  endFeud: (feudId: string) => void

  // Factions
  createFaction: (name: string, memberIds: string[], leaderId: string, alignment: Faction['alignment']) => void
  disbandFaction: (factionId: string) => void

  // Merch
  addMerchandise: (item: Omit<MerchandiseItem, 'id'>) => void

  // Email
  readEmail: (emailId: string) => void
  actOnEmail: (emailId: string, choiceId: string) => void
  starEmail: (emailId: string) => void

  // Phone
  sendMessage: (contactId: string, message: string) => void

  // Week advance
  advanceWeek: () => void

  // Dark events
  resolveDarkEvent: (eventId: string, resolution: string) => void

  // Morality
  adjustMorality: (delta: number, which: 'money' | 'popularity' | 'morality') => void

  // Save / Load
  saveGame: () => void
  loadGame: () => void
}

export const useGameStore = create<GameStore>()((set, get) => ({
  ...initialState,

  setPhase: (phase) => set({ phase }),

  startNewGame: (mode, difficulty) => {
    const starterEmails = STARTER_EMAILS.map(e => ({ ...e, week: 1 }))
    set({
      ...initialState,
      gameMode: mode,
      difficulty,
      isRunning: true,
      phase: mode === 'rpg' ? 'story_opening' : 'company_setup',
      championships: defaultChampionships(),
      emails: starterEmails,
      availableWrestlers: [...FREE_AGENT_WRESTLERS, ...CONTRACTED_WRESTLERS, ...WWG_WRESTLERS],
      money: difficulty === 'easy' ? 70 : difficulty === 'normal' ? 50 : difficulty === 'hard' ? 30 : 50,
      morality: 70,
      popularity: 30,
    })
  },

  setStoryFlag: (key, value) => set(s => ({ storyFlags: { ...s.storyFlags, [key]: value } })),

  foundCompany: (name, playerName, ring, startingMoney) => {
    const company = defaultCompany(name, playerName, ring, startingMoney)
    set({
      company,
      phase: 'game',
      championships: defaultChampionships(),
    })
  },

  updateMoney: (delta) => set(s => {
    if (!s.company) return {}
    const newMoney = s.company.money + delta
    return { company: { ...s.company, money: newMoney } }
  }),

  signWrestler: (wrestlerId, weeklyWage) => set(s => {
    const wrestler = s.availableWrestlers.find(w => w.id === wrestlerId)
    if (!wrestler) return {}
    const signed: Wrestler = {
      ...wrestler,
      contractStatus: 'your_roster',
      currentPromotion: s.company?.name ?? 'Your Company',
      weeklyWage,
      wins: 0,
      losses: 0,
      draws: 0
    }
    const newContact: PhoneContact = {
      id: wrestler.id,
      name: wrestler.name,
      role: 'Wrestler',
      isWrestler: true,
      isStaff: false,
      messages: [{ id: uuid(), contactId: wrestler.id, contactName: wrestler.name, message: `Hey boss, looking forward to working with ${s.company?.name ?? 'you'}. Let's make some money.`, fromPlayer: false, week: s.currentWeek, timestamp: Date.now() }],
      unread: 1
    }
    return {
      roster: [...s.roster, signed],
      availableWrestlers: s.availableWrestlers.filter(w => w.id !== wrestlerId),
      contacts: [...s.contacts, newContact]
    }
  }),

  releaseWrestler: (wrestlerId) => set(s => {
    const wrestler = s.roster.find(w => w.id === wrestlerId)
    if (!wrestler) return {}
    const released: Wrestler = { ...wrestler, contractStatus: 'free_agent', currentPromotion: undefined }
    return {
      roster: s.roster.filter(w => w.id !== wrestlerId),
      availableWrestlers: [...s.availableWrestlers, released]
    }
  }),

  updateWrestlerMorale: (wrestlerId, delta) => set(s => ({
    roster: s.roster.map(w => w.id === wrestlerId
      ? { ...w, stats: { ...w.stats, morale: Math.max(0, Math.min(100, w.stats.morale + delta)) } }
      : w)
  })),

  injureWrestler: (wrestlerId, weeks, description) => set(s => ({
    roster: s.roster.map(w => w.id === wrestlerId
      ? { ...w, injuryWeeksRemaining: weeks, injuryDescription: description, contractStatus: 'injured_out' }
      : w)
  })),

  hireStaff: (name, role, quality, wage) => set(s => ({
    staff: [...s.staff, {
      id: uuid(),
      name,
      role,
      quality,
      weeklyWage: wage,
      morale: 80,
      isAutomated: false,
      weeksEmployed: 0
    }]
  })),

  fireStaff: (staffId) => set(s => ({ staff: s.staff.filter(st => st.id !== staffId) })),

  toggleStaffAutomation: (staffId) => set(s => ({
    staff: s.staff.map(st => st.id === staffId ? { ...st, isAutomated: !st.isAutomated } : st)
  })),

  createShow: (name, venueId, week, ticketPrice, ppv = false) => set(s => {
    const venue = VENUES.find(v => v.id === venueId)
    if (!venue) return {}
    const show: Show = {
      id: uuid(),
      name,
      venueId,
      venueName: venue.name,
      region: venue.region,
      week,
      card: [],
      ticketPrice,
      capacity: venue.capacity,
      isBooked: true,
      ppv
    }
    return { upcomingShow: show }
  }),

  addMatchToShow: (showId, match) => set(s => {
    if (!s.upcomingShow || s.upcomingShow.id !== showId) return {}
    const newMatch: BookedMatch = { ...match, id: uuid() }
    return { upcomingShow: { ...s.upcomingShow, card: [...s.upcomingShow.card, newMatch] } }
  }),

  removeMatchFromShow: (showId, matchId) => set(s => {
    if (!s.upcomingShow || s.upcomingShow.id !== showId) return {}
    return { upcomingShow: { ...s.upcomingShow, card: s.upcomingShow.card.filter(m => m.id !== matchId) } }
  }),

  updateMatchOutcome: (showId, matchId, decision, winnerId) => set(s => {
    if (!s.upcomingShow || s.upcomingShow.id !== showId) return {}
    return {
      upcomingShow: {
        ...s.upcomingShow,
        card: s.upcomingShow.card.map(m =>
          m.id === matchId ? { ...m, outcomeDecision: decision, chosenWinnerId: winnerId } : m
        )
      }
    }
  }),

  runShow: () => {
    const state = get()
    if (!state.upcomingShow || !state.company) return
    const { show, updatedRoster, finance, darkEvents } = simulateShow(
      state.upcomingShow,
      state.roster,
      state.staff,
      state.championships,
      state.difficulty,
      state.company
    )
    const newLedger: FinanceLedger = {
      week: state.currentWeek,
      income: finance.income,
      expenses: finance.expenses,
      net: finance.net,
      breakdown: finance.breakdown
    }
    set(s => ({
      showHistory: [...s.showHistory, show],
      upcomingShow: null,
      roster: updatedRoster,
      company: s.company ? {
        ...s.company,
        money: s.company.money + finance.net,
        totalShows: s.company.totalShows + 1,
        totalRevenue: s.company.totalRevenue + finance.income,
        totalWages: s.company.totalWages + finance.breakdown.wages
      } : s.company,
      ledger: [...s.ledger, newLedger],
      darkEvents: [...s.darkEvents, ...darkEvents],
      popularity: Math.max(0, Math.min(100, s.popularity + (show.result?.overallPop ?? 0) / 10 - 2)),
    }))
  },

  createChampionship: (name, tier, isTagTeam) => set(s => ({
    championships: [...s.championships, {
      id: uuid(), name, tier, isTagTeam,
      history: [], legacyScore: 0, weeklyPrestigeCost: 150,
      isRetired: false, createdWeek: s.currentWeek
    }]
  })),

  assignChampion: (champId, wrestlerId, wrestlerName) => set(s => {
    const now = s.currentWeek
    return {
      championships: s.championships.map(c => {
        if (c.id !== champId) return c
        const history = c.currentHolderId
          ? [...c.history, { wrestlerId: c.currentHolderId, wrestlerName: c.currentHolderName!, wonWeek: c.reignStartWeek!, lostWeek: now, defenses: 0 }]
          : c.history
        return { ...c, currentHolderId: wrestlerId, currentHolderName: wrestlerName, reignStartWeek: now, history, legacyScore: c.legacyScore + 10 }
      })
    }
  }),

  retireChampionship: (champId) => set(s => ({
    championships: s.championships.map(c => c.id === champId ? { ...c, isRetired: true } : c)
  })),

  stealChampionship: (champId, fromPromotion) => set(s => ({
    championships: s.championships.map(c => c.id === champId ? { ...c, stolenFrom: fromPromotion } : c)
  })),

  startStoryline: (templateId, participantIds, participantNames) => set(s => {
    const template = s.storylineTemplates.find(t => t.id === templateId)
    if (!template) return {}
    const active: ActiveStoryline = {
      id: uuid(), templateId,
      title: template.title.replace('{A}', participantNames[0] ?? '?').replace('{B}', participantNames[1] ?? '?'),
      participants: participantIds,
      participantNames,
      startWeek: s.currentWeek,
      endWeek: s.currentWeek + template.weeksTotal,
      currentStep: 0,
      completed: false,
      heatAccumulated: 0
    }
    return { activeStorylines: [...s.activeStorylines, active] }
  }),

  advanceStoryline: (storylineId) => set(s => ({
    activeStorylines: s.activeStorylines.map(sl =>
      sl.id === storylineId
        ? { ...sl, currentStep: sl.currentStep + 1, heatAccumulated: sl.heatAccumulated + 5 }
        : sl
    )
  })),

  endStoryline: (storylineId) => set(s => ({
    activeStorylines: s.activeStorylines.map(sl =>
      sl.id === storylineId ? { ...sl, completed: true } : sl
    )
  })),

  startFeud: (aId, bId, origin) => set(s => {
    const wA = s.roster.find(w => w.id === aId)
    const wB = s.roster.find(w => w.id === bId)
    if (!wA || !wB) return {}
    const feud: Feud = {
      id: uuid(), wrestlerAId: aId, wrestlerBId: bId,
      wrestlerAName: wA.name, wrestlerBName: wB.name,
      intensity: 20, weekStarted: s.currentWeek,
      isActive: true, origin
    }
    return { feuds: [...s.feuds, feud] }
  }),

  endFeud: (feudId) => set(s => ({
    feuds: s.feuds.map(f => f.id === feudId ? { ...f, isActive: false } : f)
  })),

  createFaction: (name, memberIds, leaderId, alignment) => set(s => {
    const members = s.roster.filter(w => memberIds.includes(w.id))
    const faction: Faction = {
      id: uuid(), name,
      memberIds, memberNames: members.map(m => m.name),
      leaderId, alignment,
      popularity: 30, loyalty: 80,
      createdWeek: s.currentWeek,
      hasMerch: false, merchandiseRevenue: 0
    }
    return { factions: [...s.factions, faction] }
  }),

  disbandFaction: (factionId) => set(s => ({
    factions: s.factions.filter(f => f.id !== factionId)
  })),

  addMerchandise: (item) => set(s => ({
    merchandise: [...s.merchandise, { ...item, id: uuid() }]
  })),

  readEmail: (emailId) => set(s => ({
    emails: s.emails.map(e => e.id === emailId ? { ...e, isRead: true } : e)
  })),

  actOnEmail: (emailId, choiceId) => {
    const state = get()
    const email = state.emails.find(e => e.id === emailId)
    if (!email || !email.choices) return
    const choice = email.choices.find(c => c.id === choiceId)
    if (!choice) return
    set(s => ({
      emails: s.emails.map(e => e.id === emailId ? { ...e, hasBeenActedOn: true, isRead: true } : e),
      company: s.company && choice.moneyImpact ? { ...s.company, money: s.company.money + choice.moneyImpact } : s.company,
      popularity: choice.popularityImpact ? Math.max(0, Math.min(100, s.popularity + choice.popularityImpact)) : s.popularity,
      morality: choice.moralityImpact ? Math.max(0, Math.min(100, s.morality + choice.moralityImpact)) : s.morality,
    }))
  },

  starEmail: (emailId) => set(s => ({
    emails: s.emails.map(e => e.id === emailId ? { ...e, isStarred: !e.isStarred } : e)
  })),

  sendMessage: (contactId, message) => set(s => {
    const msg: PhoneMessage = {
      id: uuid(), contactId,
      contactName: s.contacts.find(c => c.id === contactId)?.name ?? '',
      message, fromPlayer: true,
      week: s.currentWeek, timestamp: Date.now()
    }
    return {
      contacts: s.contacts.map(c => c.id === contactId
        ? { ...c, messages: [...c.messages, msg] }
        : c)
    }
  }),

  advanceWeek: () => {
    const state = get()
    if (!state.company) return

    const newWeek = state.currentWeek + 1
    const newQuarter = Math.ceil(newWeek / 13)
    const newYear = Math.ceil(newWeek / 52)

    // Weekly finance drain (wages, overheads)
    const weeklyFinance = calculateWeeklyFinance(state.roster, state.staff, state.company, state.merchandise)

    // Generate new emails
    const newEmails = generateWeeklyEmails(
      newWeek,
      state.company.name,
      state.roster.length,
      state.company.money + weeklyFinance.net
    ).map(e => ({ ...e, id: uuid(), week: newWeek }))

    // Heal wrestlers
    const updatedRoster = state.roster.map(w => {
      if (w.injuryWeeksRemaining > 0) {
        const remaining = w.injuryWeeksRemaining - 1
        return {
          ...w,
          injuryWeeksRemaining: remaining,
          contractStatus: remaining === 0 ? 'your_roster' as const : 'injured_out' as const,
          injuryDescription: remaining === 0 ? undefined : w.injuryDescription
        }
      }
      return w
    })

    // Advance storylines
    const updatedStorylines = state.activeStorylines.map(sl => {
      if (!sl.completed && newWeek >= sl.endWeek) return { ...sl, completed: true }
      return sl
    })

    set(s => ({
      currentWeek: newWeek,
      currentQuarter: newQuarter,
      currentYear: newYear,
      roster: updatedRoster,
      activeStorylines: updatedStorylines,
      emails: [...s.emails, ...newEmails],
      company: s.company ? {
        ...s.company,
        money: s.company.money + weeklyFinance.net,
        moralityScore: Math.max(0, Math.min(100, (s.company.moralityScore ?? 50) + (weeklyFinance.net > 0 ? 0.5 : -0.5)))
      } : s.company,
      ledger: weeklyFinance.net !== 0 ? [...s.ledger, {
        week: newWeek,
        income: weeklyFinance.income,
        expenses: weeklyFinance.expenses,
        net: weeklyFinance.net,
        breakdown: weeklyFinance.breakdown
      }] : s.ledger
    }))
  },

  resolveDarkEvent: (eventId, resolution) => set(s => ({
    darkEvents: s.darkEvents.map(e => e.id === eventId ? { ...e, resolved: true, resolution } : e)
  })),

  adjustMorality: (delta, which) => set(s => ({
    [which]: Math.max(0, Math.min(100, (s[which] as number) + delta))
  })),

  saveGame: () => {
    const state = get()
    try {
      localStorage.setItem('fwm_save', JSON.stringify({
        gameMode: state.gameMode,
        difficulty: state.difficulty,
        currentWeek: state.currentWeek,
        company: state.company,
        roster: state.roster,
        staff: state.staff,
        showHistory: state.showHistory,
        championships: state.championships,
        activeStorylines: state.activeStorylines,
        feuds: state.feuds,
        factions: state.factions,
        ledger: state.ledger,
        emails: state.emails,
        contacts: state.contacts,
        darkEvents: state.darkEvents,
        money: state.money,
        popularity: state.popularity,
        morality: state.morality,
        storyFlags: state.storyFlags,
        savedAt: Date.now()
      }))
    } catch { /* ignore */ }
  },

  loadGame: () => {
    try {
      const raw = localStorage.getItem('fwm_save')
      if (!raw) return
      const save = JSON.parse(raw)
      set({
        ...save,
        phase: 'game',
        isRunning: true,
        isPaused: false,
        availableWrestlers: [...FREE_AGENT_WRESTLERS, ...CONTRACTED_WRESTLERS, ...WWG_WRESTLERS].filter(
          w => !save.roster?.find((r: Wrestler) => r.id === w.id)
        ),
        storylineTemplates: STORYLINE_TEMPLATES,
        upcomingShow: null
      })
    } catch { /* ignore */ }
  }
}))

// Save shortcut
export function hasSavedGame(): boolean {
  return !!localStorage.getItem('fwm_save')
}
