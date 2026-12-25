# Stellar Music — Website

Official landing & download site for **Stellar Music** (`v10.4.0`), built with pure static HTML, CSS, and vanilla JavaScript (inspired by the `mochy.fun` static web architecture).

## Features
- **Original Stellar Mascot** floating in front of the rotating orbital SVG ring (plus subtle pointer parallax)
- **Scroll-pinned Devices Rail** showcasing real screenshots of **Stellar Desktop**, **Phone & iOS**, and **Stellar TV**
- **Draggable Features Carousel** (Desktop Split Player, Audio Lab 10-band EQ / 8D Orbit, Clean OLED Player, Local & Spotify/Apple Playlist Import, Moods & Search)
- **Interactive Quick Tour** with live mini-player controls and 4 working tabs driving real phone screens
- **Live GitHub Stars & Releases Hydration** via `assets/js/releases.js` (configured in `assets/js/config.js`)
- **All Platforms:**
  - `downloads/Stellar-Android.apk` (Android Phone + bundled Android TV Leanback)
  - `downloads/Stellar-iOS.ipa` (AltStore / SideStore / Sideloadly) + zero-warning **iOS Web App (PWA)** Safari install modal
  - Windows Desktop (`Stellar-Setup.exe` & `Stellar-Portable.exe`) via GitHub Releases
  - Instant 10-foot **Web TV Mode** (`https://stellar-music-pi.vercel.app/?tv=1`)
- **Analytics:** Vercel Web Analytics (`/_vercel/insights/script.js`) tracking page views and download button events
- **Zero-build Hosting:** Ready for both **Vercel** (`vercel.json`) and **GitHub Pages** (`.github/workflows/deploy-pages.yml`)

## Connecting Your Public GitHub Repository
1. Create a new **public** repo on GitHub named `stellar-web` under `sandeep-datta-research` (so your main app repo `music` can stay private).
2. Run inside this folder:
   ```bash
   git remote add origin https://github.com/sandeep-datta-research/stellar-web.git
   git push -u origin main
   ```
3. To host the Windows desktop installers (>100 MB), create a GitHub Release on `stellar-web` and upload `Stellar-Setup.exe` and `Stellar-Portable.exe` from your `mochy-web/release/` folder.
4. Once `stellar-web` is public, the site automatically displays live **GitHub Stars** and **release download counts**!
   (To track stars from another repo, edit `githubOwner` / `githubRepo` in `assets/js/config.js`.)

## Local Preview
Serve this folder with any static server, e.g.:
```bash
npx serve .
```

License: **GPL-3.0** · Built by **Sandeep (@ifwsaki)**
