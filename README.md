# Velko web

Standalone Astro website for **https://velko.win**. Portuguese homepage at `/`, English at `/en/`. Source is independent of David's portfolio.

## Development

Requires Node 22.12+.

```sh
npm ci
npm run dev
```

Astro prints the local preview URL. Its agent-aware CLI can run in background; use `npx astro dev status`, `npx astro dev logs`, and `npx astro dev stop` to manage that server.

```sh
npm run build
npm run verify
npm run preview
```

The build produces static files in `dist/`. `verify` checks generated page metadata, local links/assets/anchors, homepage languages, app destinations, policy versions and sitemap exclusions. Social artwork can be rebuilt with `npm run assets`.

## Content and assets

- `src/components/Home.astro`: shared homepage layout and interactions.
- `src/data/homepage.ts`: Portuguese and English copy and download destinations.
- `src/layouts/Site.astro`: homepage metadata, self-hosted fonts and shared styles.
- `src/layouts/Document.astro`: support and policy shell.
- `public/assets/credits.txt`: artwork provenance and demonstration screenshot notes.
- `/get/`: device-aware download link with visible manual choices. `?noredirect` disables automatic forwarding; `?lang=en` selects English.

The site has no tracking, analytics or contact-form backend. Owner enquiries open the existing public support email. Screenshots demonstrate the app using mock listings; they are not live inventory.

## Shared links (apps 1.2.3)

The apps share listings as `https://velko.win/l/<listing id>` and invites as `https://velko.win/invite/<code>` (server `app_config.share_link_host`). With the app installed, iOS Universal Links and Android App Links open it, using `public/.well-known/apple-app-site-association` (team `Q4MVRZH2CL`, bundle `dev.velko.app`) and `public/.well-known/assetlinks.json`. Without the app, GitHub Pages serves `404.astro`, which shows an "Open in the Velko app" button (`velko://listing/<id>`, `velko://invite/<code>`) and the store links.

`assetlinks.json` needs the Play app signing key's SHA-256 in place of `REPLACE_WITH_PLAY_APP_SIGNING_SHA256` (Play Console → Test and release → App integrity → App signing). Until then Android opens these links in the browser page.

## Production deployment

Repository: https://github.com/noais/velko-web

Production uses GitHub Pages, matching the portfolio. `.github/workflows/deploy.yml` installs the locked dependencies, builds and verifies the site, then publishes `dist/` when `main` changes. Repository Settings → Pages must use **GitHub Actions** and the custom domain **velko.win**. The CNAME file documents the intended domain; the Pages repository setting controls it for Actions deployments.

Cloudflare manages DNS. The apex `@` A records point to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`; `www` is a CNAME to `noais.github.io`. Website records use DNS only. Existing mail MX/TXT records are independent of website hosting. Enable Enforce HTTPS in Pages once GitHub has issued the certificate.

Keep the existing portfolio legal and payment callback routes available until their consumers migrate. The ignored `.openai/hosting.json` belongs to the earlier optional private preview and is not part of the production deployment.

## Release checks

The December 9 terms apply from **December 24, 2026**. Both the effective-date notice and October 17 archive are retained. Before public launch, match the website, released apps and applicable terms for booking/payment/deposit behaviour and fees. Store destinations are the documented app IDs; verify public availability in the intended country before advertising availability.

The public website is Portuguese/English; support and several information pages remain English, while privacy and current terms also have Portuguese versions.
