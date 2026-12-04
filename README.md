# ATLAS public website

Website-only repository for Team Touchdown’s ATLAS museum guide.

Published URL: https://emersonv32.github.io/atlas-website/

GitHub Pages publishes the root of `main`. Keep this URL unchanged so existing
business-card QR codes continue to work. Runtime software, credentials, device
configuration and model files do not belong in this repository.

## Editing

- `index.html`: content, team, contact information, film and sections.
- `styles.css`: responsive layout and reduced-motion rules.
- `main.js`: artwork gallery and optional reveal effects.
- `translations.js`: complete page-text dictionaries for English, French,
  Spanish, Italian, Chinese and Arabic. Keys are the original English strings;
  update every dictionary when changing site copy. `english-strings.json`
  is the corresponding source-key inventory.
- `media/`: selected project photographs, film, film frames and artwork images.

The film uses native controls and loads on request; there is no autoplay,
tracking, form backend, microphone or camera access, or third-party embed.
Email and phone links open the visitor’s chosen application.

## Media and content provenance — December 3, 2026

The project owner supplied the video `MmYc8hbW5mmdVrc0VWO6Tw.mp4`, reference
ZIP, artwork screenshots, public contact details, team names/roles and language
testing confirmation. Selected real photographs show the wearer, headset and
computing unit. The original video is preserved and explicitly presented as an
illustrated project film, not a live Q&A recording. Its poster and personalization
image are extracted frames. The new artwork images use the supplied screenshots.

Collège Bourget’s collaboration and financial support, and preliminary museum
and investor interest, are stated on the owner’s confirmation. No unnamed
institution is presented as a confirmed partner. The language list reflects the
team’s testing report; it is not an independent certification. Education is
clearly presented as a future direction.

## Photo and language update

The owner confirmed that their portrait should remain, with acne retouched.
The displayed portrait uses a subtly retouched sibling asset. The headset and
computing-unit images use AI-assisted neutral-background edits, with the actual
hardware retained as the reference. Original image assets remain available.
These are presentation photographs, not a technical diagram or evidence of a
new hardware revision. Additional visitor images were supplied by the owner
and cropped/resized for the site; no names or testimonials were inferred.

Both the header language selector and the six language buttons translate page
copy, image descriptions, navigation, metadata and dynamic artwork descriptions.
Arabic uses right-to-left layout. The selected language survives reload via
the optional `?lang=` query parameter. The base Pages URL is unchanged.
Video audio and text baked into photographs remain in their original language,
as stated beside the language controls. Translations are editorial drafts;
native-speaker review is recommended before formal institutional distribution.

Verified this update in the browser: all language controls, reload retention,
all four artworks in French, Arabic direction, desktop and narrow-screen
overflow, loaded visitor images, and absence of console errors. Local checks
also verify translation-key parity, media/anchor references and JavaScript
syntax. These website changes do not modify the ATLAS runtime or Jetson.

## Verification

Checked locally at desktop 1440px and mobile 390px/320px widths: no horizontal
overflow, all artwork selections, keyboard focus, contact destinations and film
summary. The film plays in the browser with duration 60 seconds, decoded video
and no media error; it starts paused. No browser console errors were observed.
JavaScript syntax, local media/anchor references, UTF-8 content and film checksum
were checked. Reduced-motion styling was inspected; no device-wide motion
setting was changed. A live Q&A recording can replace or complement the project
film when available.
