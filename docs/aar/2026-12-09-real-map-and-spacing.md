# After action record: real map and tighter spacing

Date: December 9, 2026

## What was asked

1. Replace the hand-drawn map on Getting here with a map people recognize as a real place.
2. Remove the Getting here link from the home page hero, since "Plan your journey" already covers it.
3. Tighten the space between sections across the site using a real spacing system.

## What was done

- The live site still loads the OpenStreetMap map through Leaflet. The route line is now dashed, since it shows direction and does not follow roads.
- Replaced the hand-drawn fallback with a map of western and southern Finland drawn from Natural Earth data (public domain): the real coastline, lakes, borders, highways, rail lines, and towns, in OpenStreetMap's colors. It shows wherever the live map cannot load, including the claude.ai preview. The renderer is a one-off tool kept outside the site; the output is a plain SVG in each `getting-here.html`.
- Map labels are translated in every language, including Swedish place names (Helsingfors, Tammerfors, Vasa, Åbo, Björneborg, Karleby) and the Gulf of Bothnia.
- Tried routing along Natural Earth roads. Its Finnish road layer only has the E roads, with no road 68 through Vimpeli, so road-following routes would have been wrong. Routes stay as dashed lines from each city to Vimpeli.
- Removed the Getting here link from the home hero in all six languages.
- Moved every gap, margin, and padding onto USWDS spacing units (8px grid, tokens `--space-05` to `--space-8` at the top of `style.css`). Space between sections dropped from 64 to 112px down to 40 to 64px, column gaps from 64px to 48px, and card rows from 48px to 32px. Feature photos are wider and shorter (16:10).
- Result: the home page is 15 percent shorter, What to do 12 percent shorter.

## Open items

- Same as before: translation review, placing four photos, municipal approval, and installing the Claude GitHub app on purple-shirts so these commits can be pushed.

## Follow-up: Vimpeli marker

- Replaced the red dot for Vimpeli with the house from the town walk (navy roof, red walls, white window), on both the Natural Earth map and the live OpenStreetMap map. The house has a white outline so it stands out from the map.
