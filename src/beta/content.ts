// Copy and example figures for /beta/. Product claims follow the homepage,
// docs/WEBSITE-BRIEF.md and the app privacy policy. Amounts are illustrative.

export const shots = {
  home: 'tunga Home showing a net worth of RWF 1,930,500, quick actions to send, scan a QR code, pay, buy airtime or record, and the MoMo account balance.',
  accounts: 'tunga Accounts showing MoMo, cash, a current account and savings, with RWF 5,680,500 across them.',
  activity: 'tunga Activity showing a month calendar and recorded transactions.',
  insights: 'tunga Insights showing money in and money out for the month.',
  pay: 'tunga Pay sending RWF 15,000 from MoMo to a saved recipient.',
  beneficiaries: 'tunga Beneficiaries showing five saved MTN MoMo recipients.',
  'planned-payments': 'tunga Planned payments showing RWF 115,000 due in November, with internet, school fees and gym payments coming up.',
  budgets: 'tunga Budgets showing essential and discretionary budgets with what’s left in each.',
  'to-spend': 'tunga To spend showing RWF 182,000 safe to spend and how it adds up from recorded balances, goals, planned payments and essential budgets.',
  goals: 'tunga Goals showing progress towards an emergency fund, a new laptop and school fees.',
  loans: 'tunga Loans showing a car loan 25% repaid, with the next payment due on 16 December.',
  transaction: 'tunga payment details for a RWF 12,500 grocery payment from MoMo.',
} as const

export type ShotId = keyof typeof shots

/** The story’s example month. The balances add up to the recorded total below. */
export const balances = [
  { id: 'bank', label: 'Bank account', amount: 250_000 },
  { id: 'momo', label: 'MoMo wallet', amount: 85_000 },
  { id: 'cash', label: 'Cash', amount: 15_000 },
]

/**
 * To spend, as tunga works it out: recorded balances less reserved goal
 * money, planned payments still to pay, what essential budgets still set
 * aside and the safety cushion. See lib/insights/to_spend.dart in the app.
 */
export const ledger = {
  recorded: 350_000,
  parts: [
    { id: 'commitments', label: 'Upcoming commitments', detail: 'Rent, loan installment, electricity', amount: 150_000 },
    { id: 'savings', label: 'Reserved savings', detail: 'Money set aside for a goal', amount: 75_000 },
    { id: 'essentials', label: 'Remaining essential budget', detail: 'Groceries until month end', amount: 25_000 },
    { id: 'cushion', label: 'Safety cushion', detail: 'A buffer you choose', amount: 15_000 },
  ],
}
export const available = ledger.recorded - ledger.parts.reduce((sum, part) => sum + part.amount, 0)

export const formatRwf = (amount: number) => `RWF ${amount.toLocaleString('en-US')}`

export const privacyPoints = [
  'Your financial records are encrypted and stored on your phone.',
  'You don’t need a tunga account to use the app.',
  'There’s no advertising or analytics tracking in the app.',
  'Automatic recording reads only the supported payment senders you allow, and you can turn it off at any time.',
  'You can also record transactions yourself.',
  'tunga never asks for your online banking password.',
]

export const expectations = [
  ['Early access', 'Get the Android app before it’s widely available, as places open up.'],
  ['A product in progress', 'tunga is still evolving, so features may change during the beta.'],
  ['A voice in what’s next', 'Tell us what works, what doesn’t and what you’d like tunga to do.'],
  ['A message from us', 'We’ll email your invitation or access instructions when they’re ready.'],
]

export const faqs: [string, string][] = [
  ['What is tunga?', 'tunga is an Android app for managing your money in Rwanda. It brings your MoMo, bank and cash activity into one place, helps you plan bills, budgets, savings goals and loans, and can start supported MTN MoMo payments.'],
  ['Who can join the beta?', 'Anyone with an Android phone can sign up. tunga is built around money in Rwanda: Rwandan francs, MTN MoMo and supported Bank of Kigali alerts. We’ll contact people about access as places become available.'],
  ['Is tunga available on iPhone?', 'Not at the moment. tunga is built for Android.'],
  ['When will I receive access?', 'We haven’t set a date. We’ll email you with an invitation or access instructions when we can give you access.'],
  ['Does tunga require access to my SMS?', 'No. You can record transactions yourself. Automatic recording needs permission to read payment SMS or notifications from the supported senders you choose, and you can turn it off in Android settings.'],
  ['Does tunga connect directly to my bank account?', 'No. tunga records activity from supported bank alerts and from transactions you enter. It never asks for your online banking password.'],
  ['Is my financial information stored online?', 'No. Your financial records are encrypted and kept on your phone, and there’s no tunga account or server holding them. The app uses the internet for a few things, such as exchange rates and app updates, without sending your financial data.'],
  ['How can I provide feedback?', 'We’ll explain how to send feedback when we invite you. Until then, you can write to info@corecrest.tech.'],
]
