import { Wrestler, StaffMember, Company, MerchandiseItem } from '../types'

export interface WeeklyFinance {
  income: number
  expenses: number
  net: number
  breakdown: {
    gate: number; merch: number; tv: number; sponsorship: number
    wages: number; venue: number; production: number; security: number
    medical: number; legal: number; other: number
  }
}

export function calculateWeeklyFinance(
  roster: Wrestler[],
  staff: StaffMember[],
  company: Company,
  merchandise: MerchandiseItem[]
): WeeklyFinance {
  // Expenses
  const wrestlerWages = roster
    .filter(w => w.contractStatus === 'your_roster' || w.contractStatus === 'injured_out')
    .reduce((s, w) => s + w.weeklyWage, 0)

  const staffWages = staff.reduce((s, st) => s + st.weeklyWage, 0)
  const totalWages = wrestlerWages + staffWages

  // Small weekly overhead: ring maintenance, cleaning, admin
  const overhead = 500 + roster.length * 50 + staff.length * 30

  // Medical (ongoing)
  const injuredCount = roster.filter(w => w.contractStatus === 'injured_out').length
  const medicalCost = injuredCount * 1200

  // Income
  const tvIncome = company.hasTVDeal ? company.tvDealRevenue : 0

  // Online merch (passive weekly)
  const onlineMerch = merchandise.reduce((s, m) => {
    const baseSales = m.weeklySales * m.price
    const fanbaseMultiplier = 0.5 + company.fanbase / 200
    return s + Math.floor(baseSales * fanbaseMultiplier)
  }, 0)

  const income = tvIncome + onlineMerch
  const expenses = totalWages + overhead + medicalCost
  const net = income - expenses

  return {
    income,
    expenses,
    net,
    breakdown: {
      gate: 0, merch: onlineMerch, tv: tvIncome, sponsorship: 0,
      wages: totalWages, venue: 0, production: 0, security: 0,
      medical: medicalCost, legal: 0, other: overhead
    }
  }
}

export function formatMoney(amount: number): string {
  const abs = Math.abs(amount)
  const sign = amount < 0 ? '-' : ''
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`
  return `${sign}$${abs.toFixed(0)}`
}

export function getFinancialHealth(money: number, weeklyBurn: number): 'critical' | 'danger' | 'caution' | 'ok' | 'great' {
  if (weeklyBurn >= 0) return 'great'
  const weeksLeft = money / Math.abs(weeklyBurn)
  if (weeksLeft < 2) return 'critical'
  if (weeksLeft < 4) return 'danger'
  if (weeksLeft < 8) return 'caution'
  if (weeksLeft < 20) return 'ok'
  return 'great'
}
