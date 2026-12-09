# Visit Vimpeli website

Plain HTML, CSS, and JavaScript. There is no build step. Open any `.html` file in a text editor, change it, save it, and upload it.

## Files

| File or folder | What it holds |
|---|---|
| `index.html`, `what-to-do.html`, `getting-here.html` | English pages |
| `fi/`, `sv/`, `de/`, `fr/`, `ja/` | The same three pages in Finnish, Swedish, German, French, and Japanese |
| `style.css` | All colors, fonts, and layout. Colors and sizes are at the top. |
| `script.js` | The route tabs, the town walk, and the language menu |
| `basemap.js` | The live map on Getting here. If it cannot load, the drawn map stays. |
| `assets/` | Photos. Every language uses the same photos. |

## Changing text

Each language has its own copy of each page. When you change text in one language, make the same change in the other five folders.

The town walk on What to do reads its labels from the page. To change them, edit the `data-found`, `data-mark`, and `data-marked` attributes on `<div class="town" id="town">`. In `data-found`, keep `{n}` and `{total}`; the page fills in the numbers.

To add or change a place in the town walk, edit the buttons in `<ol class="town-places">`. Each button holds the place name, a short title (`data-title`), a sentence (`data-text`), and its position on the drawing (`data-x`, `data-y`).

## Adding a photo

Save it in `assets/` as a `.webp` file no wider than 1,800 pixels. Add the photographer to the credits line in the footer of every page.

## Adding a language

Copy one of the language folders, rename it with the two-letter language code, and translate the text. Then add the new language to the language menu (`<details class="lang-menu">`) and the `hreflang` links at the top of every page.
