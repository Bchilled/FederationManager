import { v4 as uuid } from 'uuid'
import {
  Show, Wrestler, StaffMember, Championship, Difficulty, Company,
  BookedMatch, MatchResult, ShowResult, DarkEvent, Region
} from '../types'

// Regional pop modifiers based on wrestler style + fan preferences
function regionModifier(style: string[], region: Region): number {
  const mods: Record<Region, Record<string, number>> = {
    north_america_north: { hardcore: 15, brawler: 12, powerhouse: 8 },
    north_america_south: { brawler: 10, powerhouse: 10, showman: 8 },
    canada: { technical: 15, submission: 12 },
    europe: { technical: 18, high_flyer: 12, submission: 10 },
    mexico: { luchador: 25, high_flyer: 20 },
    japan: { technical: 20, submission: 15 },
    uk: { technical: 12, brawler: 10 },
    australia: { brawler: 12, powerhouse: 10 }
  }
  const regionMods = mods[region] ?? {}
  return style.reduce((acc, s) => acc + (regionMods[s] ?? 0), 0)
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, v))
}

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// Calculate a match's base quality given participants
function matchQuality(wrestlers: Wrestler[], matchType: string, staff: StaffMember[]): number {
  if (wrestlers.length === 0) return 0
  const avgAbility = wrestlers.reduce((s, w) => s + w.stats.ability, 0) / wrestlers.length
  const avgPsychology = wrestlers.reduce((s, w) => s + w.stats.psychology, 0) / wrestlers.length
  const avgMorale = wrestlers.reduce((s, w) => s + w.stats.morale, 0) / wrestlers.length
  const avgFitness = wrestlers.reduce((s, w) => s + w.stats.fitness, 0) / wrestlers.length

  const refQuality = staff.find(s => s.role === 'referee')?.quality ?? 50
  const writerQuality = staff.find(s => s.role === 'head_writer' || s.role === 'writer')?.quality ?? 40

  let base = (avgAbility * 0.35 + avgPsychology * 0.25 + avgMorale * 0.2 + avgFitness * 0.1 + refQuality * 0.05 + writerQuality * 0.05)
  base += rand(-8, 8) // randomness
  return clamp(base)
}

// Pop score for a match
function matchPop(wrestlers: Wrestler[], quality: number, region: Region, isTitle: boolean, cardPosition: number, totalMatches: number): number {
  const avgStardom = wrestlers.reduce((s, w) => s + w.stats.stardom, 0) / wrestlers.length
  const avgCharisma = wrestlers.reduce((s, w) => s + w.stats.charisma, 0) / wrestlers.length
  const regionalBonus = wrestlers.reduce((acc, w) => acc + regionModifier(w.style as string[], region), 0) / wrestlers.length

  // Position bonus: main event and opener get boosts
  const isMainEvent = cardPosition === totalMatches - 1
  const isOpener = cardPosition === 0
  const positionBonus = isMainEvent ? 12 : isOpener ? 5 : 0

  let pop = (avgStardom * 0.3 + avgCharisma * 0.25 + quality * 0.3 + regionalBonus * 0.15)
  pop += positionBonus
  if (isTitle) pop += 10
  pop += rand(-10, 10)
  return clamp(pop)
}

// Determine match winner
function determineWinner(match: BookedMatch, wrestlers: Wrestler[]): string {
  if (match.outcomeDecision === 'chosen' && match.chosenWinnerId) {
    return match.chosenWinnerId
  }
  if (match.outcomeDecision === 'wrestlers_decide') {
    // Creative wrestlers influence the result
    const sorted = [...wrestlers].sort((a, b) => b.stats.creativeInput - a.stats.creativeInput)
    if (sorted[0].stats.creativeInput > 70) return sorted[0].id
  }
  // Random weighted by stardom + morale + ability
  const total = wrestlers.reduce((s, w) => s + w.stats.stardom + w.stats.morale + w.stats.ability, 0)
  let roll = Math.random() * total
  for (const w of wrestlers) {
    roll -= (w.stats.stardom + w.stats.morale + w.stats.ability)
    if (roll <= 0) return w.id
  }
  return wrestlers[0].id
}

// Injury check
function checkInjury(wrestler: Wrestler, matchType: string): { injured: boolean; weeks: number; description: string } {
  const riskMap: Record<string, number> = {
    hardcore: 0.18, ladder: 0.2, last_man_standing: 0.15, cage: 0.14, table: 0.12
  }
  const baseRisk = riskMap[matchType] ?? 0.05
  const fitnessModifier = (100 - wrestler.stats.fitness) / 200
  const risk = baseRisk + fitnessModifier
  if (Math.random() < risk) {
    const weeks = rand(1, matchType === 'ladder' || matchType === 'hardcore' ? 8 : 4)
    const descriptions = ['knee injury', 'shoulder separation', 'rib contusion', 'concussion protocol', 'torn muscle', 'sprained ankle']
    return { injured: true, weeks, description: descriptions[rand(0, descriptions.length - 1)] }
  }
  return { injured: false, weeks: 0, description: '' }
}

