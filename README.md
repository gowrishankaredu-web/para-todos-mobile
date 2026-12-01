# Para Todos 3.0

Premium, offline-first music player for the web/PWA with a Capacitor Android packaging workflow.

## Included in this source build

- Premium blue/cyan interface with dark, light and system themes
- Bottom navigation, mini-player, full-screen player and playback queue
- Local audio file and folder selection in supported browsers
- Local music persistence using IndexedDB (browser storage)
- Audio metadata/artwork reading for supported formats
- Playback speed, shuffle, repeat, queue, crossfade, sleep timer and 10-band EQ
- Browser Media Session controls where supported
- Playlists, favorites, downloads/offline flags, listening history and smart collections
- Playlist CSV/TXT import with matching against tracks already in the local library
- Possible duplicate detection by normalized title/artist metadata (review before deleting)
- JSON backup/restore for app data; audio files are not included
- Paged song lists to keep large libraries responsive
- PWA service worker and GitHub Pages/Netlify deployment configuration

## Important platform limitations

- The app can target 5,000–10,000 tracks, but performance depends on device storage, browser quota and available memory. Test with a real library before release.
- A web/PWA app cannot silently scan all Android storage. Users must select files/folders. Native MediaStore scanning is not included in this source snapshot.
- Spotify playlist import here accepts CSV/TXT exports. It does not sign in to Spotify or call Spotify's API. Spotify streaming audio and Premium offline downloads cannot be copied into this app.
- Android Auto, a native Media3 foreground playback service, native Android equalizer effects, and verified lock-screen/notification controls require native Android implementation and device testing. The current repository does not include an `android/` project or these native integrations. Browser Media Session support is platform-dependent.
- Crossfade and EQ are implemented through Web Audio where supported; behavior varies by browser/device.

## Run the website locally

Requires Node.js 22+ for the Android workflow; for the static web app you can use any local HTTP server.

```bash
npm install
npm run serve
```

Open the local URL in a modern browser. For local file persistence and PWA features, use localhost or HTTPS.

## Build Android wrapper

```bash
npm install
npm run add-android   # first time only
npm run icons
npm run android
```

This creates a Capacitor Android wrapper around the web app. It does not by itself provide native Media3, MediaStore scanning or Android Auto. Those need additional native development.

The GitHub Actions workflow creates a debug APK artifact on a push to `main` or manual workflow dispatch. A successful CI build is not proof that native audio integrations are present.

## Spotify playlist migration

Use a CSV/TXT playlist export containing track title and artist columns (Spotify exports commonly label these `Track Name` and `Artist Name(s)`). Para Todos matches entries against files already imported into the local library. Unmatched entries are retained as unavailable playlist metadata.

## Backup behavior

The JSON backup includes playlists, favorites, settings, history and play counts. It intentionally does not copy original audio files. Restoring merges app data and does not overwrite local audio files.

## Release

Bump `VERSION` in `www/sw.js` whenever you publish a new web release so clients refresh cached assets.

See [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) for the exact implemented/pending feature split and testing status.


## Para Todos 3.0 logo
The app icons and splash artwork use the supplied Para Todos logo. If you change the logo
again, replace `www/icon-180.png`, `www/icon-192.png`, `www/icon-512.png` and the Android
source artwork in `assets/`, then regenerate Capacitor assets and bump `www/sw.js` VERSION.

## Android debug APK
Push this repository to GitHub and run **Actions → Build Android APK → Run workflow**.
Download the `para-todos-apk` artifact after the workflow succeeds. This creates a debug APK,
not a signed Play Store release. The current Android workflow does not complete the pending
native Media3 / MediaStore / Android Auto implementation by itself.
