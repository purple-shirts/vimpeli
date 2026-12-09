# After action record: clean rebuild and six languages

Date: December 9, 2026

## What was asked

1. Rebuild the Visit Vimpeli prototype as plain HTML, CSS, and JavaScript that municipal staff can maintain without a build step.
2. Remove the slop from the original, then improve clarity.
3. Bring all copy in line with the 18F Content Guide, with plainlanguage.gov as the fallback.
4. Add German, French, Japanese, Swedish, and Finnish versions, with a small language menu in the top right corner.
5. Add six new photos with their credits.

## What was done

- Replaced 2,900 lines of layered CSS with one commented stylesheet. Colors, type sizes, and spacing are variables at the top.
- Moved all content out of JavaScript and into the HTML. `script.js` now only adds behavior: route tabs, the town walk, and closing the language menu.
- `basemap.js` swaps in a live OpenStreetMap map when Leaflet loads. The drawn SVG map stays as the fallback. One SVG now serves all three routes, highlighted with CSS.
- Removed: cream background, glow shadows, low contrast gray text, text under 14px, arrow glyphs on links, eyebrow labels, item numbering, photo captions, nested cards, the decorative compass, the italic accent, duplicate headings, repeated disclaimers, "Back to top", and a duplicate footer link.
- Added a real `h1` to Getting here and made the route tabs proper ARIA tabs with arrow key support.
- Copy pass against the 18F Content Guide: sentence case headings with no trailing periods, serial commas, no slashes or symbols, units spelled out, American spelling per AP, short action phrases for link text, active voice, "1 of 6" counters.
- Built Finnish (`fi/`), Swedish (`sv/`), German (`de/`), French (`fr/`), and Japanese (`ja/`) copies of all three pages, with `hreflang` links. The town walk reads its labels from `data-` attributes, and the live map reads place names from the page, so nothing language specific lives in JavaScript.
- Language menu: a `<details>` dropdown in the header showing EN, FI, SE, DE, FR, JP, with each language's own name in the list.
- New photos: the winter red house (Raimo Lantelankallio) on the home page and the sunset road (Jaakko Kemppainen) on Getting here. Four more are in `assets/` and not yet placed: `winter-cabin.webp`, `fells-dusk.webp`, `winter-village.webp`, `red-house-summer.webp`.
- Photo and map credits are in the footer of every page.

## Checks

- Impeccable detector: 24 findings on the first pass, 0 after fixes.
- Every page in every language renders at 390px with no sideways scrolling and no script errors.
- Route tabs, town walk counters, and the language menu tested in a headless browser.

## Open items

- Native speakers should review the five translations before launch, Finnish first.
- Decide where the four unplaced photos go.
- The municipality must approve content and credits before launch.
