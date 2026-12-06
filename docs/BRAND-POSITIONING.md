# tunga brand positioning

tunga is positioned as a privacy-first personal financial management and financial wellness platform for African digital economies, starting with Rwanda. It used to be presented mainly as a MoMo payment and money tracking app. Payments remain an important capability, but they no longer define the product.

This document is the source of truth for website, app, marketing and promotional content. When copy elsewhere disagrees with it, this document wins, unless the app itself has changed; then update this document first. Product facts must match the current app; see [PRODUCT.md](../PRODUCT.md) and the app repository.

## Product identity

tunga helps people understand, manage, plan and use their money with more confidence. It brings scattered financial information together, across mobile money, bank accounts, cash and financial commitments, into one personal view.

## Mission

Understanding your money shouldn't depend on which bank you use, how you get paid or how you make payments. tunga is building a more accessible way to manage money, starting with Rwanda and inspired by the realities of African digital economies.

The wider African vision is an ambition. Today tunga is built for Rwanda (Rwandan francs, MTN MoMo and supported Bank of Kigali alerts), in beta on Android. Never describe it as available elsewhere.

## Positioning lines

| Use | Line |
|---|---|
| Consumer | Take control of your money and make room for what matters. |
| Institutional | A privacy-first financial wellness platform designed for African digital economies, starting with Rwanda. |
| Homepage hero | Your money. Your life. Your control. |
| Homepage brand line | Built in Rwanda. Made for life. |
| Trust statement | Private by design. Always in your control. |
| Beta campaign | Life is more than money. |
| **Permanent signature** | **Made for money. Built for life.** |

Use the signature unchanged, with its full stops, wherever the brand signs off: the homepage closing, the beta closing, social previews and page titles where it fits.

## Brand principles

- Financial clarity
- Financial confidence
- Financial empowerment
- Everyday convenience
- Privacy by design
- User ownership and control
- Local relevance, with broader African potential

## The four pillars

The pillars organise features by outcome. The homepage and the beta page use the same names and titles, in this order; they're defined once in `src/pillars.ts`.

| Pillar | Title | Message | What it covers |
|---|---|---|---|
| Clarity | Know where you stand. | See your whole financial picture, not just one account at a time. | Balances and net worth, automatic recording from supported texts and notifications, the transaction timeline, spending insights |
| Confidence | Know what you can spend. | Make everyday spending decisions without losing sight of tomorrow's commitments. | To spend, budgets, planned payments (bills, subscriptions, rent, school fees), expected income |
| Progress | Build towards your goals. | Turn financial intentions into progress you can see. | Savings goals, loans and installments, money owed both ways, the suggested debt payoff order |
| Convenience | Make everyday payments easier. | Manage your money and make everyday payments from one familiar place. | Supported MTN MoMo payments: send money, merchant code or QR, airtime, supported bills; saved beneficiaries |

Whenever payments are mentioned, say that people approve supported payments with their payment provider (MTN MoMo), whose confirmation lets tunga record them. tunga doesn't process, hold or settle money.

## To spend, the flagship

"Your balance isn't your budget." To spend estimates what's left from recorded balances after money reserved for goals, planned payments still to pay, what essential budgets still need, and the safety cushion. Income that hasn't arrived isn't counted. It's a guide for today's decisions, not a guarantee that spending an amount is risk-free.

The illustrative example (RWF 350,000 recorded, RWF 85,000 available) lives in `src/money.ts` and follows the app's calculation in `lib/insights/to_spend.dart`. Don't publish a different worked example without checking it against the app.

## Tone of voice

Warm, plain and confident. Talk to one person about their own money. Short sentences, specific everyday situations (a salary arriving, rent on the 28th, sending money home, school fees, dinner with a friend) and RWF amounts.

- Never use fear or shame. Money worries are normal; tunga makes them clearer, not scarier.
- No startup buzzwords and as little financial jargon as possible.
- Lowercase **tunga**, always, even at the start of a sentence.
- Name actions clearly: **Join the beta**, **Explore tunga**, **Read the privacy policy**.

## Messaging guardrails

**Prefer:** financial clarity, financial confidence, financial wellness, personal financial management, financial goals, financial commitments, understand your money, know what you can spend, stay in control, make informed decisions.

**Use only for individual capabilities, never as the product's identity:** expense tracker, MoMo tracker, payment app, budgeting app, digital wallet.

**Never say or imply:**

- that tunga is a bank, digital wallet, payment processor or licensed financial institution;
- partnerships, endorsements, investors, regulatory approvals or direct bank integrations that haven't been established and authorised;
- "AI-powered", connection to every bank, or real-time bank synchronisation;
- guaranteed savings, guaranteed financial security or guaranteed safe spending;
- availability outside Rwanda or on iPhone.

## Privacy positioning

Privacy is a principle of the product, not a feature on a list: "Your money. Your data. Your control." Lead with what it means for the person (their records are theirs, on their phone, under their control), then give the verified facts.

Claims you can make, because the app and the [privacy policy](https://tunga.corecrest.tech/privacy-policy/) support them:

- Financial records are stored on the phone, not on a tunga server.
- The records are encrypted on the phone.
- There's no tunga account to create, and no advertising or analytics tracking.
- Automatic recording is permission-based, and reads only the supported payment senders the person chooses. It can be turned off; transactions can also be entered by hand.
- tunga never asks for an online banking password.
- Fingerprint (or device) lock and password-encrypted backups are available.

Limits:

- Don't say tunga "never uses the internet" or that "nothing ever leaves your phone". Exchange rates, app updates and optional place names use the network, as the policy explains. Say "A few features use the internet, such as exchange rates and app updates" and link to the policy.
- The website is separate from the app. The beta signup sends an email address, processed and stored by Netlify. Always describe that separately from app privacy, and link to the signup notice (`/beta/#beta-privacy`).
- If the app ever adds accounts, sync or a server, this section and every privacy claim must be reviewed before release.

## Communicating future capabilities

Describe only what the current app does. For anything planned:

- Don't present it as available, even with "soon". Public copy shows no roadmap unless the product owner has approved one.
- The African vision is an ambition ("starting with Rwanda", "we hope tunga can serve more of them in time"), never a list of countries or launch dates.
- Integrations with banks or payment providers, partnerships, and licensed payment initiation are possibilities, not plans to announce. On `/partners/` they can appear as areas to explore together, without names.
- Features in the beta may change. Beta copy says so; the homepage describes only what testers can use today.
- Before adding a capability to public copy, check it in the app repository or the current build, and use a real screenshot. If there's no screenshot, describe it without picturing it.
- Remove a claim when a capability is withdrawn, in the same change.

## Institutional entry points

`/about/` and `/partners/` are linked from the footer only, away from the consumer journey. They use CoreCrest's verified contact (info@corecrest.tech, https://corecrest.tech/). Don't show partner logos, announcements, funding needs, commercial terms or projections unless they're verified and authorised.

## Visual identity

The visual identity is unchanged: the lowercase wordmark, wordmark green, warm paper, forest and lime, Space Grotesk and Inter, the editorial "désordre organisé" composition, real screenshots in the dark device frame, and the annotation language for illustrative figures. See [DESIGN.md](../DESIGN.md).
