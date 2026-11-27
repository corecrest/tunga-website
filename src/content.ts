export const screens = [
  { id: 'home', name: 'Home', caption: 'See your net worth and account balances at a glance.', alt: 'tunga Home showing net worth, quick actions, and an account balance.' },
  { id: 'activity', name: 'Activity', caption: 'See recorded transactions in one timeline.', alt: 'tunga Activity showing a list of transactions.' },
  { id: 'pay', name: 'Pay', caption: 'Choose what to do with MTN MoMo.', alt: 'tunga Pay showing payment actions and saved recipients.' },
  { id: 'planned-payments', name: 'Planned Payments', caption: 'Keep track of what’s due and what’s been paid.', alt: 'tunga Planned Payments showing upcoming items and their status.' },
  { id: 'insights', name: 'Insights', caption: 'See where your money went this month.', alt: 'tunga Insights showing a monthly financial overview.' },
  { id: 'accounts', name: 'Accounts', caption: 'See your money across wallets, banks, cards, and cash.', alt: 'tunga Accounts showing account names and balances.' },
  { id: 'transaction', name: 'Transaction detail', caption: 'See the details behind a recorded payment.', alt: 'tunga transaction detail showing the amount and transaction information.' },
  { id: 'planned-month', name: 'Monthly plan', caption: 'See due dates on a calendar.', alt: 'tunga monthly plan showing planned payments on a calendar.' },
  { id: 'loans', name: 'Loans', caption: 'Track installments and what’s left to repay.', alt: 'tunga Loans showing repayment progress and outstanding amounts.' },
  { id: 'beneficiaries', name: 'Beneficiaries', caption: 'Save the people you pay often.', alt: 'tunga Beneficiaries showing saved payment recipients.' },
]

export type Screen = typeof screens[number]

export const steps = [
  ['Add your accounts.', 'Keep MoMo, bank accounts, cards, cash, and savings in one place.'],
  ['Choose what tunga can read.', 'Allow payment texts or notifications from supported senders to record activity automatically. You can also enter transactions yourself.'],
  ['Plan what’s next.', 'See what bills and income are coming up, set budgets and goals, and check what you have left to spend this month.'],
]

export const features = [
  { title: 'Track MoMo and bank activity', text: 'Record payments from supported texts or notifications. See the transaction, fee, and reported balance together when the message includes them. Add cash and other activity by hand.', screen: screens[1] },
  { title: 'See the whole picture', text: 'See balances across your accounts, view your net worth, and hide amounts with one tap.', screen: screens[5] },
  { title: 'Pay with MTN MoMo', text: 'Send money, pay a merchant by code or QR, buy airtime, or pay a supported bill. Save beneficiaries for next time. You approve the payment through MTN MoMo, and its confirmation lets tunga record it.', screen: screens[2] },
  { title: 'Plan bills and income', text: 'Keep rent, school fees, subscriptions, and expected income on your calendar. Set on-device reminders for payments.', screen: screens[7] },
  { title: 'Understand your spending', text: 'See money in and out, fees, spending by category, and how this month compares with last month. Choose when your budgeting month starts.', screen: screens[4] },
]

export const moreFeatures = [
  ['Budget and see what’s left', 'Set monthly limits by category or category group. To spend estimates what’s left from recorded balances after reserved goal money, bills, essential budgets, and your safety cushion.'],
  ['Save toward goals and track debt', 'Track money set aside for savings goals, work toward paying off debt, and see installments and balances for money you owe or are owed.'],
  ['Keep a copy of your records', 'Create an encrypted backup protected by your password, or export your transaction history as a CSV.'],
]

export const questions = [
  ['Do I need to give tunga access to my texts?', 'No. You can record transactions yourself. Automatic recording needs permission to read payment SMS or notifications from the supported senders you choose.'],
  ['Does tunga connect to my bank account?', 'tunga records activity from supported bank alerts and from transactions you enter. It does not ask for your online banking password.'],
  ['Can I pay from tunga?', 'Yes. tunga can start supported MTN MoMo payments. You approve the payment through MoMo, and its confirmation lets tunga record the result.'],
  ['What does To spend mean?', 'It estimates what you have left this month based on recorded balances, after accounting for upcoming bills, reserved savings, essential budgets, and your safety cushion. It excludes income that hasn’t arrived yet.'],
  ['Can I move my records to another phone?', 'Create an encrypted backup and restore it from tunga on the other Android phone. You’ll need the backup password.'],
  ['Is tunga available on iPhone?', 'tunga is built for Android.'],
]
