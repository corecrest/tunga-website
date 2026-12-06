// tunga's four product pillars, in the order the story leads with them.
// The homepage lists them in full; /beta/ uses the same names and titles for
// its chapters. Every point is a capability of the current app.

export type PillarScreen = 'home' | 'accounts' | 'activity' | 'insights' | 'to-spend' | 'budgets' | 'planned-payments' | 'goals' | 'loans' | 'pay' | 'beneficiaries'

export const pillars = [
  {
    id: 'clarity',
    name: 'Clarity',
    title: 'Know where you stand.',
    message: 'See your whole financial picture, not just one account at a time.',
    points: [
      'Balances and net worth across MoMo, bank accounts, cards and cash',
      'Payments recorded from supported texts or notifications, with your permission',
      'One timeline of everything you’ve recorded, with the fee and balance when the message includes them',
      'Spending by category, money in and out, and how this month compares',
    ],
    screen: 'home' as PillarScreen,
  },
  {
    id: 'confidence',
    name: 'Confidence',
    title: 'Know what you can spend.',
    message: 'Make everyday spending decisions without losing sight of tomorrow’s commitments.',
    points: [
      'To spend: an estimate of what’s left once commitments are set aside',
      'Monthly budgets, marked essential or discretionary',
      'Rent, school fees, bills and subscriptions on a calendar, with reminders',
      'Expected income, such as a salary, kept in view until it arrives',
    ],
    screen: 'to-spend' as PillarScreen,
  },
  {
    id: 'progress',
    name: 'Progress',
    title: 'Build towards your goals.',
    message: 'Turn financial intentions into progress you can see.',
    points: [
      'Savings goals, with the money you’ve reserved for each',
      'Loans and their installments, with what’s left to repay',
      'Money you owe and money owed to you',
      'A suggested order for paying off debts, and what settled loans free up',
    ],
    screen: 'goals' as PillarScreen,
  },
  {
    id: 'convenience',
    name: 'Convenience',
    title: 'Make everyday payments easier.',
    message: 'Manage your money and make everyday payments from one familiar place.',
    points: [
      'Send money, pay a merchant by code or QR, buy airtime or pay a supported bill with MTN MoMo',
      'Saved beneficiaries, so a regular payment takes a few taps',
      'You approve each payment with MTN MoMo, and its confirmation lets tunga record it',
      'tunga doesn’t hold your money or process payments itself',
    ],
    screen: 'pay' as PillarScreen,
  },
]

export type Pillar = typeof pillars[number]
