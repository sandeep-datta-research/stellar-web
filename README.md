<div align="center">
  <img src="assets/img/logo.svg" alt="Stellar Music" width="72" height="72" />
  <h1>Stellar Music</h1>
  <p>
    <strong>The best free, ad-free alternative to <code>lumn.xyz</code> and <code>verci.xyz</code>.</strong><br />
    Ambient edge lighting, 5 dynamic cover styles, Emoji / Constellation / Kinetic synced lyrics,
    10-band Audio Lab DSP, 8D spatial audio, and offline library — across Android, Android TV,
    Windows Desktop, and iOS Web App.
  </p>

  <p>
    <a href="https://get-stellar-music.vercel.app"><strong>Official Website</strong></a> ·
    <a href="https://stellar-music-pi.vercel.app"><strong>Launch Web App</strong></a> ·
    <a href="https://stellar-music-pi.vercel.app/?tv=1"><strong>Web TV Mode</strong></a> ·
    <a href="https://github.com/sandeep-datta-research/stellar-web/releases/latest"><strong>Latest Releases</strong></a>
  </p>

  <img src="assets/img/stellar-ambient-sunflower.jpg" alt="Stellar Ambient Full-Screen Mode — Sunflower (Remix)" width="49%" />
  <img src="assets/img/stellar-ambient-earrings.jpg" alt="Stellar Ambient Full-Screen Mode — Earrings" width="49%" />
</div>

---

## Why Stellar Is the Best Alternative to `lumn.xyz` & `verci.xyz`

| Feature | Stellar Music |
|---|---|
| **Price / Ads / Account** | Free forever · Zero ads · No account required |
| **Ambient Edge Light** | Real-time album-extracted glowing rim halo reacting to playback |
| **5 Dynamic Cover Styles** | `Original`, `Microdots`, `Codestyle`, `Headliner`, `Stitch` |
| **Multi-Mode Synced Lyrics** | Desktop Split Flow Lyrics + **Emoji**, **Constellation**, and **Kinetic** stages powered by LRCLIB |
| **Audio Lab (Web Audio DSP)** | 10-band EQ, AutoEq targets (`Harman 2019`, `Sony WH-1000XM5`, `AirPods Pro 2`, `HD 600`), **8D Orbit**, Spatial Stereo, Convolver Reverb, **Slowed + Reverb**, **Nightcore**, Crossmix & live visualizer |
| **Cross-Platform Apps** | Native **Android + Android TV (Leanback)** APK, **Windows Desktop** (`.exe` installer & portable), **iOS Web App (PWA)** + native **`.ipa`**, and 10-ft **Web TV Mode** |
| **Offline & Imports** | Import local `MP3 / FLAC / WAV / OGG / M4A` (IndexedDB) and public **Spotify** & **Apple Music** playlists |
| **Stats & Personalization** | Custom Profile ID card, listening history & 2026 Re'cap genre chart, cover rounding, blur intensity, accent color & lyrics scale |

---

## Screenshots

| Desktop Home | Desktop Split + Flow Lyrics |
|---|---|
| <img src="assets/img/stellar-desktop.png" alt="Stellar Desktop Home" /> | <img src="assets/img/stellar-desktop-player.png" alt="Stellar Desktop Split Player" /> |

| Smart TV / Android TV (10-Foot UI) | Mobile Home · Search · Library · Audio Lab |
|---|---|
| <img src="assets/img/stellar-tv.png" alt="Stellar TV Mode" /> | <img src="assets/img/stellar-home.png" width="24%" alt="Home" /> <img src="assets/img/stellar-search.png" width="24%" alt="Search" /> <img src="assets/img/stellar-library.png" width="24%" alt="Library" /> <img src="assets/img/stellar-audiolab.png" width="24%" alt="Audio Lab" /> |

---

## Downloads (`v10.4.0`)

All binaries are published publicly on the [Latest Release](https://github.com/sandeep-datta-research/stellar-web/releases/tag/v10.4.0):

| Platform | File / Link | Notes |
|---|---|---|
| **Android Phone & Android TV** | [`Stellar-Android.apk`](https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-Android.apk) | 21.6 MB · Native Kotlin + Jetpack Compose + Media3 · Includes `LEANBACK_LAUNCHER` for Android TV / Google TV |
| **Windows Desktop (Installer)** | [`Stellar-Setup.exe`](https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-Setup.exe) | 122.3 MB · Standalone Electron desktop app |
| **Windows Desktop (Portable)** | [`Stellar-Portable.exe`](https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-Portable.exe) | 107.4 MB · Run anywhere, no install needed |
| **iPhone & iPad (iOS Web App)** | [stellar-music-pi.vercel.app](https://stellar-music-pi.vercel.app) | Zero-warning install: open in Safari → **Share** → **Add to Home Screen** |
| **iOS Native (Sideload)** | [`Stellar-iOS.ipa`](https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-iOS.ipa) | 0.8 MB · AltStore / SideStore / Sideloadly |
| **Smart TV (Web Cinema)** | [stellar-music-pi.vercel.app/?tv=1](https://stellar-music-pi.vercel.app/?tv=1) | Full D-pad / remote navigation + glowing ambient rim + full-screen TV lyrics |

---

## Everything Inside This Website Repo

- **Original Stellar Mascot** — Custom anime illustration (`assets/img/mascot.png`) floating in front of the rotating orbital SVG ring with pointer parallax and Download section peek.
- **Pure Static Architecture** — Zero build step (`index.html`, `assets/css/site.css`, `assets/css/home.css`, `assets/js/site.js`, `assets/js/home.js`, `assets/js/releases.js`, `assets/js/config.js`), inspired by the `mochy.fun` layout rhythm.
- **Scroll-Pinned Devices Rail** — Desktop horizontal scrub rail + mobile swipe strip for Desktop, Phone/iOS, and TV.
- **Draggable Features Carousel** — Showcasing Ambient Mode (`Original`, `Microdots`, `Codestyle`, `Headliner`, `Stitch`), Desktop Split Flow Lyrics, Audio Lab DSP, OLED Player, Library Imports, and Search/Moods.
- **Interactive Quick Tour** — Live mini-player (Play/Pause, Next track, progress bar) + 4 working tabs driving real phone screenshots.
- **FAQ Accordion** — Covers privacy, Android TV bundling, iOS Web App vs `.ipa`, Windows/Android security warnings, Desktop executables, and lyrics/EQ sources.
- **Live GitHub Stars & Release Counts** — Powered by `assets/js/releases.js` (1-hour `localStorage` cache) pulling straight from `api.github.com/repos/sandeep-datta-research/stellar-web`.
- **Analytics** — Vercel Web Analytics (`/_vercel/insights/script.js`) tracking page views and download button events.
- **Support Modal** — Buy Me a Coffee (`satousandeep@fam` UPI QR) and creator link (`@ifwsaki`).
- **Dual Hosting Ready** — Configured for both **Vercel** (`vercel.json`) and **GitHub Pages** (`.github/workflows/deploy-pages.yml`).

---

## Local Preview

```bash
npx serve .
```

## Open Source & Credits

- **LRCLIB** — [lrclib.net](https://lrclib.net/) (synchronized lyrics)
- **AutoEq** — [autoeq.app](https://autoeq.app/) (headphone EQ target curves)
- Licensed under **GPL-3.0**. Not affiliated with Google, Apple, or Spotify.

Built by **Sandeep** ([@ifwsaki](https://www.instagram.com/ifwsaki/))
