// Central configuration for Stellar Music Website
// Update `githubRepo` once your public repository / releases mirror is created.
window.STELLAR_CONFIG = {
  appName: 'Stellar Music',
  version: '10.4.8',
  author: 'Sandeep',
  handle: '@ifwsaki',
  instagramUrl: 'https://www.instagram.com/ifwsaki/',
  webAppUrl: 'https://stellar-music-app.lunarium-chain.workers.dev',
  tvAppUrl: 'https://stellar-music-app.lunarium-chain.workers.dev/?tv=1',
  upiId: 'satousandeep@fam',
  upiUri:
    'upi://pay?pa=satousandeep@fam&pn=Sandeep&cu=INR&tn=Support%20Stellar%20Music',
  contactEmail: 'sandeepdatta866@gmail.com',
  formEndpoint: 'https://formsubmit.co/ajax/sandeepdatta866@gmail.com',

  // Public Supabase project for live Feature Requests & community upvotes
  supabaseUrl: 'https://gqwiqsqeoltqwqrceqfn.supabase.co',
  supabasePublishableKey: 'sb_publishable_ML5A5PobCo40xuLkxMRdYw_k0sXxdUq',

  // GitHub repository used for live Star count & Releases hydration
  githubOwner: 'sandeep-datta-research',
  githubRepo: 'stellar-web',
  // Fallback repo for source link (change to public repo URL when ready)
  githubUrl: 'https://github.com/sandeep-datta-research/stellar-web',

  // Direct download URLs
  downloads: {
    androidApk: 'https://stellar-music-app.lunarium-chain.workers.dev/downloads/Stellar-Android.apk',
    androidApkLabel: 'Stellar-Android.apk',
    androidApkSize: '21.0 MB',
    androidMinimalApk:
      'https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-Minimal-Android.apk',
    // TV shares the unified Leanback Android APK + instant 10-ft Web TV mode
    tvApk: 'https://stellar-music-app.lunarium-chain.workers.dev/downloads/Stellar-Android.apk',
    tvWebUrl: 'https://stellar-music-app.lunarium-chain.workers.dev/?tv=1',
    // Desktop installers (>100 MB) are hosted via GitHub Releases
    windowsInstaller:
      'https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-Setup.exe',
    windowsPortable:
      'https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-Portable.exe',
    windowsReleasesPage:
      'https://github.com/sandeep-datta-research/stellar-web/releases',
    // iOS: primary zero-warning PWA + optional native .ipa for AltStore/SideStore
    iosWebApp: 'https://stellar-music-app.lunarium-chain.workers.dev',
    iosIpa:
      'https://github.com/sandeep-datta-research/stellar-web/releases/latest/download/Stellar-iOS.ipa',
    iosIpaSize: '0.8 MB',
  },
};
