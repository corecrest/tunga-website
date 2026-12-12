# Beta campaign page (`/beta/`)

A story-led enrollment page for the tunga Android beta. It moves the visitor from a familiar money moment to the idea behind To spend, introduces tunga as the resolution, and ends at three steps to join the Google Play closed test.

Campaign line: **Life is more than money.** Signature: **Made for money. Built for life.**

## Architecture

| Part | File | Notes |
|---|---|---|
| HTML entry and metadata | `beta/index.html` | Title, description, canonical, Open Graph and Twitter tags with absolute URLs, so WhatsApp previews work without `VITE_SITE_URL`. |
| Page | `src/beta/BetaPage.tsx` | Ten sections, in reading order. Imports the shared `styles.css` and `editorial.css`, and its own `beta.css`. |
| Copy and figures | `src/beta/content.ts` | Privacy points, expectations and FAQ. Alt text comes from `src/content.ts`; the example month and the To spend example come from `src/money.ts`; chapter names and titles from `src/pillars.ts`. All are shared with the homepage. |
| To spend ledger | `src/ToSpendLedger.tsx` | The illustrative breakdown, shared with the homepage's To spend section. |
| Motion | `src/reveal.ts`, `src/beta/motion.ts` | `reveal.ts` (shared with the homepage) arms reveals and plays the ledger sequence; `motion.ts` adds the story board and the small-screen join bar. |
| Styles | `src/editorial.css`, `src/beta/beta.css` | `editorial.css` (shared): spacing scale, motion tokens, annotation language, device frame, reveals, ledger. `beta.css`: section layouts and mobile recomposition. |
| Enrollment | `src/beta/Enrollment.tsx`, `src/beta/journey.ts`, `src/BetaForm.tsx`, `src/enrollment.ts`, `src/track.ts` | The three-step stepper at `/beta/#join`: the Netlify registration form, the Google links, saved progress, in-app browser detection and the optional enrollment events. The homepage `#beta` section shows a large button to `/beta/`. |
| Shared UI | `src/ui.tsx` | `Icon`, `Wordmark` and `betaPath`, moved out of `App.tsx`. |
| Build | `vite.config.mjs`, `scripts/build.mjs` | Two Vite inputs. The build prerenders `dist/beta/index.html` with `renderBeta()` from `src/entry-server.tsx`. |
| Assets | `scripts/make-assets.mjs` | `npm run assets` writes 360, 540 and 720 px WebP screenshots to `public/screens/` for both pages, used through `screenImage()` in `src/ui.tsx`, and renders `public/beta-social.png` from `scripts/og/beta-social.html`. |

The homepage doesn't load the beta page's JavaScript or CSS. The beta page loads the shared React chunk (about 73 KB gzipped) and about 8 KB of its own.

Netlify serves `/beta/` from `dist/beta/index.html`, and the NGINX container's `try_files $uri $uri/` does the same. No server configuration changed.

### Enrollment

`/beta/#join` is a vertical stepper of three numbered steps, all with one Google account. Only the current step is open; a finished step collapses to a ticked title that can be reopened, and later steps show only their dimmed title. Progress is saved in the browser.

- **01 Register:** the `beta-signups` Netlify form (Google Play email, plus the `ref` source). Netlify's confirmation opens step 02 and says "You're registered." **Already registered? Continue to step 02** skips ahead without sending anything.
- **02 Join the beta testers:** opens the beta testers group in a new tab. **I've joined the beta testers** then opens step 03; a note says the site can't see the Google account.
- **03 Get tunga:** opens Google Play's closed-testing opt-in, where people accept the invitation and install. The larger button: the main action.
- Below the steps, **Already a beta tester? Download or update tunga** opens the Google Play listing, with "Free early access. No waiting list."
- The section copy says to use the same Google account in every step and doesn't name Google Groups. The site can't see membership, the opt-in or installs, and doesn't claim to.
- **Having trouble installing tunga?** (collapsible) covers checking group membership, using one account, accepting the invitation, Google's delay in recognising new members, and in-app browsers.
- Inside TikTok, Instagram, Facebook and similar in-app browsers, where Google sign-in can fail, a notice suggests opening the page in the browser, with an Android "Open in Chrome" link and a copy button that keep the `ref` source.
- The privacy notice (`#beta-privacy`) explains what the form sends and that Netlify stores it, that joining and installing happen on Google's services, and that the group's managers can see members' names and email addresses.
- Events and referral attribution are described in the README.

## Screenshot inventory

All screenshots are real 1080 × 2160 captures of the app with sample data, copied from the app repository's `playstore/screenshots/` (December 2026 set), so they share one set of demo data. Sources are in `screenshots/`.

