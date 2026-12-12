// Copy for /beta/. Product claims follow the homepage, docs/BRAND-POSITIONING.md
// and the app privacy policy. Example figures come from ../money.ts, shared
// with the homepage, so the two pages can't disagree.
import { screens, type ScreenId } from '../content'

export { available, balances, commitments, formatRwf, ledger, toSpendNotes } from '../money'

/** Alt text for each screenshot, shared with the homepage gallery. */
export const shots = Object.fromEntries(screens.map(screen => [screen.id, screen.alt])) as Record<ScreenId, string>

export type ShotId = ScreenId

export const privacyPoints = [
  'Your financial records are encrypted and stored on your phone.',
  'You don’t need a tunga account to use the app.',
  'There’s no advertising or analytics tracking in the app.',
  'Automatic recording reads only the supported payment senders you allow, and you can turn it off at any time.',
  'You can also record transactions yourself.',
  'tunga never asks for your online banking password.',
]

export const expectations = [
  ['Android, in Rwanda', 'The beta is for Android phones, and tunga is built around money in Rwanda.'],
  ['Free, through Google Play', 'Register, join the beta testers, then accept the testing invitation on Google Play and install tunga. No waiting list.'],
  ['A product in progress', 'tunga is still evolving, so features may change during the beta.'],
  ['A voice in what’s next', 'Tell us what works, what doesn’t and what you’d like tunga to do.'],
]

export const faqs: [string, string][] = [
  ['What is tunga?', 'tunga is a privacy-first personal finance app for Android, made in Rwanda. It brings your MoMo, bank and cash activity into one place, helps you plan bills, budgets, savings goals and loans, estimates what you can spend, and can start supported MTN MoMo payments. It isn’t a bank or a wallet, and doesn’t hold your money.'],
  ['Who can join the beta?', 'Anyone with an Android phone and a Google account can join, in the three steps on this page, with no waiting list. tunga is built around money in Rwanda: Rwandan francs, MTN MoMo and supported Bank of Kigali alerts.'],
  ['Why do I need a Google account?', 'The beta runs through Google Play. You register with your Google account’s email, join the beta testers and accept the testing invitation with that account, then install tunga from Google Play. Use the account your Play Store uses in every step.'],
  ['Is tunga available on iPhone?', 'Not at the moment. tunga is built for Android.'],
  ['How soon can I start?', 'Straight away. Register, join the beta testers, then accept the testing invitation on Google Play and install tunga. If Google Play says tunga isn’t available, wait a few minutes for Google to recognise that you’ve joined, then try again.'],
  ['I’m already a tester. How do I update?', 'Open tunga on Google Play and choose Update, or let the Play Store update it automatically.'],
  ['Does tunga require access to my SMS?', 'No. You can record transactions yourself. Automatic recording needs permission to read payment SMS or notifications from the supported senders you choose, and you can turn it off in Android settings.'],
  ['Does tunga connect directly to my bank account?', 'No. tunga records activity from supported bank alerts and from transactions you enter. It never asks for your online banking password.'],
  ['Is my financial information stored online?', 'No. Your financial records are encrypted and kept on your phone, and there’s no tunga account or server holding them. The app uses the internet for a few things, such as exchange rates and app updates, without sending your financial data.'],
  ['How can I provide feedback?', 'Write to info@corecrest.tech, or send private feedback from tunga’s page on Google Play.'],
]
