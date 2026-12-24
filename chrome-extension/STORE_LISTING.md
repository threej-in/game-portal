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
- Hides 18+ games until the user explicitly opts in
- Uses a cached catalog if Threej.in is temporarily unavailable
- Opens the selected game directly in a new tab so play starts immediately

Single purpose:

- Help users browse and launch games hosted on `threej.in`

Permissions used:

- `https://threej.in/*`
  - Used only to fetch the live catalog and load cover images from the site
- `storage`
  - Used only for local favorites, recent games, the adult-content preference, and catalog cache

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

## Version 1.1.0 release notes

- Added saved and recent game views
- Added category filtering and random play
- Added local catalog caching and improved error handling
- Added explicit opt-in for games marked 18+
- Refreshed the popup design and accessibility