| Screenshot | Shows | Used in |
|---|---|---|
| `home` | Net worth, quick actions, MoMo balance, quick send | Hero (resolves from the gathering balances), Meet tunga (centre, with highlights) |
| `to-spend` | Safe to spend RWF 182,000 and how it adds up | The realization, cropped to the breakdown |
| `activity` | Month calendar and recorded transactions | Meet tunga (left) |
| `insights` | Money in and out for the month | Meet tunga (right) |
| `accounts` | MoMo, cash, current account, savings: RWF 3,330,500 | Chapter A, Clarity, and the source of its tags |
| `planned-payments` | RWF 115,000 due in November | Chapter B, Confidence (front), and the source of its timeline |
| `budgets` | Essential and discretionary budgets | Chapter B (behind) |
| `goals` | Emergency fund, new laptop, school fees | Chapter C, Progress (front), and the source of its close-up |
| `loans` | Car loan, 50% repaid, next payment 17 Dec | Chapter C (behind), and the timeline's last item |
| `pay` | Sending RWF 15,000 from MoMo to Aline M. | Chapter D, Convenience (front) |
| `beneficiaries` | Saved MTN MoMo recipients | Chapter D (behind) |
| `transaction` | Payment details for a grocery payment | Privacy |
| `planned-month` | Month view of planned payments | Homepage gallery only |

There's no screenshot of an expected-income entry or a merchant QR scan, so the page describes those features without picturing them.

## Annotation language

Overlays are styled so they can't be mistaken for the app's interface:

- `.tag`: dashed cream labels for illustrative amounts (story, hero, Chapter A).
- `.annot`: lime notes with an ink border and offset shadow, describing a screen.
- `.hl`: lime-and-ink outlines over a real screenshot, which is never edited.
- `.example-label`: a dashed pill marking the To spend example as illustrative.
- The Chapter C (Progress) close-up carries a "Close-up" label.

## The To spend example

The example lives in `src/money.ts`, shared by both pages, and follows `lib/insights/to_spend.dart` in the app: recorded balances, less reserved goal money, less planned payments still to pay (overdue and due), less what essential budgets still set aside, less the safety cushion. Expected income isn't counted. The rows follow the app's order. A browser test checks that both pages show the same rows and that they add up.

| Line | Amount |
|---|---|
| Recorded balances (bank 250,000 + MoMo 85,000 + cash 15,000) | RWF 350,000 |
| Reserved savings (school fees) | − RWF 75,000 |
| Upcoming commitments (rent 100,000, loan installment 40,000, electricity 10,000) | − RWF 150,000 |
| Remaining essential budget (groceries) | − RWF 25,000 |
| Safety cushion | − RWF 15,000 |
| **Estimated available to spend** | **RWF 85,000** |

The story's tags use the same figures, so the narrative and the ledger agree.

## Motion storyboard

The arc is uncertainty → understanding → clarity → confidence → progress → action. The chapters follow the four pillars in [docs/BRAND-POSITIONING.md](BRAND-POSITIONING.md): Clarity, Confidence, Progress, then Convenience, so payments arrive as an everyday convenience rather than the point of the product. The story's central question is no longer "how much do I have?" but "what can I confidently do with the money I have?" Everything is CSS transitions and keyframes on `transform`, `opacity`, `clip-path`, `stroke-dashoffset` and a few background colours, plus a requestAnimationFrame counter. No animation library is used.

| Section | Trigger | Sequence |
|---|---|---|
| 01 Hero | Page load, once | 0 ms: headline lines rise (640 ms, 90 ms apart). 0–1500 ms: five balance tags appear scattered, hold, then gather to the centre and fade. 220–300 ms: subheading and copy rise. 680 ms: the Home screen resolves (720 ms). 1150–1300 ms: sticker and annotation pop in. The buttons never move. |
| 02 Story | Scroll position | Each moment's lines rise as it arrives (80 ms stagger). On desktop, a sticky board fills with tags for balances, then obligations, then the dinner invitation. At "You check your balance", everything but the balance dims. The climax then stands alone and fades in slowly (900 ms, second line after 600 ms), with no movement. |
| 03 Realization | Reveal | The counter starts at RWF 350,000. Every 700 ms a ledger row appears, its bar segment takes its colour, and the counter counts down (480 ms). The final step turns the available segment green and relabels the figure. The To spend crop rises 200 ms later. |
| 04 Meet tunga | Reveal | The wordmark draws letter by letter (1200 ms), and its arrow mark arrives last. The Home screen rises through a clip mask (900 ms from 380 ms). Activity and Insights follow (650 ms). Highlights and notes land at 1500 and 1650 ms. |
| 05 A Clarity | Reveal | Four account balances slide in, staggered, then the sum, then a highlight on the total in the real screen. |
| 05 B Confidence | Reveal | The timeline line draws, four real due dates appear in order, then Budgets and Planned payments rise. |
| 05 C Progress | Reveal | Loans and Goals rise, then the close-up card: the emergency fund fills to 60% (1100 ms), then the car loan to 50% repaid (from 900 ms). Both figures match the screenshots. |
| 05 D Convenience | Reveal | Beneficiaries, then Pay sliding left to right. A line draws between them (900 ms) and a dot lands at the end. "You approve it in MTN MoMo" appears last. |
| 06 Privacy | Reveal | A boundary draws around the phone (1300 ms), then the lock and the note appear. |
| 07 Invitation | Reveal | Four expectations rise, staggered. |
| 08 Enrollment | State | The opening step's content rises in (300 ms); a finished step's number turns to a tick and its connector turns solid. Focus moves to the new step's heading. |
| 10 Closing | Reveal | The light wordmark draws. |

