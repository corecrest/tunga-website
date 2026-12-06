# tunga marketing website brief

> **December 2026:** tunga was repositioned from a MoMo payment and money tracker to a privacy-first personal finance and financial wellness platform, starting with Rwanda. [BRAND-POSITIONING.md](BRAND-POSITIONING.md) is the source for positioning, pillars and messaging guardrails, and this brief has been updated to match. The page now runs: hero, problem, four pillars, To spend, gallery, privacy, FAQ, mission, closing.

Build a public, mobile-first landing page for tunga, a privacy-first personal finance app for Android, starting with Rwanda. The page should help someone understand what the app does, see the real interface, and find the confirmed way to get it. This brief pairs ready-to-use copy with the assets and implementation notes needed to build the page.

## Product in one paragraph

tunga brings your MoMo, bank, and cash activity into one view. With permission, it records transactions from supported payment texts or notifications, including fees and balances when the message provides them. You can also record transactions by hand, see where your money goes, plan bills and income, and track budgets, savings goals, and loans. tunga can start supported MTN MoMo payments from the app. Your financial records are encrypted on your phone.

**Who it’s for** — People in Rwanda who use MoMo and bank accounts, pay bills or merchants, and want to see their spending and upcoming commitments in one place.

## Page structure and copy

### 1. Header

Use the lowercase tunga wordmark. Link to **Features**, **Screens**, **Privacy**, and **FAQ**. Put the download action at the end of the header when a confirmed destination is available.

### 2. Hero

**Headline**  
Your money. Your life. Your control.

**Description**  
Bring your mobile money, bank accounts and cash together. Know what you can spend, stay ahead of your commitments and build towards your goals.

**Brand line**  
Built in Rwanda. Made for life.

**Trust statement**  
Private by design. Always in your control.

**Primary action**  
Join the beta while tunga is in beta; the confirmed download action once it's configured.

**Secondary action**  
Explore tunga

Show an interactive stack of Home, To spend, Insights, Planned payments and Pay beside the copy on desktop and below it on mobile.

### 3. The problem (replaces How it works)

**Headline**  
Your money is everywhere. Understanding it shouldn’t be complicated.

Show scattered balances and commitments (illustrative RWF figures from `src/money.ts`) gathering into one picture. Keep it short; the beta page tells the full story.

#### Former How it works copy

1. **Add your accounts.** Keep MoMo, bank accounts, cards, cash, and savings in one place.
2. **Choose what tunga can read.** Allow payment texts or notifications from supported senders to record activity automatically. You can also enter transactions yourself.
3. **Plan what’s next.** See bills and income coming up, set budgets and goals, and check what you have left to spend this month.

### 4. Four pillars (replaces Features)

Clarity, Confidence, Progress and Convenience, each with its message, points and a real screen: see [BRAND-POSITIONING.md](BRAND-POSITIONING.md). Follow with a flagship To spend section, "Your balance isn’t your budget.", using the shared illustrative ledger beside the real To spend screen, and saying that it's an estimate from recorded information that excludes expected income and isn't a guarantee.

#### Former feature copy, still accurate for individual capabilities

Lead with the first three features. Use the others to explain the app’s depth in a second row or in the screen gallery.

| Feature | Website copy | Suggested visual |
|---|---|---|
| Track MoMo and bank activity | Record payments from supported texts or notifications. See the transaction, fee, and reported balance together when the message includes them. Add cash and other activity by hand. | Activity, transaction detail |
| See the whole picture | See balances across your accounts, view your net worth, and hide amounts with one tap. | Home, Accounts |
| Pay with MTN MoMo | Send money, pay a merchant by code or QR, buy airtime, or pay a supported bill. Save beneficiaries for next time. MTN’s confirmation confirms the payment and lets tunga record it. | Pay, Beneficiaries |
| Plan bills and income | Keep rent, school fees, subscriptions, and expected income on your calendar. Set on-device reminders for payments. | Planned Payments, monthly plan |
| Budget and see what’s left | Set monthly limits by category or category group. **To spend** estimates what’s left from recorded balances after reserved goal money, bills, essential budgets, and your safety cushion. | Capture Budgets and To spend before featuring them visually |
| Understand your spending | See money in and out, fees, spending by category, and how this month compares with last month. Choose when your budgeting month starts. | Insights |
| Save toward goals and track debt | Track money set aside for savings goals, work toward paying off debt, and see installments and balances for money you owe or are owed. | Loans; capture Goals for a savings example |
| Keep a copy of your records | Create an encrypted backup protected by your password, or export your transaction history as a CSV. | Capture Backup or Data export if needed |

### 5. Screen gallery

**Headline**  
See tunga in action.

**Intro**  
From your balance today to the bills due next month, see how the pieces fit together.

Order the screens: Home, To spend, Insights, Budgets, Planned payments, Goals, Loans, Accounts, Activity, Pay, Beneficiaries, Transaction details, then Monthly plan. The live captions and alt text are in `src/content.ts`; the table below is the original set. Keep the screenshots legible at phone widths. Use the captions as visible labels and the alt text for the corresponding image.

