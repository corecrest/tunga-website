# tunga website

A responsive, interactive website for tunga built with React, TypeScript, Vite, and CSS. The production build prerenders every page and React hydrates the interactive controls in the browser. Positioning and messaging rules are in [docs/BRAND-POSITIONING.md](docs/BRAND-POSITIONING.md).

| Path | Source |
|---|---|
| `/` | `src/App.tsx` (homepage sections), copy in `src/content.ts` and `src/pillars.ts` |
| `/beta/` | `beta/index.html`, `src/beta/` |
| `/about/`, `/partners/` | `src/About.tsx`, `src/Partners.tsx` |
| `/privacy-policy/` | `src/PrivacyPolicy.tsx` |

`src/pages.ts` maps paths to pages. `scripts/build.mjs` prerenders each one with its own title, description and canonical URL. Shared pieces: the To spend example (`src/money.ts`, `src/ToSpendLedger.tsx`), scroll reveals (`src/reveal.ts`) and the editorial styles (`src/editorial.css`).

```sh
npm ci
npm run dev
npm run build
npm run preview
npm test
```

`npm test` builds the site, then runs the unit tests and the headless Chrome tests in `tests/`. The browser tests need Chrome or Chromium; set `CHROME_PATH` if it isn't found.

The production build is in `dist/`. The website uses local app screenshots, wordmarks, and fonts. The original screenshots are in `screenshots/`. Both pages show them as 360, 540 and 720 px WebP files from `public/screens/`, so each phone gets a size that suits its frame and the screen's density. The screenshots come from the app repository's `playstore/screenshots/`. After adding or changing a screenshot, or a share image template in `scripts/og/`, run `npm run assets`. It also renders both share images: `public/social-preview.png` (homepage) and `public/beta-social.png`.

## Fonts

The site uses Inter and Space Grotesk, both under the SIL Open Font License. The variable TTF sources are in `fonts/`. The site loads WOFF2 subsets of them from `src/fonts/` (Latin-1, punctuation, arrows and the euro sign), about 125 KB in total instead of about 1 MB. The CSS bundles them, so they get versioned file names under `/assets/`, and every page preloads both. `public/_headers` tells Netlify to cache `/assets/*` for a year; the NGINX container already does. Metric-matched fallback faces keep the layout steady while the fonts load.

To rebuild the subsets after changing a font or needing more characters, install `fonttools` and `brotli` (`pip install fonttools brotli`) and run `scripts/subset-fonts.sh`.

## Launch configuration

Copy `.env.example` to `.env.local` and set the confirmed public site URL, Android distribution destination and support URL. The default Android action label is **Get tunga for Android**. Use **Download Android APK** when linking to a verified APK release. Rebuild after updating these values.

While no download destination is set, the primary actions are **Join the beta**, leading to `/beta/`. Once `VITE_ANDROID_DOWNLOAD_URL` is set, they become the download action. Test the social preview at the published URL once the public domain is set. See [the website brief](docs/WEBSITE-BRIEF.md) for launch checks.

## Run in Docker

Build and run the production site with Docker Compose.

```sh
docker compose up --build -d --wait
```

Open http://127.0.0.1:8080. To choose a different port, set `TUNGA_PORT`. To include the public launch URLs from `.env.local`, run `docker compose --env-file .env.local up --build -d --wait`. The `VITE_*` values are public build inputs.

The final image serves only the compiled site through unprivileged NGINX. Compose uses a read-only root filesystem, drops all Linux capabilities, prevents privilege escalation, and gives NGINX a small in-memory directory for its PID and temporary files. The host port binds to loopback. For public deployment, serve it through an HTTPS reverse proxy. Refresh the pinned base-image digests as security updates are released.

## Beta campaign page

`/beta/` is the story-led enrollment page for the Android beta. It has its own HTML entry (`beta/index.html`) with absolute canonical and share URLs, and the build prerenders it to `dist/beta/index.html`. The homepage's **Join the beta** links point to it. The homepage closing section keeps the `#beta` anchor for existing links and shows a large **Join the beta** button to `/beta/`, with the hidden Netlify form definition.

See [the beta page notes](docs/BETA-PAGE.md) for the architecture, screenshot inventory, motion storyboard and open items.

## Android app privacy policy

