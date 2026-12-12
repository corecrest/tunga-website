# Beta campaign page (`/beta/`)

A story-led enrollment page for the tunga Android beta. It moves the visitor from a familiar money moment to the idea behind To spend, introduces tunga as the resolution, and ends at a one-field enrollment form.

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
| Form | `src/BetaForm.tsx`, `src/enrollment.ts` | The visible form at `/beta/#join`, and `BetaFormDefinition`, a hidden static copy of its fields on the homepage for Netlify's form detection. The homepage `#beta` section shows a large button to `/beta/`. |
| Shared UI | `src/ui.tsx` | `Icon`, `Wordmark` and `betaPath`, moved out of `App.tsx`. |
| Build | `vite.config.mjs`, `scripts/build.mjs` | Two Vite inputs. The build prerenders `dist/beta/index.html` with `renderBeta()` from `src/entry-server.tsx`. |
| Assets | `scripts/make-assets.mjs` | `npm run assets` writes 360, 540 and 720 px WebP screenshots to `public/screens/` for both pages, used through `screenImage()` in `src/ui.tsx`, and renders `public/beta-social.png` from `scripts/og/beta-social.html`. |

The homepage doesn't load the beta page's JavaScript or CSS. The beta page loads the shared React chunk (about 73 KB gzipped) and about 8 KB of its own.

Netlify serves `/beta/` from `dist/beta/index.html`, and the NGINX container's `try_files $uri $uri/` does the same. No server configuration changed.

### Enrollment

The form keeps the existing Netlify Forms backend: the `beta-signups` form, its `form-name` field, the `bot-field` honeypot and a URL-encoded POST to `/`. Netlify detects forms in the static HTML at deploy. Its documentation shows the `fetch("/")` pattern but doesn't say explicitly that a form only in a subfolder page is detected. So the homepage, where the form always lived and where submissions post, keeps a hidden static copy (`BetaFormDefinition`, the pattern Netlify documents for JavaScript-submitted forms), and `/beta/` has the visible form. Field names come from `src/enrollment.ts`, and a test checks that both built pages declare exactly the fields the script sends. Without JavaScript, the form posts natively with the browser's own email validation.

With JavaScript, the form:

- Trims and lowercases the email, as the legacy signup API did, and checks it against the same pattern and the 254-character limit.
- Shows a validation message under the field, with `aria-invalid`, and moves focus to the field.
- Marks the button `aria-disabled` while sending and ignores further submits, so only one request goes out.
- Moves on to step 2 only after a 2xx from Netlify, then moves focus to that step's heading.
- Treats a rejected fetch or an offline browser as a network failure, a 429 as rate limiting, and any other status as a server failure. In each case the email stays in the field.
- Sends where the visitor's link was shared, from `?ref=` on any page they arrived on in that tab (see the README), as the `ref` field; empty otherwise. The privacy notice under the form says so.
- Recognises a repeat signup from the same browser. Netlify Forms can't report duplicates, so the browser keeps a SHA-256 hash of each address it enrolled (`localStorage`, key `tunga-beta-enrolled`) and moves to step 2, saying the email is already registered on this device, without sending again.

After registration, the journey (`src/beta/Enrollment.tsx`, state in `src/beta/journey.ts`) continues on the same card:

- **Step 2, join the community:** a button opens the Google Group in a new tab; "I've joined the community" moves on. The copy says opening the page doesn't join you, and that the site can't see the Google account.
- **Step 3, become a tester:** the same, for the Google Play testing page and "I've opted in".
- **Step 4, install:** a welcome, the Google Play button and the feedback channel (email, or private feedback in Google Play).
- A progress list beside the card (four columns on small screens) marks the current step with `aria-current="step"`; reached steps are buttons, and each step has a Back button. Progress survives reloads and return visits (`localStorage`, key `tunga-beta-journey`).
- "Registered before? Continue to step 2" lets someone on a new device carry on, without claiming they registered. "Already testing tunga?" links straight to Google Play to download or update.
- Inside Instagram, Facebook, TikTok and similar in-app browsers, where Google sign-in can be blocked, a notice suggests opening the page in the browser, with an Android "Open in Chrome" link and a copy button that keep the `ref` source.
- "Having trouble?" covers a different Google account, Google Play not offering tunga yet, sign-in blocked in apps, iPhone, and how to get help.
- Each step's content rises in over 300 ms with a 60 ms stagger; with reduced motion, it appears without moving. Analytics events are described in the README.

Server-side, Netlify applies its own spam filtering and the honeypot. It doesn't validate the email format or deduplicate, so the submission list can contain repeats or malformed entries from scripted posts. Clean the list before relying on it.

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
| 08 Enrollment | None | The section is plain on purpose. After confirmed success, a check mark draws (520 + 360 ms) and the message rises. |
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
- Without IntersectionObserver or JavaScript, the page is static and complete. The story board shows its full collage, and the form posts natively.
- Hover effects are gated by `(hover: hover)`. Smooth anchor scrolling uses the existing `scroll-behavior` and is turned off under reduced motion.
- On small screens, the story tags appear inline under each moment instead of a sticky board. Meet tunga shows one phone, and the chapters stack copy first. A fixed Join the beta bar appears once the hero has scrolled away and hides over the form, the closing and the footer. It's `inert` while hidden.

## Testing

```sh
npm test            # build, then unit and browser tests
npm run test:unit   # enrollment logic only
```

`tests/enrollment.test.mjs` covers normalization, validation, encoding and response mapping. `tests/browser.test.mjs` drives headless Chrome through `scripts/chrome.mjs`, a dependency-free DevTools Protocol client, against `dist/`. Form posts are intercepted in Chrome, so nothing reaches Netlify.

The browser tests cover:

- Prerendered content, metadata and Netlify attributes.
- Heading order, labels, alt text, landmarks and duplicate IDs.
- Links, and keyboard access to the skip link with a visible focus ring.
- Validation, loading, a single submission, server-confirmed success, duplicates, and 500, 429 and offline failures.
- The Netlify contract: one `beta-signups` form in each built page, with the Netlify attributes and exactly the submitted fields, and posts going to `/`.
- Reduced motion, scroll reveals and the ledger result, on the homepage and /beta/.
- That both pages show the same To spend rows, in the app's order, and that they add up.
- No horizontal overflow at 320, 360, 390, 768, 1024 and 1440, on every page.
- The mobile join bar.
- Homepage sections, hero picker and pillars; search and share metadata for every page; the About and Partners pages; privacy policy regressions.

Set `CHROME_PATH` if Chrome isn't at a standard path.

## Open items

- **Before launch:** submit one real signup on the deployed site and confirm it appears under Forms → `beta-signups` in Netlify.
- **Beta distribution:** a Google Play closed test whose testers are the `tunga-beta-testers` Google Group. Confirm in Play Console that the track lists the group, and that the group lets people join without approval (or that someone approves requests promptly).
- **Data handling:** the signup notice says Netlify processes and stores submissions and *may* record technical details such as the IP address, and that removal requests go to info@corecrest.tech. Confirm both with the operator, and decide on a retention period before stating one.
- **Fonts:** resolved. The site now loads versioned WOFF2 subsets (about 125 KB in total), preloaded and cached for a year; see the README.
