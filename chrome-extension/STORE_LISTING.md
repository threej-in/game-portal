# Chrome Web Store Listing Draft

## Extension name

Threej Games

## Summary

Search, save, and launch browser games from Threej.in directly from Chrome.

## Description

Threej.in Games gives you a quick launcher for the browser games available on `threej.in`.

Features:

- Fetches the live game catalog from the website
- Searches titles, descriptions, and categories
- Filters games by category
- Saves favorites and recently played games locally
- Includes a random game launcher
- Excludes all games marked for adults from the extension catalog
- Uses a cached catalog if Threej.in is temporarily unavailable
- Opens the selected game directly in a new tab so play starts immediately

Single purpose:

- Help users browse and launch games hosted on `threej.in`

Permissions used:

- `https://threej.in/*`
  - Used only to fetch the live catalog and load cover images from the site
- `storage`
  - Used only for local favorites, recent games, and catalog cache

Privacy:

- The extension does not collect, transmit, share, or sell personal data
- Preferences remain in Chrome's local extension storage
- Privacy policy text is in `PRIVACY_POLICY.md`

## Suggested category

Fun

## Suggested screenshots

You still need to upload screenshots manually in the Web Store dashboard. Recommended captures:

1. Popup showing the All Games catalog and category filter
2. Popup showing a search result
3. Saved Games view with several favorites
4. A game page opened from the extension

## Suggested promotional text

Your Threej game library, one click away.

## Version 1.1.1 release notes

- Removed all adult-content entries, controls, preferences, and navigation paths from the extension
- The catalog API now excludes every game marked 18+
- Cached catalogs are filtered again inside the extension before display
- Removed links from the popup to the full website catalog

## Reviewer note

Version 1.1.1 addresses violation reference `Grey Lithium`. The extension no longer displays, retrieves, caches, or links to games marked 18+. There is no adult-content opt-in. The server API excludes those entries, and the updated extension uses a new safe-cache namespace so it cannot reuse the previous catalog cache.