The build prerenders the policy at `dist/privacy-policy/index.html`. Its canonical URL is `/privacy-policy/`; `/privacy-policy` redirects there.

The production site is https://tunga.corecrest.tech and is hosted on Netlify. Use https://tunga.corecrest.tech/privacy-policy in the APK and Google Play Console.

## Android beta signups

The signup form uses Netlify Forms. The visible form is on `/beta/`. Netlify detects the `beta-signups` form during deployment from the prerendered `dist/beta/index.html` and from a hidden copy of its fields kept in `dist/index.html`, so the form stays registered from the homepage as before. Submissions send URL-encoded form data to `/`, including the hidden `form-name` field and an empty spam honeypot. A browser test checks that both copies declare exactly the fields the script sends. It validates and normalizes the email in the browser, moves on to the next enrollment step only after Netlify confirms the submission, and explains network, server and rate-limit failures without navigating away. Netlify doesn't deduplicate submissions, so the browser remembers a hash of each address it has enrolled and tells the visitor when they've already registered.

For Netlify, use `npm run build` as the build command and `dist` as the publish directory. Form detection must be enabled before deploying this change. After deployment, check that `beta-signups` appears under **Forms** in Netlify, submit a test signup, and confirm it appears there.

**Where signups come from.** Add `?ref=` to a shared link, such as `https://tunga.corecrest.tech/?ref=whatsapp` or `/beta/?ref=instagram`. The site keeps the value for that browser tab (`sessionStorage`, key `tunga-ref`) and takes it out of the address bar, so a link copied onward doesn't carry it. A signup in that tab then sends it as the `ref` field, shown beside the email in Netlify's submissions. Values are lowercased and cut to letters, digits, `-` and `_`, up to 40 characters. This counts signups by source, not visits: the site has no analytics. The code is `src/referral.ts`.

Netlify processes submissions on its hosted deploys; `npm run dev`, `npm run preview`, and the standalone Docker site do not provide Netlify Forms handling.

**Self-service enrollment.** `/beta/` walks people through the Google Play closed test in four steps (`src/beta/Enrollment.tsx`): register the Google Play email with the form above, join the [tunga-beta-testers Google Group](https://groups.google.com/g/tunga-beta-testers), opt in at the [testing page](https://play.google.com/apps/testing/tech.corecrest.tunga) and install from [Google Play](https://play.google.com/store/apps/details?id=tech.corecrest.tunga). The links live in `src/beta/journey.ts`. Steps 2 and 3 move on when the person says they're done: the site can't see group membership or the opt-in. Progress is kept in the browser (`localStorage`, key `tunga-beta-journey`, two step numbers, never the email). For this to work, the closed testing track in Play Console must list the Google Group as its testers, and the group must let anyone ask to join (or join directly).

**Enrollment counts (optional).** The journey records four events: `beta_registration_completed` (Netlify confirmed a new registration), and `beta_group_link_clicked`, `beta_optin_link_clicked` and `beta_download_link_clicked` (a link was clicked, which is not proof of membership, opt-in or install). Each carries the `ref` source, and the download event a `placement` (`install-step` or `existing-tester`); never an email. They're sent only when `VITE_PLAUSIBLE_DOMAIN` is set at build time (for example `tunga.corecrest.tech`), to Plausible's cookieless events API at `VITE_PLAUSIBLE_HOST` (default `https://plausible.io`); add the four names as goals in Plausible. When it's set, the privacy notice on `/beta/` says so. Without it, nothing leaves the browser. The standalone Docker site's CSP allows only its own origin, so it would block these. The code is `src/track.ts`.

### Legacy Docker signup storage

Docker Compose still includes the previous signup API for existing installations and stored signups. The website no longer posts to this API. The API stores email addresses and signup times in the `beta-signups` SQLite volume. Rebuilding the containers preserves signups. The site records registrations and leaves sending invitations to the operator.

To export the list as JSON from the host, run:

```sh
docker compose exec -T beta node --input-type=module -e 'import { DatabaseSync } from "node:sqlite"; const db = new DatabaseSync("/data/beta.sqlite", { readOnly: true }); console.log(JSON.stringify(db.prepare("SELECT email, signed_up_at FROM signups ORDER BY signed_up_at").all(), null, 2))' > beta-signups.json
```
