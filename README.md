# Catify

Catify is a Firefox developer extension that swaps every `<img>`, `<source>`, and background image on the page with a random cat picture, keeping the replacement alive via a mutation observer so new content stays feline.

## Installation (developer workflow)
1. In Firefox, open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select this repository’s `manifest.json`.
3. The extension immediately activates and will continue replacing visuals until you disable or unload it.

Because Catify is a dev extension, it must be reloaded from `about:debugging` after restarting Firefox.

## How it works
- A content script runs on all tabs (`<all_urls>` match) and immediately replaces images by rewriting `src`, `srcset`, and inline background images with URLs from a short cat pool.
- A mutation observer watches for new nodes and attribute changes so dynamically loaded content is catified as soon as it appears.
- Data attributes prevent repeated replacements and background styling is forced to `cover`/`center` to keep the cat visible.

You can update `content/catify.js` to expand the cat pool or tweak replacement behavior.
