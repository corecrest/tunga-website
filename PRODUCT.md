# tunga

tunga is a privacy-first personal finance and financial wellness app for Android, starting with Rwanda. It brings together MoMo, bank, and cash activity through supported payment messages or notifications with permission, or through manual entry. It supports planning, budgeting, savings and debt tracking, and initiating supported MTN MoMo payments. Financial records are encrypted on-device.

Its positioning, pillars and messaging guardrails are in [the brand positioning](docs/BRAND-POSITIONING.md): "Take control of your money and make room for what matters", signed "Made for money. Built for life." tunga isn't a bank, wallet or payment provider; people approve supported payments with MTN MoMo.

The homepage explains the app around four pillars (Clarity, Confidence, Progress, Convenience) with To spend as the flagship, and lets people explore example screens. `/about/` and `/partners/` give an institutional entry point from the footer. The product and launch requirements are in [the website brief](docs/WEBSITE-BRIEF.md). Distribution, public support contact, and the final published privacy policy require confirmation before public launch.

## Android beta enrollment

People join the beta themselves at `/beta/`; the homepage's **Join the beta** links and button lead there. It's a Google Play closed test with no waiting list, in three steps with the same Google account: they register their Google Play email (with the share source) through the site's Netlify form, join the beta testers (the `tunga-beta-testers` Google Group), then accept the testing invitation on Google Play and install. The site can't confirm membership, the opt-in or installation, and never says it has. No participant limit has been set, and the page promises none.

Both pages' illustrative To spend example (RWF 350,000 recorded, RWF 85,000 available, in `src/money.ts`) follows the app's calculation: recorded balances less goal money, planned payments, essential budgets and the safety cushion, with expected income excluded.
