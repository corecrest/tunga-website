# tunga website

A responsive, interactive landing page built with React, TypeScript, Vite, and CSS. The production build prerenders the page and React hydrates the interactive controls in the browser.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build is in `dist/`. The website uses local app screenshots, wordmarks, and fonts. The original screenshots are in `screenshots/`.

## Launch configuration

Copy `.env.example` to `.env.local` and set the confirmed public site URL, Android distribution destination and support URL. The default Android action label is **Get tunga for Android**. Use **Download Android APK** when linking to a verified APK release. Rebuild after updating these values.

While launch destinations are pending, the primary actions lead to the setup explanation and screenshot gallery. Test the social preview at the published URL once the public domain is set. See [the website brief](docs/WEBSITE-BRIEF.md) for launch checks.

## Run in Docker

Build and run the production site with Docker Compose.

```sh
docker compose up --build -d --wait
```

Open http://127.0.0.1:8080. To choose a different port, set `TUNGA_PORT`. To include the public launch URLs from `.env.local`, run `docker compose --env-file .env.local up --build -d --wait`. The `VITE_*` values are public build inputs.

The final image serves only the compiled site through unprivileged NGINX. Compose uses a read-only root filesystem, drops all Linux capabilities, prevents privilege escalation, and gives NGINX a small in-memory directory for its PID and temporary files. The host port binds to loopback. For public deployment, serve it through an HTTPS reverse proxy. Refresh the pinned base-image digests as security updates are released.

## Android app privacy policy

The build prerenders the policy at `dist/privacy-policy/index.html`, and the container serves it at `/privacy-policy`.

The production site is https://tunga.corecrest.tech. Route that hostname to the deployed container. Use https://tunga.corecrest.tech/privacy-policy in the APK and Google Play Console.

## Android beta signups

Docker Compose runs the signup API alongside the website. The API stores email addresses and signup times in the `beta-signups` SQLite volume. Rebuilding the containers preserves signups. The site records registrations and leaves sending invitations to the operator.

To export the list as JSON from the host, run:

```sh
docker compose exec -T beta node --input-type=module -e 'import { DatabaseSync } from "node:sqlite"; const db = new DatabaseSync("/data/beta.sqlite", { readOnly: true }); console.log(JSON.stringify(db.prepare("SELECT email, signed_up_at FROM signups ORDER BY signed_up_at").all(), null, 2))' > beta-signups.json
```
