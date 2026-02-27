import { StorylineTemplate } from '../types'
import { v4 as uuid } from 'uuid'

export const STORYLINE_TEMPLATES: StorylineTemplate[] = [
  {
    id: uuid(), title: 'The Betrayal', description: '{A} and {B} are tag partners — until {A} costs {B} the match and turns heel.',
    length: 'medium', weeksTotal: 8, keywords: ['betrayal', 'tag team', 'heel turn', 'friendship'],
    participantCount: 2, isTagTeam: false, bestFor: ['heel', 'face'],
    heatGain: 30, popularityGain: 20, moralityImpact: -5,
    steps: ['Partners celebrate', 'Tension builds over a missed tag', '{A} costs {B} the title shot', 'Heated promo exchange', 'Street fight announced', 'Blow-off match']
  },
  {
    id: uuid(), title: 'The Underdog Rise', description: '{A} is overlooked and disrespected. Through grit, they earn a title shot.',
    length: 'long', weeksTotal: 16, keywords: ['underdog', 'redemption', 'title', 'face'],
    participantCount: 2, isTagTeam: false, bestFor: ['face'],
    heatGain: 25, popularityGain: 40, moralityImpact: 10,
    steps: ['Introduction — {A} loses a match', 'Disrespected by {B} in a promo', '{A} wins a series of lower-card matches', 'GM denies title shot', 'Fan petition storyline', '{A} earns #1 contender spot', 'Title match — blow-off']
  },
  {
    id: uuid(), title: 'Champion\'s Nightmare', description: '{A} is champion. {B} claims {A} only won due to cheating and demands a rematch.',
    length: 'short', weeksTotal: 5, keywords: ['championship', 'rematch', 'controversy', 'heel'],
    participantCount: 2, isTagTeam: false, bestFor: ['heel', 'face'],
    heatGain: 20, popularityGain: 15, moralityImpact: 0,
    steps: ['Controversial title win', '{B} protests publicly', 'Brawl interrupts next show', 'No DQ rematch announced', 'Blow-off match']
  },
  {
    id: uuid(), title: 'The Faction War', description: '{A}\'s faction and {B}\'s faction are at war. Fines, run-ins, full-scale war.',
    length: 'long', weeksTotal: 20, keywords: ['faction', 'war', 'run-in', 'numbers game'],
    participantCount: 6, isTagTeam: false, bestFor: ['heel', 'face'],
    heatGain: 40, popularityGain: 35, moralityImpact: -10,
    steps: ['Factions introduced', 'First skirmish — backstage brawl', 'Promos escalate', 'Faction member goes rogue', '5v5 match teased', 'Members start getting injured', 'Full faction battle card']
  },
  {
    id: uuid(), title: 'The Legend Returns', description: 'A fan-favorite legend returns to the company for "one last run."',
    length: 'medium', weeksTotal: 10, keywords: ['legend', 'return', 'nostalgia', 'retirement'],
    participantCount: 2, isTagTeam: false, bestFor: ['face'],
    heatGain: 15, popularityGain: 50, moralityImpact: 5,
    steps: ['Mystery promo airs', 'Vignettes build hype', 'Legend debuts and shocks the crowd', 'Young heel attacks the legend', 'Back-and-forth promos', 'Big match announced', 'Match + farewell or continuation decision']
  },
  {
    id: uuid(), title: 'The Stolen Crown', description: '{B} steals {A}\'s title belt, sparking a feud over respect and possession.',
    length: 'short', weeksTotal: 6, keywords: ['theft', 'belt', 'disrespect', 'championship'],
    participantCount: 2, isTagTeam: false, bestFor: ['heel'],
    heatGain: 25, popularityGain: 20, moralityImpact: -5,
    steps: ['{B} snatches belt after match', '{A} demands it back on mic', '{B} appears with the belt in non-sanctioned appearance', 'Both GMs get involved', 'Match announced', 'Title returned to winner']
  },
  {
    id: uuid(), title: 'Love and Betrayal', description: '{A} and {B} are an on-screen couple until jealousy tears them apart.',
    length: 'medium', weeksTotal: 12, keywords: ['romance', 'jealousy', 'betrayal', 'drama'],
    participantCount: 2, isTagTeam: false, bestFor: ['face', 'heel'],
    heatGain: 18, popularityGain: 25, moralityImpact: -5,
    steps: ['Public relationship', 'Jealousy promo', 'Argument backstage (caught on camera)', '{B} turns on {A} mid-match', 'Feud escalates', 'Mixed tag stipulation', 'Blow-off match']
  },
  {
    id: uuid(), title: 'Open Challenge', description: '{A} opens with an open challenge week after week, building a dominant streak.',
    length: 'medium', weeksTotal: 8, keywords: ['open challenge', 'dominant', 'streak', 'face', 'heel'],
    participantCount: 1, isTagTeam: false, bestFor: ['face', 'heel'],
    heatGain: 20, popularityGain: 30, moralityImpact: 0,
    steps: ['Week 1: First open challenge win', 'Week 3: Bigger name answers', 'Week 5: Someone attacks {A} after the match', 'Week 7: The instigator revealed', 'Week 8: Main event match']
  },
  {
    id: uuid(), title: 'Social Media War', description: '{A} and {B} start a feud entirely on social media before it spills into the ring.',
    length: 'short', weeksTotal: 4, keywords: ['social media', 'online', 'kayfabe break', 'modern'],
    participantCount: 2, isTagTeam: false, bestFor: ['heel', 'tweener'],
    heatGain: 22, popularityGain: 28, moralityImpact: -8,
    steps: ['{A} posts a controversial tweet about {B}', '{B} claps back', 'News media picks it up', 'GM books them in a match', 'Match — both come in hot']
  },
  {
    id: uuid(), title: 'The Mentor and the Student', description: '{A} trained {B}. Now {B} thinks they\'ve surpassed their mentor.',
    length: 'long', weeksTotal: 14, keywords: ['mentor', 'student', 'respect', 'heel turn'],
    participantCount: 2, isTagTeam: false, bestFor: ['face', 'heel'],
    heatGain: 28, popularityGain: 35, moralityImpact: 5,
    steps: ['Backstage interview: "I owe everything to {A}"', 'Competition arises for same spot', '{B} beats {A} in a non-title match', '{A} refuses to accept', 'Heated promo: "You\'re nothing without me"', 'Street fight', 'Final match with stipulation']
  },
  {
    id: uuid(), title: 'Title Tournament', description: 'Vacant title. Tournament determines the new champion.',
    length: 'medium', weeksTotal: 6, keywords: ['tournament', 'vacant', 'championship', 'bracket'],
    participantCount: 8, isTagTeam: false, bestFor: ['face', 'heel'],
    heatGain: 15, popularityGain: 30, moralityImpact: 0,
    steps: ['Championship vacated (reason)', 'Eight-person tournament announced', 'Quarter-finals', 'Upsets and controversies', 'Semi-finals', 'Final match — new champion crowned']
  },
  {
    id: uuid(), title: 'The Hometown Hero', description: 'Book a show in {A}\'s hometown. {A} wins. Crowd goes nuclear.',
    length: 'short', weeksTotal: 3, keywords: ['hometown', 'face', 'pop', 'local'],
    participantCount: 2, isTagTeam: false, bestFor: ['face'],
    heatGain: 5, popularityGain: 45, moralityImpact: 8,
    steps: ['Announce show in {A}\'s hometown', 'Heel {B} insults the city', '{A} wins in an emotional match']
  },
  {
    id: uuid(), title: 'Drug Scandal', description: '{A}\'s substance problems become public. Will they get help or spiral?',
    length: 'long', weeksTotal: 12, keywords: ['drugs', 'dark', 'scandal', 'redemption'],
    participantCount: 1, isTagTeam: false, bestFor: ['face', 'heel'],
    heatGain: -10, popularityGain: -20, moralityImpact: -25,
    steps: ['Rumors on wrestling websites', 'Performance visibly declining', 'Promo goes off-script', 'Suspension announced', 'Rehab vignettes', 'Return — crowd reaction depends on choices made']
  },
  {
    id: uuid(), title: 'Colosseum Champion', description: 'Hold a 30-person Colosseum match to crown the #1 contender.',
    length: 'short', weeksTotal: 3, keywords: ['colosseum', 'rumble', 'contender', 'spectacle'],
    participantCount: 30, isTagTeam: false, bestFor: ['face', 'heel'],
    heatGain: 30, popularityGain: 40, moralityImpact: 0,
    steps: ['Match announced with entrant reveals each week', 'Colosseum match — massive crowd pop', 'Winner goes to main event']
  },
]
