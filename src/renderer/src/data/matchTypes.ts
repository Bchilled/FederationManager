import { MatchType } from '../types'

export interface MatchTypeInfo {
  type: MatchType
  name: string
  description: string
  minParticipants: number
  maxParticipants: number
  injuryRisk: number    // 0–1
  crowdPopBonus: number // 0–50
  moraleImpact: number  // can be negative
  allowsTitle: boolean
  allowsNOC: boolean
  specialRules: string[]
}

export const MATCH_TYPE_INFO: Record<MatchType, MatchTypeInfo> = {
  singles: { type: 'singles', name: 'Singles Match', description: 'Standard one-on-one match.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.05, crowdPopBonus: 0, moraleImpact: 0, allowsTitle: true, allowsNOC: true, specialRules: [] },
  tag_team: { type: 'tag_team', name: 'Tag Team Match', description: 'Two teams of two.', minParticipants: 4, maxParticipants: 4, injuryRisk: 0.06, crowdPopBonus: 5, moraleImpact: 0, allowsTitle: true, allowsNOC: true, specialRules: ['Tag rules apply'] },
  triple_threat: { type: 'triple_threat', name: 'Triple Threat', description: 'Three wrestlers, no DQ for interference.', minParticipants: 3, maxParticipants: 3, injuryRisk: 0.08, crowdPopBonus: 10, moraleImpact: -5, allowsTitle: true, allowsNOC: false, specialRules: ['No DQ for run-ins'] },
  four_way: { type: 'four_way', name: 'Fatal Four-Way', description: 'Four wrestlers, chaos factor high.', minParticipants: 4, maxParticipants: 4, injuryRisk: 0.10, crowdPopBonus: 12, moraleImpact: -5, allowsTitle: true, allowsNOC: false, specialRules: ['Elimination or first pin wins'] },
  mixed_tag: { type: 'mixed_tag', name: 'Mixed Tag', description: 'Male + female per team.', minParticipants: 4, maxParticipants: 4, injuryRisk: 0.06, crowdPopBonus: 8, moraleImpact: 0, allowsTitle: false, allowsNOC: true, specialRules: ['Male vs male, female vs female only'] },
  must_submit: { type: 'must_submit', name: 'Submission Only', description: 'Pin falls do not count.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.08, crowdPopBonus: 8, moraleImpact: -2, allowsTitle: true, allowsNOC: true, specialRules: ['Winner by submission only'] },
  last_man_standing: { type: 'last_man_standing', name: 'Last Man Standing', description: 'Must stay down for 10.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.15, crowdPopBonus: 18, moraleImpact: -8, allowsTitle: true, allowsNOC: false, specialRules: ['10-count, no pins or submissions'] },
  i_quit: { type: 'i_quit', name: 'I Quit Match', description: 'Loser literally quits the promotion.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.12, crowdPopBonus: 20, moraleImpact: -20, allowsTitle: false, allowsNOC: false, specialRules: ['Loser released', 'Fans may hate or love it'] },
  retirement: { type: 'retirement', name: 'Retirement Match', description: 'Loser retires from your promotion.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.08, crowdPopBonus: 25, moraleImpact: -10, allowsTitle: true, allowsNOC: false, specialRules: ['Loser must retire'] },
  hair_vs_hair: { type: 'hair_vs_hair', name: 'Hair vs. Hair', description: 'Loser gets their head shaved.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.06, crowdPopBonus: 15, moraleImpact: -15, allowsTitle: false, allowsNOC: false, specialRules: ['Young talent heavily penalized on loss', 'Old talent minor morale hit'] },
  casket: { type: 'casket', name: 'Casket Match', description: 'Loser is sealed in a casket — removed from all promotions. Supernatural types may return.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.10, crowdPopBonus: 20, moraleImpact: 0, allowsTitle: false, allowsNOC: false, specialRules: ['Loser removed from game', 'Supernatural gimmick = possible return'] },
  ladder: { type: 'ladder', name: 'Ladder Match', description: 'Retrieve the item hanging above the ring.', minParticipants: 2, maxParticipants: 6, injuryRisk: 0.20, crowdPopBonus: 25, moraleImpact: -5, allowsTitle: true, allowsNOC: false, specialRules: ['High injury risk', 'Ladders of varying heights available'] },
  hardcore: { type: 'hardcore', name: 'Hardcore Match', description: 'Anything goes. Weapons legal.', minParticipants: 2, maxParticipants: 4, injuryRisk: 0.18, crowdPopBonus: 15, moraleImpact: -5, allowsTitle: true, allowsNOC: false, specialRules: ['All weapons legal', 'Mats need replacing after (cost)'] },
  table: { type: 'table', name: 'Tables Match', description: 'Put your opponent through a table to win.', minParticipants: 2, maxParticipants: 4, injuryRisk: 0.12, crowdPopBonus: 18, moraleImpact: -3, allowsTitle: false, allowsNOC: false, specialRules: ['Must go through table', 'Tables cost money'] },
  cage: { type: 'cage', name: 'Steel Cage Match', description: 'Escape over the top to win. Lock can be broken for a different result.', minParticipants: 2, maxParticipants: 4, injuryRisk: 0.14, crowdPopBonus: 22, moraleImpact: -5, allowsTitle: true, allowsNOC: false, specialRules: ['Escape over top wins', 'Lock-breaking changes outcome condition'] },
  colosseum: { type: 'colosseum', name: 'Colosseum Match', description: '30 wrestlers, 1-minute intervals. Last one in wins a title shot.', minParticipants: 10, maxParticipants: 30, injuryRisk: 0.12, crowdPopBonus: 40, moraleImpact: 0, allowsTitle: false, allowsNOC: false, specialRules: ['Elimination over top rope', 'Both feet on floor = eliminated', 'Winner earns title opportunity'] },
  faction_battle: { type: 'faction_battle', name: 'Faction Battle (5v5)', description: 'Five vs five. Cage, no rules. Losing faction must disband.', minParticipants: 10, maxParticipants: 10, injuryRisk: 0.16, crowdPopBonus: 35, moraleImpact: -15, allowsTitle: false, allowsNOC: false, specialRules: ['Cage match', 'Elimination by submission', 'Losing faction disbands'] },
  special_guest_referee: { type: 'special_guest_referee', name: 'Special Guest Referee', description: 'Outside referee calls it fair — or crooked.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.05, crowdPopBonus: 12, moraleImpact: 0, allowsTitle: true, allowsNOC: true, specialRules: ['Guest ref alignment matters', 'Loyalty affects outcome'] },
  contract: { type: 'contract', name: 'Contract on a Pole / Stakes', description: 'Winner earns another wrestler\'s contract.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.07, crowdPopBonus: 10, moraleImpact: 0, allowsTitle: false, allowsNOC: false, specialRules: ['Winner takes the contract'] },
  number_one_contender: { type: 'number_one_contender', name: '#1 Contender (Singles)', description: 'Winner earns next singles title shot.', minParticipants: 2, maxParticipants: 4, injuryRisk: 0.06, crowdPopBonus: 10, moraleImpact: 0, allowsTitle: false, allowsNOC: true, specialRules: ['Winner = next challenger'] },
  number_one_contender_tag: { type: 'number_one_contender_tag', name: '#1 Contender (Tag)', description: 'Winner earns next tag title shot.', minParticipants: 4, maxParticipants: 8, injuryRisk: 0.07, crowdPopBonus: 10, moraleImpact: 0, allowsTitle: false, allowsNOC: true, specialRules: ['Winning team = next challengers'] },
  championship: { type: 'championship', name: 'Championship Match', description: 'Standard singles match with a title on the line.', minParticipants: 2, maxParticipants: 2, injuryRisk: 0.06, crowdPopBonus: 15, moraleImpact: 0, allowsTitle: true, allowsNOC: true, specialRules: [] },
}
