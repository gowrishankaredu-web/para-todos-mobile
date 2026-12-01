# Para Todos 3.0 — implementation status

## Implemented in this source package (web/PWA layer)

- Blue/cyan premium visual identity and refreshed app icons
- Dark, light and system theme choices
- Existing home, library, queue, mini-player and full-screen player
- Local audio file import and folder selection in supported browsers
- Local file persistence through IndexedDB
- Audio tag/artwork parsing for supported file formats
- Playback queue, shuffle, repeat, speed, sleep timer and crossfade
- Ten-band Web Audio equalizer
- Browser Media Session controls where supported
- Listening history and per-track play counts
- Smart collections: favorites, most played, recently played, recently added and long listens
- Playlist CSV/TXT import matched against tracks already in the local library
- Unmatched imported playlist entries retained for later matching
- Possible duplicate grouping by normalized title and artist
- JSON backup/restore for playlists, favorites, settings, history and play counts
- Paged track lists (150 at a time) and a Performance Mode
- PWA service worker and existing deployment workflows

## Not implemented / requires additional work

- Native Android MediaStore scanner and automatic whole-device library refresh
- Native Media3 foreground playback service and verified Android notification/lock-screen controls
- Android Auto / MediaLibraryService integration
- Native Android audio effects and hardware-specific equalizer integration
- Direct Spotify OAuth/API connection; current Spotify workflow imports CSV/TXT exports only
- Spotify audio, Spotify Premium downloads, or DRM-protected streaming audio
- Podcast RSS discovery/subscriptions and audiobook catalogue/DRM integrations
- A true 10,000-track benchmark across physical Android devices

## Latest logo update
- Replaced the PWA icons (180, 192 and 512 px) with the user-supplied logo.
- Rebuilt Capacitor icon foreground/background assets from the supplied artwork.
- Updated splash screens and PWA theme metadata.
- Bumped the service-worker cache version so installed clients can receive the new assets.

## Testing status

- JavaScript syntax checked with Node.js
- JSON configuration files parsed successfully
- CSV parser tested with a Spotify-style CSV header and quoted artist/title fields
- Browser interaction and playback still need testing with real music files
- No APK was built in this environment: Android SDK/Gradle build tools were not available and dependency installation did not complete
- The included GitHub Actions workflow can build a Capacitor debug APK after the project is pushed to GitHub and the workflow completes successfully

## Data safety

- The app stores selected audio files in browser IndexedDB when storage allows.
- JSON backups intentionally do not contain original audio bytes.
- Duplicate detection only reports possible matches; it does not delete files.
- Restore merges supported app data after confirmation.

## Native completion and APK build
The Android APK workflow is configured to create a Capacitor Android project when absent,
generate native icons, sync the web assets, build a debug APK, and upload it as a workflow
artifact. This workflow has not been run from this environment, so no APK is claimed as built.
Native Media3 playback, MediaStore scanning and Android Auto are still pending implementation
and physical-device validation; an APK built from the current workflow is not evidence those
features are present.
