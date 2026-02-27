import { Email } from '../types'
import { v4 as uuid } from 'uuid'

// Starter emails for week 1 (RPG mode — post-firing)
export const STARTER_EMAILS: Omit<Email, 'week'>[] = [
  {
    id: uuid(),
    from: 'legal@wwg-legal.com',
    subject: 'Settlement Payment — Wrongful Termination Ref #2024-FM-0091',
    body: `Dear former employee,\n\nPer the terms of your departure and in accordance with the labor arbitration clause in your employment agreement, WWG has remitted the following settlement:\n\n  Compensation: $250,000\n  Non-disparagement bonus: $50,000\n  Accrued vacation: $12,500\n  TOTAL: $312,500\n\nThis has been deposited to your account on file. You are reminded that the non-disparagement clause is in full effect.\n\nRegards,\nWWG Legal`,
    category: 'legal',
    isRead: false,
    isStarred: false,
    isUrgent: false
  },
  {
    id: uuid(),
    from: 'rodney@wrestlingnewsdaily.net',
    subject: 'Can I get a comment on last night?',
    body: `Hey,\n\nHeard you were the one in gorilla when everything went sideways last night. Any comment? Off the record is fine.\n\n- Rodney\nWrestling News Daily`,
    category: 'media',
    isRead: false,
    isStarred: false,
    isUrgent: false,
    choices: [
      { id: uuid(), label: 'No comment', consequence: 'Professional. Rodney publishes a thin piece.' },
      { id: uuid(), label: '"Ask the company that just fired me."', consequence: 'Gets quoted. Small controversy. Slight popularity boost.', popularityImpact: 5, moralityImpact: -3 },
      { id: uuid(), label: 'Full tell-all', consequence: 'Breaks the internet. WWG threatens to sue.', popularityImpact: 15, moralityImpact: -15, moneyImpact: -20000 },
    ]
  },
  {
    id: uuid(),
    from: 'no-reply@banklist.com',
    subject: 'Your account has been credited',
    body: `Your checking account ending in 4492 has been credited $312,500.00.\n\nBalance: $312,500.00\n\nSomething big is about to start.`,
    category: 'system',
    isRead: false,
    isStarred: false,
    isUrgent: false
  },
]

export function generateWeeklyEmails(week: number, companyName: string, rosterSize: number, money: number): Omit<Email, 'id' | 'week'>[] {
  const emails: Omit<Email, 'id' | 'week'>[] = []

  // Staff questions
  if (week > 1 && Math.random() < 0.7) {
    const staffQuestions = [
      { from: 'dave@yourstudio.fm', subject: 'Sound equipment rental — renew?', body: `Boss,\n\nOur audio rental is up for renewal. Costs $800/week. Do I lock it in?\n\n- Dave, Audio`, category: 'staff' as const, choices: [{ id: uuid(), label: 'Renew it', moneyImpact: -800 }, { id: uuid(), label: 'Find a cheaper option', consequence: 'Dave finds a $500 option but quality drops.' }] },
      { from: 'camera1@yourstudio.fm', subject: 'Camera 2 is making a weird noise', body: `Hey boss, camera 2 is making a grinding sound. Do I call the repair guy ($400) or just use camera 1 for now?\n\n- Marco`, category: 'staff' as const, choices: [{ id: uuid(), label: 'Fix it ($400)', moneyImpact: -400 }, { id: uuid(), label: 'Use one camera', consequence: 'Lower production value this week.' }] },
      { from: 'refs@yourstudio.fm', subject: 'Ref scheduling conflict', body: `Two of our refs double-booked themselves. We need a third or someone goes without tonight.\n\n- Jimmy (Head Ref)`, category: 'staff' as const, choices: [{ id: uuid(), label: 'Hire freelance ref ($300)', moneyImpact: -300 }, { id: uuid(), label: 'Run with two refs', consequence: 'One match may end controversially.' }] },
    ]
    const pick = staffQuestions[Math.floor(Math.random() * staffQuestions.length)]
    emails.push({ ...pick, isRead: false, isStarred: false, isUrgent: false })
  }

  // Wrestler requests
  if (rosterSize > 0 && Math.random() < 0.5) {
    const wrestlerMails = [
      { from: 'anonymous_wrestler@pm.me', subject: 'Pay dispute', body: `Boss,\n\nI know what my last place was paying me. This isn't it. We need to talk.\n\n- You know who`, category: 'wrestler' as const, isUrgent: true },
      { from: 'anonymous_wrestler@pm.me', subject: 'Can I do a promo next week?', body: `Hey, I've got an idea for a bit. Would love 3 minutes on the mic. Let me know.\n\n- ??`, category: 'wrestler' as const },
      { from: 'anonymous_wrestler@pm.me', subject: 'My knee is bothering me', body: `Not looking for time off necessarily, just giving you a heads up. The knee is sore from last week. Taping it up.\n\n- ??`, category: 'wrestler' as const, isUrgent: false },
    ]
    const pick = wrestlerMails[Math.floor(Math.random() * wrestlerMails.length)]
    emails.push({ ...pick, isRead: false, isStarred: false, isUrgent: pick.isUrgent ?? false })
  }

  // Media / news
  if (Math.random() < 0.4) {
    const mediaEmails = [
      { from: 'dirtsheet@scoopcentral.net', subject: `${companyName} gaining traction?`, body: `Hey boss, we're hearing buzz about ${companyName}. Any comment for our readers? We've got 200k subscribers.` },
      { from: 'sponsorops@drinkgorilla.com', subject: 'Sponsorship Inquiry — Gorilla Energy', body: `Hi,\n\nWe're interested in a 4-week sponsorship with an indie promotion. Is ${companyName} taking pitches?\n\nPotential value: $8,000/month.\n\n- Gorilla Energy Drinks` },
      { from: 'tvdev@regionalsports.tv', subject: 'Regional broadcast slot available', body: `We have a late Saturday slot (11pm–1am) opening up. Regional cable, 80k viewers. Interested in ${companyName} taking it?\n\nFlat fee: $2,000/episode. You keep merch and gate.` },
    ]
    const pick = mediaEmails[Math.floor(Math.random() * mediaEmails.length)]
    emails.push({ from: pick.from, subject: pick.subject, body: pick.body, category: 'media', isRead: false, isStarred: false, isUrgent: false })
  }

  // Finance if money is low
  if (money < 50000) {
    emails.push({
      from: 'accountant@yourstudio.fm',
      subject: 'Cash flow warning',
      body: `Boss,\n\nCash is getting thin. At current burn rate we have ${Math.round(money / (rosterSize * 2500 + 5000))} weeks before we're in the red. You may want to book a show or reduce payroll.\n\n- Accounting`,
      category: 'staff',
      isRead: false,
      isStarred: false,
      isUrgent: true
    })
  }

  return emails
}