| Screen | Caption | Alt text | File |
|---|---|---|---|
| Home | See your net worth and account balances at a glance. | tunga Home showing net worth, quick actions, and an account balance. | [home.png](../screenshots/home.png) |
| Activity | See recorded transactions in one timeline. | tunga Activity showing a list of transactions. | [activity.png](../screenshots/activity.png) |
| Pay | Choose what to do with MTN MoMo. | tunga Pay showing payment actions and saved recipients. | [pay.png](../screenshots/pay.png) |
| Planned Payments | Keep track of what’s due and what’s been paid. | tunga Planned Payments showing upcoming items and their status. | [planned-payments.png](../screenshots/planned-payments.png) |
| Insights | See where your money went this month. | tunga Insights showing a monthly financial overview. | [insights.png](../screenshots/insights.png) |
| Accounts | See your money across wallets, banks, cards, and cash. | tunga Accounts showing account names and balances. | [accounts.png](../screenshots/accounts.png) |
| Transaction detail | See the details behind a recorded payment. | tunga transaction detail showing the amount and transaction information. | [transaction.png](../screenshots/transaction.png) |
| Monthly plan | See due dates on a calendar. | tunga monthly plan showing planned payments on a calendar. | [planned-month.png](../screenshots/planned-month.png) |
| Loans | Track installments and what’s left to repay. | tunga Loans showing repayment progress and outstanding amounts. | [loans.png](../screenshots/loans.png) |
| Beneficiaries | Save the people you pay often. | tunga Beneficiaries showing saved payment recipients. | [beneficiaries.png](../screenshots/beneficiaries.png) |

The supplied screenshots are 1080 × 2160 PNGs with sample data. Label the gallery **Example screens**. For additional captures, use the same demo data and theme. Prioritize Budgets, To spend, and Goals.

### 6. Privacy

**Headline**  
Your money. Your data. Your control. (was: Your money records stay on your phone.)

**Copy**  
tunga encrypts your financial records on your device. There’s no tunga account, advertising, or analytics tracking. You choose which supported payment senders tunga reads, and you can turn access off in Android settings. Add a fingerprint lock or create an encrypted backup protected by your own password.

**Link**  
Read the privacy policy. The [public policy URL](https://tunga.corecrest.tech/privacy-policy) is the destination for the app and Google Play. Confirm the published copy and destination before launch. The policy should explain that exchange-rate and app-update checks may use the internet.

### 7. FAQ

**Do I need to give tunga access to my texts?**  
No. You can record transactions yourself. Automatic recording needs permission to read payment SMS or notifications from the supported senders you choose.

**Does tunga connect to my bank account?**  
tunga records activity from supported bank alerts and from transactions you enter. It does not ask for your online banking password.

**Can I pay from tunga?**  
Yes. tunga can start supported MTN MoMo payments. You approve the payment through MoMo, and its confirmation lets tunga record the result.

**What does To spend mean?**  
It estimates what you have left this month based on recorded balances, after accounting for upcoming bills, reserved savings, essential budgets, and your safety cushion. It excludes income that hasn’t arrived yet.

**Can I move my records to another phone?**  
Create an encrypted backup and restore it from tunga on the other Android phone. You’ll need the backup password.

**Is tunga available on iPhone?**  
tunga is built for Android.

### 8. Final call to action and footer

Before the closing, a short mission section: **Built in Rwanda. Designed for real life.**

**Headline**  
Made for money. Built for life.

**Copy**  
Understand your money. Stay ahead of your commitments. Make room for what matters.

**Action**  
Join the beta, or the confirmed download action once it's configured. Footer links add **About tunga** (`/about/`) and **Partners** (`/partners/`).

Footer links should include **Privacy policy**, a verified **Support** contact, and the confirmed download destination. Credit CoreCrest. Show a Google Play badge only once a public listing is confirmed. If distribution is through an APK, label the action **Download Android APK** and link to the verified release page. If a waitlist is the chosen launch path, use **Join the waitlist** once its form and consent copy are live.

## Visual and implementation notes

- Use [the green wordmark](../../tunga/assets/brand/tunga-wordmark.svg) on light backgrounds and [the cream wordmark](../../tunga/assets/brand/tunga-wordmark-light.svg) on dark backgrounds. Use [the arrow-bearing icon](../../tunga/assets/brand/tunga-icon.svg) for the favicon and small brand placements.
- Start with the app’s light canvas `#FAF9F6`, wordmark green `#076D1C`, and cream `#FAF8F3`. Use Inter for body copy and Space Grotesk for headings if the site uses the app fonts. Preserve the lowercase spelling **tunga**.
- Use a single-column mobile flow and a split hero on larger screens. Preserve the screenshots’ 1:2 aspect ratio. Export WebP or AVIF for delivery if needed, keep the PNG sources, and lazy-load gallery images below the fold.
- Use semantic headings, descriptive image alt text, visible keyboard focus, and accessible navigation. If the gallery scrolls horizontally, provide visible controls and make it work with a keyboard and without auto-play.
- Avoid unsupported bank logos or language that implies partnerships. Use only confirmed download, privacy, and support links. Avoid claims about pricing, reviews, user counts, and provider coverage until verified.

## Search and social sharing

- **Page title** — tunga | Personal Finance & Financial Wellness for Rwanda
- **Meta description** — Bring your mobile money, bank accounts and cash together. Track spending, plan bills, manage budgets and savings goals, and know what you have left to spend with tunga.
- **Social preview** — The wordmark, the hero headline, the signature, and the Home and To spend screenshots on the light canvas (`scripts/og/home-social.html`). Export a 1200 × 630 image and test it against the published page URL.

## Before publishing

- Confirm the Android distribution channel, privacy-policy page, and support contact.
- Check the copy and screenshots against the version customers will install, especially Budgets, To spend, and Goals.
- Check the mobile layout, keyboard navigation, image legibility, metadata, and every link.
