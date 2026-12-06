// The illustrative money example shared by the homepage and /beta/, so both
// pages always show the same figures. Amounts are examples, not anyone's data.

export const formatRwf = (amount: number) => `RWF ${amount.toLocaleString('en-US')}`

/** One example month. The balances add up to the recorded total below. */
export const balances = [
  { id: 'bank', label: 'Bank account', amount: 250_000 },
  { id: 'momo', label: 'MoMo wallet', amount: 85_000 },
  { id: 'cash', label: 'Cash', amount: 15_000 },
]

/** What's already promised this month. Commitments add up to the ledger's. */
export const commitments = [
  { id: 'rent', label: 'Rent · due on the 28th', amount: 100_000 },
  { id: 'loan', label: 'Loan installment', amount: 40_000 },
  { id: 'power', label: 'Electricity', amount: 10_000 },
]

/**
 * To spend, as tunga works it out (lib/insights/to_spend.dart in the app):
 * recorded balances less money reserved for goals, planned payments still to
 * pay (overdue and due before the month ends), what essential budgets still
 * set aside beyond those payments, and the safety cushion. Expected income
 * that hasn't arrived is never added. The parts follow the app's order.
 */
export const ledger = {
  recorded: 350_000,
  parts: [
    { id: 'savings', label: 'Reserved savings', detail: 'Money set aside for school fees', amount: 75_000 },
    { id: 'commitments', label: 'Upcoming commitments', detail: 'Rent, a loan installment, electricity', amount: 150_000 },
    { id: 'essentials', label: 'Remaining essential budgets', detail: 'Groceries until the month ends', amount: 25_000 },
    { id: 'cushion', label: 'Safety cushion', detail: 'A buffer you choose', amount: 15_000 },
  ],
}

export const available = ledger.recorded - ledger.parts.reduce((sum, part) => sum + part.amount, 0)

/** What the estimate is, and isn't. Shown wherever the example appears. */
export const toSpendNotes = [
  'It’s an estimate, worked out from what you’ve recorded in tunga.',
  'Income you’re expecting isn’t counted until it arrives.',
  'Money reserved for goals, planned payments, what essential budgets still need and your safety cushion are set aside first, as in the app.',
  'It helps you decide. It isn’t a promise that spending that amount is risk-free.',
]

/** Progress shown beside the Goals and Loans screens; figures match those screenshots. */
export const progressExamples = [
  { id: 'goal', label: 'Emergency fund', percent: 60, meta: 'RWF 900,000 of RWF 1,500,000 saved' },
  { id: 'loan', label: 'Car loan', percent: 50, meta: 'RWF 1,800,000 left to repay' },
]

/** Transactions arriving from different places into one timeline; from the Activity screenshot. */
export const recordedExamples = [
  { id: 'salary', source: 'Bank alert', label: 'Salary received', amount: '+RWF 850,000' },
  { id: 'groceries', source: 'MoMo text', label: 'Groceries · Kigali Fresh Market', amount: '−RWF 12,500' },
  { id: 'moto', source: 'Recorded by you', label: 'Moto ride', amount: '−RWF 2,000' },
]