### Motion tokens

| Token | Value | Use |
|---|---|---|
| `--fast` | 160 ms | Hover and press (existing) |
| `--m-base` | 240 ms | Join bar |
| `--m-slow` | 420 ms | Tags, annotations, rows |
| `--m-reveal` | 640 ms | Section and text reveals |
| `--m-story` | 900 ms | The climax fade |
| `--ease` | `cubic-bezier(.23,1,.32,1)` | Entrances (existing) |
| `--ease-in-out` | `cubic-bezier(.77,0,.175,1)` | Movement on screen: gathering, line draws |
| `--stagger` | 80 ms | Lists of text and tags |
| `--rise` | 22 px | Reveal travel |

Reveal threshold: an element is armed only if its top is below 92% of the viewport when the page loads. It plays when it crosses 82% of the viewport height (`rootMargin: 0 0 -18% 0`). The story board uses the middle 24% of the viewport as its reading line.

### Progressive enhancement and reduced motion

- The prerendered HTML shows every element in its final state. JavaScript only hides elements that are still below the fold, so nothing visible ever disappears and nothing waits for an animation.
- Under `prefers-reduced-motion: reduce`, nothing is armed, the existing global rule stops CSS animation, and the hero's decorative tags are removed. The story board still follows the reading position, without transitions.
- Without IntersectionObserver or JavaScript, the page is static and complete. The story board shows its full collage, and the enrollment links work as plain links.
- Hover effects are gated by `(hover: hover)`. Smooth anchor scrolling uses the existing `scroll-behavior` and is turned off under reduced motion.
- On small screens, the story tags appear inline under each moment instead of a sticky board. Meet tunga shows one phone, and the chapters stack copy first. A fixed Join the beta bar appears once the hero has scrolled away and hides over the enrollment section, the closing and the footer. It's `inert` while hidden.

## Testing

```sh
npm test            # build, then the browser tests
```

`tests/browser.test.mjs` drives headless Chrome through `scripts/chrome.mjs`, a dependency-free DevTools Protocol client, against `dist/`. Each test page gets its own browser storage. Links to Google are kept from opening.

The browser tests cover:

- Prerendered content and metadata, no outdated waiting-list or registration wording, and no form on /beta/ or the homepage.
- Heading order, alt text, landmarks and duplicate IDs.
- Links, and keyboard access to the skip link with a visible focus ring.
- Enrollment: the form's validation, loading, errors, duplicates and Netlify field match; the three steps with their progress states, saved progress, reopening and skipping; the exact Google URLs in new tabs, the existing-tester link, the five events with the `ref` source (also carried from the homepage), nothing sent outside the site, the troubleshooting content, the in-app browser notice, and buttons that fit at 320, 390 and 768 px.
- Reduced motion, scroll reveals and the ledger result, on the homepage and /beta/.
- That both pages show the same To spend rows, in the app's order, and that they add up.
- No horizontal overflow at 320, 360, 390, 768, 1024 and 1440, on every page.
- The mobile join bar.
- Homepage sections, hero picker and pillars; search and share metadata for every page; the About and Partners pages; privacy policy regressions.

Set `CHROME_PATH` if Chrome isn't at a standard path.

## Open items

- **Before relying on it:** go through all three steps with a Google account that isn't already a tester, on an Android phone, and confirm Google Play offers tunga.
- **Beta distribution:** the closed testing track in Play Console must list the `tunga-beta-testers` group as its testers, and the group must let anyone join without approval.
- **Data handling:** the privacy notice says the group's managers can see members' names and email addresses and use them only to run the beta. Confirm both with the operator.
- **Attribution:** `?ref=` sources are recorded only once an analytics site is configured (see the README). Registrations with their sources are in Netlify under Forms → `beta-signups`.
- **Fonts:** resolved. The site now loads versioned WOFF2 subsets (about 125 KB in total), preloaded and cached for a year; see the README.
