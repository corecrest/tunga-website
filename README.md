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

`/beta/` is the story-led enrollment page for the Android beta. It has its own HTML entry (`beta/index.html`) with absolute canonical and share URLs, and the build prerenders it to `dist/beta/index.html`. The homepage's **Join the beta** links point to it. The homepage closing section keeps the `#beta` anchor for existing links and shows a large **Join the beta** button to `/beta/`.

See [the beta page notes](docs/BETA-PAGE.md) for the architecture, screenshot inventory, motion storyboard and open items.

## Android app privacy policy

The build prerenders the policy at `dist/privacy-policy/index.html`. Its canonical URL is `/privacy-policy/`; `/privacy-policy` redirects there.

The production site is https://tunga.corecrest.tech and is hosted on Netlify. Use https://tunga.corecrest.tech/privacy-policy in the APK and Google Play Console.

## Android beta enrollment

`/beta/#join` lets people join the Google Play closed test themselves, with no waiting list (`src/beta/Enrollment.tsx`). It's a vertical stepper: only the current step is open, finished steps collapse to a ticked title that can be reopened, and later steps show only their title. Progress is kept in the browser (`localStorage`, key `tunga-beta-journey`, two step numbers). Every step uses the same Google account:

1. **Register** is the `beta-signups` Netlify form (`src/BetaForm.tsx`, `src/enrollment.ts`): the Google Play email and the `?ref=` source. Netlify's confirmation opens step 02. **Already registered? Continue to step 02** skips it without sending anything.
2. **Join the beta testers** opens the [tunga-beta-testers Google Group](https://groups.google.com/g/tunga-beta-testers). Membership is what gives tester access.
   **I've joined the beta testers** then opens step 03; the site can't check membership, and the button says so.
3. **Get tunga** opens Google Play's [closed-testing opt-in](https://play.google.com/apps/testing/tech.corecrest.tunga), where people accept the invitation and install.

**Download or update tunga**, for existing testers, opens the [Google Play listing](https://play.google.com/store/apps/details?id=tech.corecrest.tunga). The three URLs live in `src/beta/journey.ts`, and links open in a new tab. The site can't see group membership, the opt-in or installs: Google Groups is the record of members, and Play Console of testers and installs. For self-service to work, the closed testing track in Play Console must list the group as its testers, and the group must let anyone join without approval.

Inside TikTok, Instagram and similar in-app browsers, where Google sign-in can fail, a notice suggests opening the page in the phone's browser, with an Android **Open in Chrome** link and a copy button. **Having trouble installing tunga?** covers group membership, one Google account, accepting the invitation, Google's delay in recognising new members, and in-app browsers; it's the only place the copy names Google Groups, besides the privacy notice.

Registrations appear in Netlify under Forms → `beta-signups`, with the `email` and `ref` fields. Netlify detects the form from the hidden copy on the homepage (`BetaFormDefinition`, posted to the site root), so keep both forms' fields identical; a test checks it.

**Where visitors come from.** Add `?ref=` to a shared link, such as `https://tunga.corecrest.tech/?ref=tiktok` or `/beta/?ref=whatsapp`. The site keeps the value for that browser tab (`sessionStorage`, key `tunga-ref`) and takes it out of the address bar, so a link copied onward doesn't carry it. Values are lowercased and cut to letters, digits, `-` and `_`, up to 40 characters. The code is `src/referral.ts`. The source is attached to the enrollment events below, so it's only recorded once an analytics site is configured.

**Enrollment events (optional).** The page records `beta_registration_completed` (Netlify confirmed a new registration), `beta_join_clicked`, `beta_optin_clicked`, `beta_download_clicked` and `beta_troubleshooting_opened`, each with the `ref` source (`none` without one), never an email. A click isn't a membership, an opt-in or an install. Events are sent only when `VITE_PLAUSIBLE_DOMAIN` is set at build time (for example `tunga.corecrest.tech`), to Plausible's cookieless events API at `VITE_PLAUSIBLE_HOST` (default `https://plausible.io`); add the five names as goals in Plausible. When it's set, the privacy notice on `/beta/` says so. Without it, nothing leaves the browser. The standalone Docker site's CSP allows only its own origin, so it would block these. The code is `src/track.ts`.

For Netlify, use `npm run build` as the build command and `dist` as the publish directory.

### Legacy Docker signup storage

Docker Compose still includes the previous signup API for existing installations and stored signups. The website no longer posts to this API. The API stores email addresses and signup times in the `beta-signups` SQLite volume. Rebuilding the containers preserves signups. The site records registrations and leaves sending invitations to the operator.

To export the list as JSON from the host, run:

```sh
docker compose exec -T beta node --input-type=module -e 'import { DatabaseSync } from "node:sqlite"; const db = new DatabaseSync("/data/beta.sqlite", { readOnly: true }); console.log(JSON.stringify(db.prepare("SELECT email, signed_up_at FROM signups ORDER BY signed_up_at").all(), null, 2))' > beta-signups.json
```
