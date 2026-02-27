# Federation Wrestling Manager — Design Document

> **Status:** Pre-production design. No code exists yet.
> **Last Updated:** 2026-02-26

---

## Table of Contents

1. [Game Overview](#1-game-overview)
2. [Intro Sequence](#2-intro-sequence)
3. [Main Menu](#3-main-menu)
4. [Game Modes](#4-game-modes)
5. [RPG Mode — Opening Story](#5-rpg-mode--opening-story)
6. [Core Game Loop](#6-core-game-loop)
7. [UI / UX Philosophy](#7-ui--ux-philosophy)
8. [Company Setup](#8-company-setup)
9. [Roster & Wrestlers](#9-roster--wrestlers)
10. [Staff System](#10-staff-system)
11. [Finance System](#11-finance-system)
12. [Show Booking & Card Builder](#12-show-booking--card-builder)
13. [Match Types](#13-match-types)
14. [Championships & Belts](#14-championships--belts)
15. [Storylines & Feuds](#15-storylines--feuds)
16. [Promos & Media](#16-promos--media)
17. [Venue & Logistics](#17-venue--logistics)
18. [Fan & Crowd System](#18-fan--crowd-system)
19. [Social Media System](#19-social-media-system)
20. [Merchandise](#20-merchandise)
21. [Security](#21-security)
22. [Morality & Reputation System](#22-morality--reputation-system)
23. [Regional Fan Demographics](#23-regional-fan-demographics)
24. [Automation & Employee Management](#24-automation--employee-management)
25. [Communication Hub](#25-communication-hub)
26. [Post-Show Reports](#26-post-show-reports)
27. [Time & Pacing](#27-time--pacing)
28. [Difficulty Settings](#28-difficulty-settings)
29. [Sandbox Mode](#29-sandbox-mode)
30. [Special Unlock Modes](#30-special-unlock-modes)
31. [Settings](#31-settings)
32. [Multiplayer (Future)](#32-multiplayer-future)
33. [Technical Notes](#33-technical-notes)

---

## 1. Game Overview

**Federation Wrestling Manager** is a wrestling promotion management simulation. The player is NOT a wrestler — they are the person behind the curtain running a wrestling company. Every booking decision, hiring choice, budget call, storyline pitch, and moral dilemma is yours.

**Core fantasy:** Start fired and broke. Build a wrestling empire from nothing. Become the boss you hated — or become the boss you wished existed.

**Core tension:** Money vs. Morality vs. Popularity. These three forces are always in conflict. Chasing one costs you the others.

---

## 2. Intro Sequence

- Black screen
- "SNOWCORP GAMES" fades in, dissolves into white smoke
- Title card: **FEDERATION WRESTLING MANAGER**
- Music fades up, main menu appears

---

## 3. Main Menu

```
[ RESUME GAME ]        ← largest button, most prominent
[ NEW GAME ]
[ MULTIPLAYER ]        ← greyed out, "Coming Soon"
[ SETTINGS ]
```

- Resume loads last autosave or most recent save
- Multiplayer is visually present but locked (no tooltip needed, just greyed)
- Settings accessible before any game is started (volume, display, controls)

---

## 4. Game Modes

### 4.1 RPG Mode
Narrative-driven campaign. Starts with a scripted opening story (see §5). Quickly transitions into the full simulation once the company is created. The story sets context; the game is the RPG you build yourself.

### 4.2 Sandbox Mode
No story intro. Player configures starting conditions:
- Starting money (slider/manual entry)
- Number and strength of AI competitor promotions
- Market size
- Any other toggleable options
Full freedom from the start.

### 4.3 Difficulty (applies to both modes)

| Level | Experience |
|---|---|
| **Easy** | Fun playthrough, no failure states, challenges are light, all mechanics introduced, guardrails in place |
| **Normal** | Full mechanics, humorous tone, mistakes are survivable, soft nudges back on track, seeing success is possible and rewarding |
| **Hard** | No aids, full consequence, mechanics must be understood to succeed, remains fun if you're smart |
| **Super Series Mode** | Dark, gritty, rated-R content, hardcore elements, death is on the table. Not for everyone. Flagged with explicit content warning. |

### 4.4 Zombobwe Dirt Wrestling *(Unlockable)*
- Unlocked after completing the game on **any difficulty**
- Standalone short comedic experience
- Easy mode
- Reward for players who finished the main game

---

## 5. RPG Mode — Opening Story

### Scene 1: Gorilla (backstage at WWG's biggest PPV)

Player is a senior backstage agent/producer at **WWG (World Wrestling Giants)** — the biggest promotion on the planet. Tonight is the main event PPV retirement match:

- **Burt Hard** (champion, heel) vs. **Dhawn Masters** (face, leaving the company after contract disputes)
- The boss has ordered the finish: Burt wins, Dhawn taps out to the submission finisher, fans cry, Burt is over

**Player talks to Dhawn backstage.** Multiple choice options always present and always matter:

> *"Make sure after you do your signature move on him, line up dead center in the ring, wait for the submission finisher. We need you looking into the camera crying in pain when you tap. The fans love you — give them something to remember."*

**Dhawn's possible response lines (examples):**
- "I'd prefer not to tap. Maybe I pass out?"
- *(Player options:)*
  - "No — the boss needs you to tap."
  - "I think that could work."
  - "It would look a lot better if you tapped to put Burt over."
  - "Burt loves to cry. Let's not make this a big deal."

Someone calls Dhawn. He runs through the curtains. Pyro explodes. Player sits at their monitor.

---

### Scene 2: The Match Goes Wrong

Player is browsing unimportant emails — distracted. The boss starts yelling.

The teleprompter shows Dhawn's spot calls. Then:
- Dhawn doesn't sell the finisher
- He sets up in the wrong spot near the ropes
- When the submission is applied, he no-sells it
- He raises his middle finger to the camera
- He reverses, hits his signature **Bitter Bruised Broad Kick** — for real this time
- Burt Hard goes down hard. Gets pinned.
- **New champion crowned live on PPV**

Backstage erupts. Medics called. Burt Hard may never wrestle again. The crowd is going insane — they don't know Dhawn is leaving. Dhawn grabs the mic:

> *"Tomorrow night, I will be live on WWA: Wrestling with Attitude."*

He storms off. A brawl breaks out in gorilla. The boss takes a punch to the face.

---

### Scene 3: You're Fired

Boss stands up, bleeding:

> *"How did this happen? Where is—"*

**Player is asked for their name.**

> *"It doesn't matter what your trash name is. You're fired. Get out of my building."*

---

### Scene 4: New Beginning

Player receives a settlement email. Due to the circumstances of their termination, they've been awarded a **large sum of money** (framed as "small" in legalese).

> *"Maybe I can show him."*

Player names their company. The game begins.

---

## 6. Core Game Loop

The game is structured **week by week**, with a seasonal rhythm (quarters) building toward major events:

```
Weekly Loop:
  ├── Check emails (urgent + passive)
  ├── Manage staff tasks / delegate / micromanage
  ├── Review wrestler status (health, morale, contracts)
  ├── Book show (or pay the cost of not booking one)
  ├── Handle storylines, fueds, promos, media
  ├── Financial review (wages draining constantly)
  ├── Advance time → Show results
  └── Post-show report → repeat
```

**Quarterly rhythm:** Q1 → Q2 → Q3 → Q4, building to a major PPV event each cycle. Momentum builds or collapses based on accumulated decisions.

**Save / Pause:** Player can save and resume at any point. Game can be paused at any time. The timer gives urgency but never punishes pausing.

---

## 7. UI / UX Philosophy

### The Desk View
The player's perspective is a **desk backstage behind gorilla**. Three primary interface objects:

| Object | Function |
|---|---|
| **Small TV / Monitor** | Displays show results, wrestler images/cards, stats, selected options, news ticker |
| **Phone** | Text employees, check task status, adjust assignments, send private messages to wrestlers (e.g., "Win this match at all costs") |
| **Laptop** | Email inbox, website browser (news, rumors, social media, other promotions, contracts, injuries) |

### Design Principles
- Clean, readable, fast to navigate
- No animated fights or 3D — the depth is in the data and decisions
- Everything should feel like running an actual small business in a chaotic industry
- Micromanagement available everywhere, automation available for everything
- All information is accessible; not all information is alarmed — player must learn to read the room
- Controller support is mandatory

### Optional: Worker Ant View
*(Stretch goal / nice-to-have)* — A small viewport showing tiny workers setting up the ring, wandering backstage. Not interactive, but adds life. Player can "call" a worker to ask why they've been in the port-o-potty for two hours.

---

## 8. Company Setup

After naming the company, the player makes a series of foundational decisions:

### 8.1 The Ring
Three sizes available at different price points:
- Small ring (budget) — pros: affordable; cons: superstars perform worse
- Standard ring — balanced
- Large ring — premium; cons: green/amateur talent underperforms

**Sub-choices:**
- Rope or wire
- Cushion/mat quality (basic → premium)
- Quick-select "Standard Package" option (1/2/3) for players who don't want to nitpick

### 8.2 Staff (see §10 for full detail)

### 8.3 Roster (see §9 for full detail)

---

## 9. Roster & Wrestlers

### 9.1 Wrestler Cards (Baseball Card Style)
Every wrestler is displayed as a card with:
- Name, height, weight, billed city/region
- Age, contract value, contract end date
- Current health (injury tracker)
- Morale rating
- Win/loss record (tracked historically)
- Style tags (technical, high-flyer, powerhouse, brawler, etc.)
- Alignment: face / heel
- Signature item / gimmick weapon
- Star rating / crowd pop rating
- Social media following (affects marketing value)
- Special ability: Creative input (some wrestlers are good at this, some aren't)

### 9.2 Availability States
Wrestlers in the database show:
- Free agent
- Contracted elsewhere (shows promotion name + contract end date)
- Willing to break contract (toggle, with a price)
- Interested in your company (yes/no)
- Asking price

### 9.3 Hiring Process
- Minimum 2 wrestlers to start a show
- Locked talent: some won't speak to you until you acquire their manager
- Negotiate contract terms: pay, match limits, creative control clauses, promo restrictions, title opportunities
- Professional/established wrestlers won't do staff roles — this is a contract clause

### 9.4 Import Database
- Game supports importing wrestler databases (player-created or community rosters)
- Enables importing custom rosters modeled on WWE, AEW, NJPW, etc.
- Import format TBD (JSON or CSV most likely)

### 9.5 Wrestler Stats (Backend)
All stats feed into match outcome calculations:
- **Physicality** (strength, conditioning)
- **Ability** (ring skill, execution)
- **Stardom** (crowd draw, marketability)
- **Fitness** (health/injury)
- **Morale** (effort level in matches)
- **Psychology** (can they tell a story in the ring?)
- **Promo ability**
- **Creative input score**

> *If they don't get paid enough, maybe they don't work hard enough.*

---

## 10. Staff System

### 10.1 Required Roles
Every role can be:
- Filled by a hired staff member
- Filled by a wrestler (with trade-offs — risks if they're also wrestling)
- Left unfilled (causes degradation: penalties, accidents, mistakes)

**Roles list (not exhaustive):**
- Writers / creative team
- Announcers / commentary
- Referees
- Ring announcer / bell ringer
- Audio engineer
- Video editor
- Camera operators (multiple)
- Doctors / medical staff
- Interviewers
- Security (see §21)
- Finance/accounting staff
- Booking assistant
- Social media manager

### 10.2 Staff Quality
Not all staff are equally competent. Hiring cheap staff saves money but:
- Finance staff can make errors (money lost)
- Writers produce worse storylines
- Refs call matches poorly
- Doctors miss injuries

### 10.3 Automation & Delegation
Each role can be:
1. **Introduced** to the player via tutorial
2. **Delegated** to a staff hire (with filter/parameter settings)
3. **Micromanaged** by the player at any time

As the promotion grows, most things *can* be automated — but automation is never guaranteed to be perfect.

---

## 11. Finance System

### 11.1 Money Philosophy
> *Money always trickles out. When you make it, it's big.*

Constant outflows:
- Wrestler wages (weekly/monthly)
- Staff wages
- Venue costs
- Travel / logistics
- Mat cleaning (blood = new mats)
- Ring maintenance
- Catering
- Unknown/surprise costs

Major inflows:
- Ticket sales (gate)
- Merchandise (see §20)
- TV/streaming deals
- Sponsorships
- PPV buys
- Corporate partnerships (with moral trade-offs)

### 11.2 Corporate Kiss-Ass Events
Occasionally the player must court sponsors or corporate partners. These meetings and decisions have moral and reputational costs/rewards.

### 11.3 Financial Mistakes
- Finance employees can make errors
- Bad decisions cascade
- Running out of money doesn't auto-fail (in Easy/Normal) — but it creates cascading crises

---

## 12. Show Booking & Card Builder

### 12.1 The Whiteboard
A drag-and-drop card builder:
- **Slots** represent match positions on the card
- Drag **wrestler cards** into slots
- Drag **championship belts** onto matches to put titles on the line
- Assign match types (see §13)
- Set promo segments, video packages, entrances, commercial breaks

### 12.2 Match Outcome Decision
For each match the player books, they choose:
- **Random outcome** — sim engine decides based on stats
- **Choose a winner** — player picks, but wrestlers may or may not comply
- **Let the wrestlers decide** — some wrestlers have creative input; good ones make the match better, bad ones make it worse

### 12.3 Card Philosophy
- Strong opener, strong closer
- Mid-card dips in quality are okay
- Pre-shows and post-shows for lower-priority matches
- Don't let fans get restless — pacing matters
- Match length can be set with negotiations (writers, refs, wrestlers all factor in)
- Show too long → fans leave → fewer merch sales
- Show too short → fans feel cheated
- **Two-night events** are an option for big cards

### 12.4 Card Filler Options
To pad or improve cards without adding matches:
- Extended entrances (pyro, lights, music, fan interaction)
- Promo segments
- Pre-recorded video packages
- Commercial breaks (if on TV)
- Concert / celebrity appearances
- Behind-the-scenes segments

---

## 13. Match Types

*(All match types have mechanical factors affecting outcome probabilities, morale, and crowd pop)*

| Match Type | Notes |
|---|---|
| Singles | Standard 1v1 |
| Tag Team | Pair chemistry matters |
| Triple Threat | Three-way, no DQ for interference |
| Four-Way | Four wrestlers, chaos factor |
| Mixed Tag | Male + female per team |
| Must Submit | Submission only |
| Last Man Standing | Must stay down for 10 count |
| I Quit Match | Loser "quits" the promotion (can be used to release unhappy talent; risky with fans) |
| Retirement Match | Loser retires from your promotion |
| Hair vs. Hair | Young talent resists; legacy talent may accept; rarely makes anyone happy unless they win |
| Casket Match | Loser is "killed" — removed from all promotions. Supernatural/undead characters can return from this. |
| Ladder Match | Item above ring (often a title or contract) |
| Hardcore Match | Weapons legal, higher injury risk |
| Table Match | Go through a table to win |
| Cage Match | Must escape over the top (not the door, unless lock is broken — a known variable) |
| Colosseum Match (Royal Rumble-style) | 30 wrestlers, 1-minute intervals, must be thrown over the top rope (both feet on floor). Winner gets a title opportunity. |
| Faction Battle (5v5) | No rules, cage, eliminations by submission, losing faction must disband |
| Special Guest Referee | Guest ref can call it fair or crooked — their alignment and loyalty matter |
| Contract Match | Winner earns another wrestler's contract |
| Number One Contender (Single) | Winner gets next title shot |
| Number One Contender (Tag) | Same, for tag titles |
| Championship Match | Title on the line (can be added to any match type) |

### 13.1 Weapons
Available by match type or hardcore stipulation:
- Chairs, tables, thumbtacks, staplers, batons, ladders (regular / tall / very tall), Kendo sticks, 2x4, kitchen sink
- **Gimmick Weapons:** Every wrestler has a personal signature item — treated as a named prop unique to them

---

## 14. Championships & Belts

### 14.1 Default Championships
- World Heavyweight Championship
- Tag Team Championship
- Women's Championship

### 14.2 Custom Belts
- Players can create new championships beyond the defaults
- Belt attributes: name, visual design (if art allows), prestige level
- Belt prestige grows through: quality champions, memorable matches, strong storylines, age/legacy
- Crowd may or may not take to a new belt — this evolves over time
- **Belts cost money** to create and to maintain (physical prop, replica sales, etc.)

### 14.3 Belt Actions
- Put any championship on the line in any match
- **Steal a belt from another promotion** (political event, storyline, or real theft — consequences vary)
- **Retire a belt** (can increase or destroy its legacy value depending on circumstance)
- Belts have their own stat: **Legacy Score** (built by lineage of champions and quality of defenses)

### 14.4 Belt Display
Championship history is tracked and viewable. Every title reign is logged.

---

## 15. Storylines & Feuds

### 15.1 Storyline Database
A searchable library of storyline templates:
- Short-term (1–3 weeks), mid-term (1 quarter), long-term (full season arc)
- Keywords to browse (betrayal, faction conflict, title chase, redemption, etc.)
- Variables for wrestler names, promotions, dates, venues — filled in on selection
- Quality of outcome affected by: writer skill, wrestler promo ability, fan interest in wrestlers involved

### 15.2 Feuds
Feuds happen:
- In the ring
- On social media
- In real life (out-of-kayfabe incidents)
- Behind the scenes (leaked backstage drama)

Fueds build heat. Heat is good for heels, bad for faces (if uncontrolled). Managing heat levels is an ongoing task.

### 15.3 Factions
Factions are groups of wrestlers with:
- A shared name and identity
- Faction merchandise (extra revenue stream)
- Run-in capabilities (illegal interference)
- Ability to elevate rising stars by association
- Faction loyalty stats — members can defect
- Dissolution risk if faction loses too many matches or internal morale drops

---

## 16. Promos & Media

### 16.1 Promo Types
- In-ring promo (live mic)
- Entrance promo (plays before they walk out)
- Backstage interview
- Out-of-ring (bar, press event, street)
- Social media video
- Sit-down interview / behind the scenes

### 16.2 Promo Purposes
- Intro (new character/arrival)
- Outro (farewell)
- Comedy segment
- Call out opponent
- Challenge anyone (open challenge)
- Insult the hometown crowd (gains heel heat)
- GM / authority figure appearance (you, or a character you hire)
- Commentary sit-in
- Threat promo
- Title demand

### 16.3 Production Pipeline
Promos and video content require:
1. **Filming time** (schedule wrestlers + crew)
2. **Editing time** (editing staff quality matters)
3. **Release time** (TV slot, social post, arena screen)

Timing promo releases relative to shows and feuds affects impact.

---

## 17. Venue & Logistics

### 17.1 Venue Booking
- Browse available venues by: city, region, country, capacity, cost
- Book in advance — popular venues fill up
- Factor in logistics cost (distance from talent base, travel, setup)

### 17.2 Venue Options
- Small college gyms
- Mid-size arenas
- Major arenas
- Stadiums (for landmark events)
- Touring — booking a weekly arena show across the country
- International events (see §23 for regional fan differences)

### 17.3 Attendance vs. Capacity
- Empty seats kill atmosphere and look bad on camera
- Overselling a hot market means fans can't get tickets — also negative
- Historical attendance data helps project future bookings
- Pricing tickets too high → lower attendance → worse atmosphere

### 17.4 Two-Night Events
An option for major events when the card is too large for one night. Can improve pacing and increase revenue. Has higher logistics cost.

---

## 18. Fan & Crowd System

### 18.1 Pop Meter
Every match and show segment generates a **pop reading** (crowd reaction score). Displayed per match and as a show average.

### 18.2 Factors Affecting Pop
- Match quality (based on wrestler stats + match type)
- Storyline investment (built over time)
- Booking surprise factor (twists reward players who set them up)
- Alignment execution (faces getting cheered, heels getting booed — or deliberate inversions)
- Venue comfort (chair quality, temperature, concessions)
- Card length vs. fan endurance
- Local fan alignment (see §23)

### 18.3 Fan Feedback System
- Post-show: fans post online about the event
- Occasional single fan complaint = noise, not signal
- Recurring complaints across multiple reports = actionable warning
- Some fan feedback is pure comedic nonsense (by design)
- Fan sentiment feeds into ticket demand and merch sales

### 18.4 Ratings / Viewership
If the promotion has a TV deal, ratings are tracked per segment. Players learn which segments hold attention vs. lose the audience.

---

## 19. Social Media System

### 19.1 Promotion's Accounts
The company has its own social media presence. Player (or hired social media manager) posts:
- Hype content
- Match announcements
- Results (or teasers)
- Merchandise promotions

### 19.2 Wrestler Social Media
Wrestlers have their own accounts. Can be:
- **Restricted** (contract clause: approval required before posting)
- **Unrestricted** (wrestler posts freely — good and bad)

Consequences of unrestricted social media:
- Can start organic feuds (great marketing)
- Can insult the company (PR disaster)
- Can leak kayfabe / backstage drama
- Can go viral positively (spike in interest)
- Unhappy wrestlers will talk — silence costs money

### 19.3 Cross-Promotion Drama
Other promotions' wrestlers and executives may post about your company. Responding or ignoring both have consequences.

---

## 20. Merchandise

### 20.1 Merch Types
- T-shirts (per wrestler, per faction, company-wide)
- Replica championship belts (budget → premium quality)
- Foam fingers
- Signed photographs
- Meet & greet packages
- Collector's items / limited editions

### 20.2 Merch Mechanics
- Revenue tied to: wrestler popularity, event attendance, online store traffic
- Merch stands at venues need staffing
- Championship belt replicas increase in value as the title builds prestige
- Faction merch is additive to individual wrestler merch

---

## 21. Security System

> *You often don't know you need security until you don't have it — or until you do.*

Security events can happen at any time:
- Fan jumps the barricade
- Stalker threatens a wrestler
- Backstage intruder
- Post-show altercation
- Wrestler confronted in parking lot

Security quality affects:
- Response time
- Severity of incidents
- PR damage from handled vs. unhandled incidents

Security is an ongoing cost. Under-staffing is invisible until it isn't.

---

## 22. Morality & Reputation System

### 22.1 Three Competing Forces

```
         MONEY
           △
          / \
         /   \
MORALITY ─────── POPULARITY
```

Every major decision moves these three needles. The player cannot max all three simultaneously.

### 22.2 Dark Events (Always Possible)
These are not random gotcha moments — they're consequences of industry conditions and decisions:
- Wrestler death from drug use (prevalence tied to how hard you push, pain management culture)
- Wrestler assaults someone at a bar (morale + schedule + contract clause factors)
- Wrestler assaulted by a fan (security gaps)
- Stalker threat (security + social media exposure factors)
- Steroid use discovered (league/media pressure, health consequences)
- Head trauma complications (match style, frequency, safety culture)

### 22.3 Company Identity Choice
The player can become:
- **The Boss from the Opening** — successful, ruthless, unpopular with talent but profitable
- **The Beloved Promoter** — wrestlers love you, crowds love you, but money is harder and decisions are costlier
- Or anything between

### 22.4 Information Asymmetry (Design Principle)
Not every problem should alarm the player. Some warning signs are subtle. Players who are paying attention will catch things. Players who aren't will be surprised. This is intentional — it reflects real management.

---

## 23. Regional Fan Demographics

Fan preferences vary by region. Booking a show in a given region should account for these. Insulting the hometown is a heel-heat mechanic available in all regions.

| Region | Preferences |
|---|---|
| **EU (Europe broadly)** | Enthusiastic, loud, cheer big moments; love long, athletic, high-quality matches; loyal to local or beloved stars |
| **North America (Northern US)** | Like hardcore, physical wrestling; intensity is rewarded |
| **Canada** | Technical wrestling fans; Canadian wrestlers get extra pop; appreciate smart booking |
| **Mexico / Lucha regions** | Love high-flying, lightweight, fast-paced wrestling; luchadors are heroes |
| *(More to be researched and added)* | |

### 23.1 Hometown Insult Mechanic
Any heel can cut a promo insulting the host city. Generates heat immediately. Overused → diminishing returns. Can backfire on a face.

---

## 24. Automation & Employee Management

### 24.1 The Ladder of Control
For every operational area:

1. **Tutorial intro** — Player does it themselves with guidance
2. **Hire someone** — Delegate with configurable parameters
3. **Set and forget** — Employee handles it automatically
4. **Spot check** — Player can review, override, or fire at any time

### 24.2 Automation is Never Perfect
Automated staff:
- Make occasional mistakes
- Need salary increases or morale drops
- Can quit
- Can be poached by competitors

### 24.3 Endgame Feel
In late game, most systems are staffed and automated. Player focus shifts to:
- Picking matches and storylines
- Signing/releasing talent
- Managing contracts
- High-level financial decisions
- Responding to crises

---

## 25. Communication Hub

### 25.1 Email Inbox (Laptop)
- Constant stream of emails from staff, wrestlers, media, sponsors, legal
- Provides sense of urgency and ongoing world simulation
- Organized by category (Player can assign an assistant to manage inbox — at a cost)
- Historical emails are searchable / archivable
- Important emails flagged; spam/noise emails add color and flavor

### 25.2 Phone (Text Messages)
- Direct line to individual employees and wrestlers
- Quick status checks
- Private instructions ("Win this match tonight, no matter what")
- Sensitive communications (NDA negotiations, contract concerns, quiet firings)
- Wrestlers can text you back — complaints, requests, drama

### 25.3 Website / News Browser (Laptop)
- Wrestling news sites (in-game)
- Rumors about talent
- Other promotions' results and news
- Social media feeds (condensed)
- Contract end dates appearing in news
- Injury reports from other promotions (poaching opportunities)

---

## 26. Post-Show Reports

After every event, a report is generated:

- Attendance vs. capacity
- Gate revenue
- Merchandise revenue
- Unknown/surprise costs
- Security incidents
- Injuries sustained
- Match pop scores (per match)
- Overall show rating
- Fan sentiment summary (social media reaction)
- Wrestler morale changes
- Media coverage

**Drill down:** Every line item links to more detail. The report is your primary feedback mechanism.

> *A report you can always retrieve if you keep records organized will show results from every show — more information than you're going to want to look at.*

---

## 27. Time & Pacing

- Game runs on a **week-by-week timer** giving a sense of urgency
- Player can pause at any time
- Save at any time
- Quarter-based rhythm: Q1 → Q2 → Q3 → Q4 → Major PPV
- Not booking a show costs money (no gate, no merch, no buzz)
- Missing a PPV deadline is a significant setback, not instant death

---

## 28. Difficulty Settings

*(Detailed from §4.3)*

| | Easy | Normal | Hard | Super Series |
|---|---|---|---|---|
| Failure states | None | Survivable | Full | Full + death |
| Player aids | Many | Some | None | None |
| Tone | Light | Humorous | Serious | Dark/Gritty |
| Content | Family-friendly | Mature | Mature | Explicit |
| Recovery tools | Built in | Soft nudges | Raw consequences | No safety net |

---

## 29. Sandbox Mode

Full access to configuration at game start:
- Starting capital (any amount)
- Number of AI competitor promotions (0 to many)
- Starting roster size
- Starting staff
- Market size / TV deal status
- Championship configuration
- All unlockable content available from start (optional toggle)

No narrative intro. Player drops directly into company creation.

---

## 30. Special Unlock Modes

| Mode | Unlock Condition |
|---|---|
| **Super Series Mode** | Available from start (gated by content warning acceptance) |
| **Zombobwe Dirt Wrestling** | Complete campaign on any difficulty |

---

## 31. Settings

Accessible from main menu and in-game. Covers:
- **Audio:** Master volume, music, SFX, voice/commentary
- **Display:** Resolution, windowed/fullscreen, brightness, UI scale
- **Controls:** Rebind any key, controller mapping, deadzone adjustment, button prompts (KB or controller)
- **Accessibility:** Text size, color options (TBD)
- **Game Preferences:** Autosave frequency, timer speed, notification level

*No setting that affects gameplay balance is in this menu — those are difficulty settings chosen at game start.*

---

## 32. Multiplayer (Future)

Reserved for future development. Main menu button exists but is greyed out. Design TBD.

---

## 33. Technical Notes

*(Pre-production assumptions — subject to change)*

- **Platform target:** PC (Windows primary, Mac/Linux TBD)
- **Engine/Framework:** TBD — likely Electron + React (web-based UI, consistent with team skillset)
- **Persistent save system:** Multiple save slots, autosave on week advance
- **Database:** Wrestler and storyline data structured as importable JSON or similar
- **Controller support:** Required from day one, not bolted on later
- **No real-time animated combat** — all match simulation is numerical/text-based with visual results display
- **Art style:** Functional UI-first; wrestler "cards" are the primary visual asset
- **Scalability:** Core systems (finance, morale, pop) need to be tunable for playtesting without code changes (config files or in-game sandbox sliders)

---

*End of Design Document v0.1*
