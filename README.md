<div align="center">
  <img src="assets/img/logo.svg" alt="Stellar Music" width="84" height="84" />
  <h1>Stellar Music</h1>
  <p>
    <strong>Free, ad-free, privacy-first music player &amp; cross-platform distribution hub.</strong><br />
    Ambient edge lighting, Luna (7 modes), 5 dynamic cover styles, Emoji / Constellation / Kinetic synced lyrics,
    10-band Audio Lab DSP, and 8D spatial audio — across Android, Android TV, Windows Desktop, and iOS.
  </p>

  <p>
    <a href="https://get-stellar-music.vercel.app"><strong>Live Website</strong></a> ·
    <a href="https://stellar-music-pi.vercel.app"><strong>Launch Web App</strong></a> ·
    <a href="https://stellar-music-pi.vercel.app/?tv=1"><strong>Web TV Mode</strong></a> ·
    <a href="https://github.com/sandeep-datta-research/stellar-web/releases/latest"><strong>Downloads (v10.4.8)</strong></a>
  </p>

  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-blue.svg" alt="License: GPL-3.0" /></a>
    <a href="https://github.com/sandeep-datta-research/stellar-web/releases/latest"><img src="https://img.shields.io/github/v/release/sandeep-datta-research/stellar-web?color=f5e27a&label=Release" alt="Latest Release" /></a>
    <a href="https://get-stellar-music.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-get--stellar--music.vercel.app-30d158" alt="Live Demo" /></a>
    <a href="https://github.com/sandeep-datta-research/stellar-web/issues"><img src="https://img.shields.io/github/issues/sandeep-datta-research/stellar-web" alt="GitHub Issues" /></a>
  </p>
</div>

---

## Live Demo

