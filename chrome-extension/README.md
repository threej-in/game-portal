# Threej Games Chrome Extension

This Manifest V3 extension shows the live catalog from `https://threej.in` and opens selected games directly.

The website links to the published [Chrome Web Store listing](https://chromewebstore.google.com/detail/threejin-games/anafiijfnamhiiggkgojepibhclcmjpm). `NEXT_PUBLIC_CHROME_EXTENSION_URL` can override that URL when needed.

## Features

- Live searchable game catalog
- Category filtering
- Locally saved favorites and recent games
- Random game launcher
- Family-safe catalog with all age-rated games excluded
- Cached catalog fallback when the API is temporarily unavailable
- No analytics, advertising, or remote code

## Load it in Chrome

1. Open `chrome://extensions`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select the folder:
   - `game-portal/chrome-extension`

## How it works

- Popup fetches `https://threej.in/api/games`
- Preferences and a fallback catalog are stored with `chrome.storage.local`
- Clicking a game opens:
  - `https://threej.in/play/<slug>`

## Files

- `manifest.json`
- `popup.html`
- `popup.css`
- `popup.js`
- `PRIVACY_POLICY.md`
- `STORE_LISTING.md`

## Web Store package

Create the upload ZIP from this folder only. Do not zip the whole project root.

From PowerShell in the project root:

```powershell
Compress-Archive -Path chrome-extension\manifest.json,chrome-extension\popup.html,chrome-extension\popup.css,chrome-extension\popup.js,chrome-extension\icons -DestinationPath threej-games-extension-v1.1.1.zip -Force
```
