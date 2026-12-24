# Privacy Policy for Threej.in Games

Last updated: 2026-12-24

## Overview

Threej.in Games is a Chrome extension that displays the game catalog from `https://threej.in` and opens selected games in a new browser tab.

## Data collection

This extension does not collect, transmit, sell, or share personal data.

## Data usage

The extension makes a read-only request to:

- `https://threej.in/api/games`

This request is used only to fetch the current game list, titles, images, and play links for display in the popup.

## Local storage

The extension uses `chrome.storage.local` on the user's device to store:

- Saved game identifiers
- Recently opened game identifiers
- Whether the user chose to show games marked 18+
- A cached copy of the public game catalog and its cache time

This information is not transmitted to Threej.in or any third party. Users can remove it by clearing the extension's data or uninstalling the extension.

## Third-party services

The extension loads catalog data and cover images from `https://threej.in`.
When a user clicks a game, the extension opens the selected game on `https://threej.in`.

## Permissions justification

- `host_permissions` for `https://threej.in/*`
  - Required so the extension can fetch the live game catalog and display game cover images from the website.
- `storage`
  - Required to keep favorites, recent games, the adult-content preference, and the fallback catalog locally on the user's device.

## Contact

Website: `https://threej.in`