- **Official Website & Release Hub:** **[https://get-stellar-music.vercel.app](https://get-stellar-music.vercel.app)**
- **Web App / iOS PWA:** **[https://stellar-music-pi.vercel.app](https://stellar-music-pi.vercel.app)**
- **10-Foot Smart TV Mode:** **[https://stellar-music-pi.vercel.app/?tv=1](https://stellar-music-pi.vercel.app/?tv=1)**

---

## Open-Source Mission

Music players shouldn't lock basic listening, lyrics, or audio customization behind subscriptions, forced accounts, or intrusive ads.

**Stellar Music** exists to provide a fast, transparent, **GPL-3.0** listening experience that respects users across every screen they own:

- **Zero accounts required:** Search, stream, import local audio, customize themes, and view synced lyrics without signing up.
- **No audio ads or paywalls:** Core DSP, lyrics, and cross-platform builds remain free.
- **Community-steered roadmap:** Anyone can pitch ideas and upvote features directly on the live [Feature Board](https://get-stellar-music.vercel.app/#roadmap) or via GitHub Issues.
- **Verifiable distribution:** Official binaries are published openly through this repository and [GitHub Releases](https://github.com/sandeep-datta-research/stellar-web/releases) so users never have to trust third-party APK mirrors.

---

## Feature Overview & Screenshots

<div align="center">
  <img src="assets/img/stellar-ambient-sunflower.jpg" alt="Stellar Ambient Full-Screen Mode — Sunflower (Remix)" width="49%" />
  <img src="assets/img/stellar-ambient-earrings.jpg" alt="Stellar Ambient Full-Screen Mode — Earrings" width="49%" />
</div>

- **Ambient Edge Halo & Cover Styles:** Real-time palette extraction from album artwork with 5 switchable styles (`Original`, `Microdots`, `Codestyle`, `Headliner`, `Stitch`) and **Luna (7 modes)** across Android & Desktop.
- **Multi-Mode Synced Lyrics:** Desktop Split **Flow Lyrics** plus **Emoji**, **Constellation**, and **Kinetic** stages powered by [LRCLIB](https://lrclib.net/).
- **Audio Lab (Web Audio DSP):** 10-band equalizer, [AutoEq](https://autoeq.app/) headphone curves (`Harman 2019`, `Sony WH-1000XM5`, `AirPods Pro 2`, `HD 600`), **8D Orbit**, Spatial Stereo, Convolver Reverb, **Slowed + Reverb**, **Nightcore**, Crossmix, and live spectrum visualizer.
- **Offline & Playlist Import:** Import local `MP3`, `FLAC`, `WAV`, `OGG`, and `M4A` files (IndexedDB) alongside public **Spotify** and **Apple Music** playlists.
- **Cross-Platform Coverage:**
  - **Android & Android TV (`Stellar-Android.apk`):** Native Kotlin + Jetpack Compose + Media3 app with `LEANBACK_LAUNCHER` TV UI.
  - **Stellar Minimal for Android (`Stellar-Minimal-Android.apk`):** Lightweight second Android app mirroring the iOS Web App UI & lyrics, installable side-by-side.
  - **Windows Desktop (`Stellar-Setup.exe` / `Stellar-Portable.exe`):** Standalone Electron installer and portable build.
  - **iOS (`Stellar-iOS.ipa` + Safari PWA):** Full-screen OLED Web App via Safari **Add to Home Screen**, plus `.ipa` for AltStore / SideStore / Sideloadly.
  - **10-Foot Web TV Mode (`/?tv=1`):** D-pad/remote navigation with ambient edge lighting.

| Desktop Home | Desktop Split + Flow Lyrics |
|---|---|
| <img src="assets/img/stellar-desktop.png" alt="Stellar Desktop Home" /> | <img src="assets/img/stellar-desktop-player.png" alt="Stellar Desktop Split Player" /> |

| Smart TV / Android TV (10-Foot UI) | Mobile Home · Search · Library · Audio Lab |
|---|---|
| <img src="assets/img/stellar-tv.png" alt="Stellar TV Mode" /> | <img src="assets/img/stellar-home.png" width="24%" alt="Stellar Mobile Home" /> <img src="assets/img/stellar-search.png" width="24%" alt="Stellar Search" /> <img src="assets/img/stellar-library.png" width="24%" alt="Stellar Library" /> <img src="assets/img/stellar-audiolab.png" width="24%" alt="Stellar Audio Lab" /> |

---

## Downloads (`v10.4.8`)

| Platform | Artifact / Link | Notes |
|---|---|---|
| **Android & Android TV** | [`downloads/Stellar-Android.apk`](downloads/Stellar-Android.apk) | 21.0 MB · Native Kotlin + Compose + Media3 · Luna (7 modes) & Leanback TV |
| **Android Minimal** | [`Stellar-Minimal-Android.apk`](https://stellar-music-pi.vercel.app/downloads/Stellar-Minimal-Android.apk) | Lightweight 2nd Android app with exact iOS Web App UI & lyrics |
| **Windows Installer** | [`Stellar-Setup.exe`](https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-Setup.exe) | Standalone Electron installer via GitHub Releases |
| **Windows Portable** | [`Stellar-Portable.exe`](https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-Portable.exe) | No-install portable executable via GitHub Releases |
| **iOS Web App (PWA)** | [stellar-music-pi.vercel.app](https://stellar-music-pi.vercel.app) | Safari → **Share** → **Add to Home Screen** (zero warnings) |
| **iOS Native (Sideload)** | [`downloads/Stellar-iOS.ipa`](downloads/Stellar-iOS.ipa) | 0.8 MB · SwiftUI + AVFoundation for AltStore / SideStore / Sideloadly |
| **Web TV Cinema** | [stellar-music-pi.vercel.app/?tv=1](https://stellar-music-pi.vercel.app/?tv=1) | 10-foot D-pad/remote UI |

---

## Architecture & Technology Stack

This repository (`stellar-web`) is a **zero-build static web application** designed for instant edge delivery, minimal dependencies, and dual Vercel / GitHub Pages deployment.

### Tech Stack (Verified from Source)
- **Markup & Styling:** Semantic HTML5 (`index.html`), custom CSS design system (`assets/css/site.css`, `assets/css/home.css`) with `#0e0e0f` dot-grid surface, CSS Grid/Flexbox, reduced-motion media queries, and Google Fonts (`Inter` + subsetted `Fira Code`).
- **Client Scripts (Vanilla JS IIFEs — no bundler required):**
  - `assets/js/config.js` — Central configuration for version, release URLs, contact endpoint, and public Supabase project keys.
  - `assets/js/site.js` — Scroll-reactive navigation (`--nav-p`), mobile drawer, spring press feedback, offscreen watermark `IntersectionObserver`, modals, toast notifications, and click tracking hooks.
  - `assets/js/home.js` — Hero mascot pointer parallax, scroll-pinned Desktop Devices Rail, draggable Features Carousel, interactive Quick Tour (mini-player + 4-tab switcher), single-open FAQ accordion, and the **Ask a Question** form (AJAX submission via FormSubmit with `mailto:` fallback).
  - `assets/js/analytics.js` — **Live Pulse** 14-day SVG area/line chart, platform breakdown bars, session-scoped page view recording, and click/download telemetry via Supabase REST & RPC (`site_daily_stats`, `site_platform_totals`, `record_site_metric`).
  - `assets/js/roadmap.js` — **Feature Board** backed by Supabase (`feature_requests`, `toggle_feature_vote`, `get_my_feature_votes`), supporting category filters, sort modes (`Most liked` / `Newest`), optimistic heart upvotes, and XSS-safe DOM rendering.
  - `assets/js/releases.js` — Hydrates live GitHub star counts, latest release tag, and release download totals from `api.github.com` with a 1-hour `localStorage` cache.
- **Telemetry & Hosting:**
  - **Vercel** (`vercel.json`) — Clean URLs, custom `Content-Type` / `Content-Disposition` headers for `.apk` and `.ipa` binaries, immutable `/assets/*` caching, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), plus Vercel Web Analytics (`/_vercel/insights/script.js`) and Speed Insights (`/_vercel/speed-insights/script.js`).
  - **GitHub Pages** (`.github/workflows/deploy-pages.yml`) — Automated static deployment workflow on push to `main`.
  - **SEO & Discovery** — `robots.txt`, `sitemap.xml`, `site.webmanifest`, Open Graph / Twitter cards, and `WebSite` + `SoftwareApplication` JSON-LD structured data.

### Repository Structure

```text
stellar-web/
├── index.html                        # Main landing, tour, downloads, analytics, ask & feature board
├── assets/
│   ├── css/
│   │   ├── site.css                  # Base design tokens, nav, watermarks, modals, footer
│   │   └── home.css                  # Section layouts, responsive rules, charts & roadmap UI
│   ├── js/
│   │   ├── config.js                 # Central app, download & public Supabase config
│   │   ├── site.js                   # Navigation, modals, press feedback & analytics hooks
│   │   ├── home.js                   # Hero parallax, devices rail, carousel, tour, FAQ & Ask form
│   │   ├── analytics.js              # Live 14-day SVG graph & platform click breakdown
│   │   ├── roadmap.js                # Feature request submission & upvote board
│   │   └── releases.js               # GitHub API stars & release download hydration
│   └── img/                          # App icons, dark-safe logo.svg, mascot & real screenshots
├── downloads/
│   ├── Stellar-Android.apk           # Android + Android TV Leanback APK
│   └── Stellar-iOS.ipa               # Native iOS sideloadable build
├── .github/
│   ├── ISSUE_TEMPLATE/               # Structured bug report & feature request forms
│   ├── PULL_REQUEST_TEMPLATE.md      # Contributor PR checklist
│   └── workflows/deploy-pages.yml    # GitHub Pages static deploy workflow
├── vercel.json                       # Vercel headers, clean URLs & binary MIME config
├── robots.txt                        # Crawler directives
├── sitemap.xml                       # XML sitemap
└── site.webmanifest                  # Web app manifest
```

---

## Installation, Setup & Local Development

Because `stellar-web` has **zero build dependencies**, you can run it locally with any static HTTP server:

1. **Clone the repository**
   ```bash
   git clone https://github.com/sandeep-datta-research/stellar-web.git
   cd stellar-web
   ```

2. **Start a local static server**
   ```bash
   npx serve .
   # or with Python:
   python -m http.server 8080
   ```

3. **Open in your browser**
   Visit `http://localhost:3000` (or `http://localhost:8080`).

4. **Configuration (`assets/js/config.js`)**
   - Update `version`, `downloads.*`, `githubOwner` / `githubRepo`, or `contactEmail` in `assets/js/config.js`.
   - `supabaseUrl` and `supabasePublishableKey` use Supabase's public publishable key protected by Row-Level Security (RLS). Never commit `service_role` keys or private credentials.

5. **Deployment**
   - **Vercel:** Connect the repo or run `vercel --prod` (settings in `vercel.json`).
   - **GitHub Pages:** Enable **GitHub Actions** as the Pages source; `.github/workflows/deploy-pages.yml` deploys automatically on push to `main`.

---

## Roadmap

### Completed
- [x] Pure static landing site with dark dot-grid design system & responsive mobile layout
- [x] Original Stellar mascot & dark-safe rounded cat-headphones `logo.svg` across web, Android TV, and iOS
- [x] Real screenshots across Desktop, Phone, TV, Ambient Mode, Audio Lab, Library & Search
- [x] Interactive Quick Tour (mini-player + 4-tab live screen switcher)
- [x] Multi-platform distribution (Android + TV APK, Stellar Minimal APK, Windows `.exe`, iOS PWA + `.ipa`, Web TV)
- [x] Live GitHub stars & release download hydration (`assets/js/releases.js`)
- [x] Live Pulse SVG analytics graphs & platform click breakdown (`assets/js/analytics.js`)
- [x] Community Feature Board with live upvoting (`assets/js/roadmap.js`)
- [x] Ask a Question panel wired to Gmail (`#ask`)
- [x] SEO setup (`robots.txt`, `sitemap.xml`, JSON-LD, Google Search Console verification)

### Planned & Community Requests
- [ ] **Offline lyrics cache** — Save synced LRCLIB lyrics locally alongside downloaded tracks
- [ ] **Live phone-to-TV queue handoff** — Control Android TV / Web TV queue from your phone over Wi-Fi
- [ ] **Custom Audio Lab EQ preset sharing** — Export and share 10-band EQ + 8D spatial presets via link
- [ ] **More Ambient cover style themes** — Expand beyond Original, Microdots, Codestyle, Headliner & Stitch
- [ ] **Automated release mirror sync** — Keep `downloads/` and GitHub Releases synchronized automatically

> Have an idea? Vote on existing items or submit yours on the live **[Feature Board](https://get-stellar-music.vercel.app/#roadmap)** or open a **[Feature Request](.github/ISSUE_TEMPLATE/feature_request.yml)**.

---

## Contributing

Contributions, bug reports, UI refinements, and documentation improvements are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening an issue or pull request.

## Security

If you discover a security vulnerability, please review [SECURITY.md](SECURITY.md) for responsible disclosure instructions instead of opening a public issue.

## License & Credits

- Licensed under the **GNU General Public License v3.0** — see [LICENSE](LICENSE).
- Synchronized lyrics powered by **[LRCLIB](https://lrclib.net/)**; headphone EQ targets by **[AutoEq](https://autoeq.app/)**.
- Built by **Sandeep** ([@ifwsaki](https://www.instagram.com/ifwsaki/)). Not affiliated with Google, Apple, or Spotify.
