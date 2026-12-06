// Homepage copy. Screens are real app captures with sample data (screenshots/,
// made into WebP by `npm run assets`); /beta/ uses the same alt text.

export const screens = [
  { id: 'home', name: 'Home', caption: 'See your net worth and every account at a glance.', alt: 'tunga Home showing a net worth of RWF 1,530,500, quick actions to send, scan a QR code, pay, buy airtime or record, and the MoMo account balance.' },
  { id: 'to-spend', name: 'To spend', caption: 'See what’s safe to spend, and how it adds up.', alt: 'tunga Insights To spend tab showing RWF 182,000 safe to spend until 30 November, worked out from recorded balances less goals, overdue and planned payments and essential budgets.' },
  { id: 'insights', name: 'Insights', caption: 'See money in, money out and what’s still due this month.', alt: 'tunga Insights showing RWF 850,000 in and RWF 676,500 out for November, with three planned payments still due.' },
  { id: 'budgets', name: 'Budgets', caption: 'Set monthly limits and see what’s left in each.', alt: 'tunga Budgets showing RWF 127,500 spent of RWF 225,000 budgeted, with essential and discretionary budgets and what’s left in each.' },
  { id: 'planned-payments', name: 'Planned payments', caption: 'Keep track of what’s due and what’s been paid.', alt: 'tunga Planned payments showing RWF 115,000 due in November, one overdue payment, and internet and school fees due on 30 November.' },
  { id: 'goals', name: 'Goals', caption: 'See how far each savings goal has come.', alt: 'tunga Goals showing RWF 1,460,000 reserved across an emergency fund, a new laptop and school fees for January.' },
  { id: 'loans', name: 'Loans', caption: 'Track installments and what’s left to repay.', alt: 'tunga Loans showing RWF 1,800,000 left to repay on a car loan that is 50% repaid, with the next payment due on 17 December.' },
  { id: 'accounts', name: 'Accounts', caption: 'See your money across wallets, banks, cards and cash.', alt: 'tunga Accounts showing MoMo, cash, a current account and savings, with RWF 3,330,500 across them.' },
  { id: 'activity', name: 'Activity', caption: 'See everything you’ve recorded in one timeline.', alt: 'tunga Activity showing a November calendar, what was spent and received this month, and recent transactions.' },
  { id: 'pay', name: 'Pay', caption: 'Send money or pay a merchant with MTN MoMo.', alt: 'tunga Pay sending RWF 15,000 from MoMo to a saved recipient.' },
  { id: 'beneficiaries', name: 'Beneficiaries', caption: 'Save the people you pay often.', alt: 'tunga Beneficiaries showing five saved MTN MoMo recipients.' },
  { id: 'transaction', name: 'Transaction details', caption: 'See the details behind a recorded payment.', alt: 'tunga payment details for a RWF 12,500 grocery payment from MoMo at Kigali Fresh Market.' },
  { id: 'planned-month', name: 'Monthly plan', caption: 'See due dates on a calendar.', alt: 'tunga Planned payments in month view, showing November due dates on a calendar.' },
] as const

export type Screen = typeof screens[number]
export type ScreenId = Screen['id']

export const screenById = (id: ScreenId) => screens.find(screen => screen.id === id)!

export const privacyPoints = [
  'Your financial records are stored on your phone, not on a tunga server.',
  'The records on your phone are encrypted.',
  'There’s no tunga account to create, and no advertising or analytics tracking.',
  'Automatic recording needs your permission, and reads only the supported payment senders you choose.',
  'tunga never asks for your online banking password.',
  'Lock tunga with your fingerprint, and make backups encrypted with your own password.',
]

export const questions = [
  ['What is tunga?', 'tunga is a personal finance app for Android, made in Rwanda. It brings your mobile money, bank and cash activity together, helps you plan bills, budgets, savings goals and loans, estimates what you can spend, and can start supported MTN MoMo payments.'],
  ['Is tunga a bank or a mobile money wallet?', 'No. tunga doesn’t hold your money or process payments. When you pay from tunga, you approve the payment with MTN MoMo, and its confirmation lets tunga record it.'],
  ['Do I need to give tunga access to my texts?', 'No. You can record transactions yourself. Automatic recording needs permission to read payment SMS or notifications from the supported senders you choose.'],
  ['Does tunga connect to my bank account?', 'tunga records activity from supported bank alerts and from transactions you enter. It doesn’t ask for your online banking password.'],
  ['What does To spend mean?', 'It estimates what’s left this month from your recorded balances, after setting aside money reserved for goals, planned payments, what essential budgets still need and your safety cushion. Income that hasn’t arrived isn’t counted, and the figure is a guide, not a guarantee.'],
  ['Can I move my records to another phone?', 'Create an encrypted backup and restore it from tunga on the other Android phone. You’ll need the backup password.'],
  ['Where can I use tunga?', 'tunga is built for Rwanda: Rwandan francs, MTN MoMo and supported Bank of Kigali alerts. It’s in beta on Android, and isn’t available on iPhone.'],
] as const
