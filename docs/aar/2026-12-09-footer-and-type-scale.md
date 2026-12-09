# After action record: footer and type scale

Date: December 9, 2026

## What was asked

1. Remove the University of Michigan prototype line from the footer.
2. Make the footer colophon text smaller.
3. Base the site's type on the type rules of a real design system.

## What was done

- Removed the prototype line from all six languages.
- Moved every type size in `style.css` onto the U.S. Web Design System (USWDS) theme type scale: 3xs 12px, 2xs 14px, xs 16px, sm 17px, md 18px, lg 24px, xl 32px, 2xl 40px, 3xl 56px. Each role (display, h1, h2, h3, lede, body, UI, small, fine print) points to one step, and nothing in the stylesheet sets a size outside the scale.
- Headings follow the USWDS defaults: h1 at 2xl, h2 at xl, h3 at lg. The home page title uses 3xl as the display size on wide screens.
- Line heights use USWDS tokens: 1.2 for headings, 1.5 for ledes, 1.62 for body text. Paragraphs are capped at the USWDS 68ex measure.
- Footer credits are now 12px (3xs) in a light blue gray with 8.8:1 contrast on the navy. Footer links are 14px (2xs).
- Lined up the footer's left edge with the page content.

## Open items

- Same as the previous AAR: translation review, placing four photos, municipal approval.