export function simulateShow(
  show: Show,
  roster: Wrestler[],
  staff: StaffMember[],
  championships: Championship[],
  difficulty: Difficulty,
  company: Company
): {
  show: Show
  updatedRoster: Wrestler[]
  finance: { income: number; expenses: number; net: number; breakdown: FinanceBreakdown }
  darkEvents: DarkEvent[]
} {
  const updatedRoster = roster.map(w => ({ ...w }))
  const darkEvents: DarkEvent[] = []
  const incidents: string[] = []
  const injuries: string[] = []

  // Security quality check
  const securityQuality = staff.find(s => s.role === 'security')?.quality ?? 0
  const securityIncidents: string[] = []
  if (Math.random() < 0.12 - securityQuality / 1200) {
    securityIncidents.push('Fan jumped the barricade')
    incidents.push('Security incident: fan jumped the barricade')
  }

  // Simulate each match
  const simulatedCard: BookedMatch[] = show.card.map((match, idx) => {
    if (match.segmentType && match.segmentType !== 'match') {
      return { ...match, result: undefined }
    }

    const participants = match.participants
      .map(id => updatedRoster.find(w => w.id === id))
      .filter(Boolean) as Wrestler[]

    if (participants.length === 0) return match

    const quality = matchQuality(participants, match.matchType, staff)
    const pop = matchPop(participants, quality, show.region, !!match.championshipId, idx, show.card.filter(m => !m.segmentType || m.segmentType === 'match').length)
    const winnerId = determineWinner(match, participants)
    const winner = participants.find(w => w.id === winnerId)
    const duration = rand(8, match.matchType === 'colosseum' ? 60 : match.matchType === 'hardcore' ? 25 : 20)

    // Update records
    participants.forEach(p => {
      const rosterIdx = updatedRoster.findIndex(w => w.id === p.id)
      if (rosterIdx < 0) return
      if (p.id === winnerId) {
        updatedRoster[rosterIdx] = { ...updatedRoster[rosterIdx], wins: updatedRoster[rosterIdx].wins + 1 }
      } else {
        updatedRoster[rosterIdx] = { ...updatedRoster[rosterIdx], losses: updatedRoster[rosterIdx].losses + 1 }
        // Morale hit on loss (small)
        const moraleDrop = rand(1, 5)
        updatedRoster[rosterIdx].stats = { ...updatedRoster[rosterIdx].stats, morale: clamp(updatedRoster[rosterIdx].stats.morale - moraleDrop) }
      }
      // Injury check
      const injuryCheck = checkInjury(p, match.matchType)
      if (injuryCheck.injured) {
        updatedRoster[rosterIdx] = {
          ...updatedRoster[rosterIdx],
          injuryWeeksRemaining: injuryCheck.weeks,
          injuryDescription: injuryCheck.description,
          contractStatus: 'injured_out'
        }
        injuries.push(`${p.name} — ${injuryCheck.description} (${injuryCheck.weeks}w)`)
      }
    })

    const result: MatchResult = {
      winnerId,
      winnerName: winner?.name,
      method: match.matchType === 'must_submit' ? 'submission'
        : match.matchType === 'last_man_standing' ? 'last_standing'
        : match.matchType === 'cage' ? 'escape'
        : Math.random() < 0.08 ? 'dq'
        : Math.random() < 0.04 ? 'countout'
        : 'pinfall',
      popScore: pop,
      matchQuality: quality,
      duration,
      incidents: [],
      crowdChant: pop > 80 ? `THIS IS AWESOME` : pop > 65 ? undefined : undefined
    }

    // i quit — loser leaves
    if (match.matchType === 'i_quit') {
      const loser = participants.find(p => p.id !== winnerId)
      if (loser) {
        const rIdx = updatedRoster.findIndex(w => w.id === loser.id)
        if (rIdx >= 0) {
          updatedRoster[rIdx] = { ...updatedRoster[rIdx], contractStatus: 'free_agent', currentPromotion: undefined }
          incidents.push(`${loser.name} quit and has been released.`)
        }
      }
    }

    return { ...match, result }
  })

  // Overall show pop
  const matchPops = simulatedCard
    .map(m => m.result?.popScore)
    .filter((p): p is number => p !== undefined)
  const overallPop = matchPops.length ? matchPops.reduce((s, p) => s + p, 0) / matchPops.length : 0

  // Attendance (based on fanbase, popularity, ticket price, venue)
  const baseDemand = (company.fanbase * 2 + company.reputation * 1.5) * 10
  const priceModifier = Math.max(0.4, 1 - (show.ticketPrice - 15) / 200)
  const attendance = Math.min(show.capacity, Math.floor(baseDemand * priceModifier * (0.8 + Math.random() * 0.4)))
  const attendanceRate = attendance / show.capacity

  // Finance
  const gate = attendance * show.ticketPrice
  const merchandiseRevenue = Math.floor(attendance * (0.15 + overallPop / 1000) * rand(5, 12))
  const venue = VENUES_COST.get(show.venueId) ?? 5000
  const production = Math.floor(gate * 0.08 + rand(500, 2000))
  const medical = injuries.length * rand(500, 2500)
  const matCost = simulatedCard.some(m => m.matchType === 'hardcore') ? rand(800, 2500) : 0
  const securityCost = staff.find(s => s.role === 'security')?.weeklyWage ?? 0
  const wagesTonight = roster.filter(w => simulatedCard.some(m => m.participants.includes(w.id))).reduce((s, w) => s + w.weeklyWage * 0.25, 0)
  const unknownCosts = rand(0, 1500)
  const income = gate + merchandiseRevenue + (company.hasTVDeal ? company.tvDealRevenue : 0)
  const expenses = venue + production + medical + matCost + securityCost + wagesTonight + unknownCosts
  const net = income - expenses

  // Dark event check (difficulty-gated)
  const darkEventRoll = Math.random()
  const darkEventThreshold = difficulty === 'easy' ? 0.02 : difficulty === 'normal' ? 0.06 : difficulty === 'hard' ? 0.10 : 0.15
  if (darkEventRoll < darkEventThreshold) {
    const eventTypes: DarkEvent['type'][] = ['bar_assault', 'fan_assault', 'stalker', 'drug_death', 'steroid_scandal']
    const type = eventTypes[rand(0, eventTypes.length - 1)]
    const victim = updatedRoster[rand(0, updatedRoster.length - 1)]
    const descriptions: Record<DarkEvent['type'], string> = {
      drug_death: `${victim.name} has been found unresponsive. Paramedics were called. Substance abuse suspected.`,
      bar_assault: `${victim.name} was involved in an altercation at a local bar. The incident is all over social media.`,
      fan_assault: `A fan attempted to attack ${victim.name} after the show. Security was slow to respond.`,
      stalker: `${victim.name} reported a stalker has been following them to events. Security briefed.`,
      steroid_scandal: `Reports surfacing that ${victim.name} may have tested positive. No statement from the company yet.`,
      head_trauma: `${victim.name} is dealing with post-concussion symptoms. Doctors advise time off.`,
      contract_dispute: `${victim.name} is unhappy with contract terms and has stopped returning calls.`,
      walkout: `${victim.name} walked out of the building tonight. Unknown reason.`,
      media_story: `A media outlet is running an unflattering story about your company's treatment of talent.`
    }
    darkEvents.push({
      id: uuid(), week: 0, type, wrestlerId: victim.id, wrestlerName: victim.name,
      description: descriptions[type] ?? 'An incident occurred.',
      moneyImpact: -rand(5000, 25000), moraleImpact: -rand(5, 20),
      moralityImpact: -rand(5, 15), popularityImpact: -rand(5, 15),
      resolved: false
    })
  }

  const result: ShowResult = {
    attendance,
    gateRevenue: gate,
    merchandiseRevenue,
    costs: expenses,
    unknownCosts,
    overallPop,
    securityIncidents,
    injuries,
    fanSentiment: overallPop >= 75 ? 'red_hot' : overallPop >= 60 ? 'hot' : overallPop >= 45 ? 'warm' : overallPop >= 30 ? 'neutral' : overallPop >= 15 ? 'cold' : 'hostile',
    notes: incidents
  }

  return {
    show: { ...show, card: simulatedCard, attendance, result },
    updatedRoster,
    finance: {
      income, expenses, net,
      breakdown: {
        gate, merch: merchandiseRevenue, tv: company.hasTVDeal ? company.tvDealRevenue : 0, sponsorship: 0,
        wages: wagesTonight, venue, production, security: securityCost,
        medical, legal: 0, other: unknownCosts + matCost
      }
    },
    darkEvents
  }
}

// Temporary map for venue costs (populated from store)
const VENUES_COST = new Map<string, number>()

import { VENUES } from '../data/venues'
VENUES.forEach(v => VENUES_COST.set(v.id, v.weeklyRate))

type FinanceBreakdown = {
  gate: number; merch: number; tv: number; sponsorship: number
  wages: number; venue: number; production: number; security: number
  medical: number; legal: number; other: number
}
