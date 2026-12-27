# Imago Methods style guide (draft 3, 13 December 2026)

This guide covers the website, the app, social posts, video covers and email. It builds on Ashli's PDF "Colour palettes". Everything public says **Imago Methods**, in full, never "Imago" alone and no longer "My Image" (changed 27 December 2026).

Visual version: https://claude.ai/artifact/HAhpGuiXts6zm3FCKMxsVx

## 1. The principle
Ashli's photographs are black and white, and they carry the brand. Colour belongs to the page around them, never to the photos.
- About 90% of every screen is neutral: soft white or black, surface and text. **Never blue.**
- **Burgundy is the one colour.** Use it for the main action (one button per screen), links and thin rules.
- There is no second accent. Turquoise is left out, because it reads as blue next to her photos.

## 2. Palette: black, soft white and burgundy (Ashli's choice, 13 December 2026)
This is her Option 3 ("Black, burgundy and bright turquoise") without the turquoise.

### Light mode
| Role | Hex | Use |
|---|---|---|
| Soft white | `#F4F2EF` | page background |
| Surface | `#E7E4DF` | boxes, panels, cards |
| Text | `#1A1A1A` | text, logo, icons |
| Secondary text | `#5C5A57` | captions, notes |
| Line | `#DAD6D0` | dividers only |
| Burgundy | `#7B1E2B` | button fill with white text, links, thin rules, focus ring |
| Black | `#000000` | behind the weekly photo, in both modes. Pure black, the same as the black in her photos, so the frame never looks grey next to them |

### Dark mode
| Role | Hex | Use |
|---|---|---|
| Black | `#000000` | page background |
| Surface | `#1E1E1E` | boxes, panels, cards |
| Soft white | `#F4F2EF` | text, logo, icons |
| Secondary text | `#A8A5A0` | captions, notes |
| Line / rules | `#2E2D2B` / `#6B6863` | dividers, current page |
| Burgundy | `#7B1E2B` | button fill with white text and a rose edge |
| Rose *(added)* | `#D4848F` | links and focus ring, because burgundy text on black is unreadable |

History: Stone and sage with Night practice came first. Ashli felt its blue-black was wrong with her photos, so the dark tones became warm charcoal. She then chose burgundy.

## 3. Contrast checks (WCAG 2.1, 4.5:1 needed for normal text)
| Pair | Ratio | OK? |
|---|---|---|
| Text on soft white | 15.6 | yes |
| Secondary text on soft white | 6.2 | yes |
| White on burgundy (button) | 10.2 | yes |
| Burgundy links on soft white | 9.1 | yes |
| Soft white on black | 18.8 | yes |
| Secondary text on black | 8.6 | yes |
| Burgundy as text on black | 2.1 | **no**, so use rose `#D4848F` (7.5) |
| Turquoise on soft white | 1.5 | **no**, not used |

## 4. Type
- **Plain type is for reading, handwriting is for a few words that someone says or writes.** (27 December 2026, after Ashli found whole pages of handwriting tiring on a phone.)
- **Playwrite NZ**, a joined handwriting font, only for: the site name in the header, page titles, the question or prompt in each practice step, the visitor's own word, and Ashli's name as a signature. Use the plain version, not "Playwrite NZ Guides", which prints handwriting guide lines behind every word.
- **Newsreader** for everything else: paragraphs, section and card headings, menus, buttons, notes, forms, crisis and helpline numbers, credentials, references, the privacy policy, the footer, and the quote on the camera lens. Longer quotes by Ashli are in Newsreader italic with her name in handwriting below. Text inside images and logos is left as drawn.
- **The limit**: about 12 words and three lines of handwriting at a time, and one place per phone screen (a prompt and its answer count as one; the header does not count). Never for anything people tap, for facts, or for safety, privacy or consent.
- Playwrite NZ is set at weight 400. It has nothing heavier and no italic: never set it bold, italic, in capitals or with letter spacing. Newsreader is 400 for text and 500 for headings and buttons.
- Nothing goes below 16px. Running text on a phone is 18px with a line height of 1.6, in the full text colour; grey is for notes and short supporting lines.
- Form fields and outlined buttons use the `--field` colour, so their edges can be seen (at least 3:1 contrast).
- Both fonts are self-hosted, free (SIL OFL) and cover all five languages.
- Use sentence case, and always write "Therapeutic Photography" with capitals.

## 5. Photographs
- Keep them black and white. Never tint them, filter them or lay colour over them, and never put text on top of them.
- Never crop them. Show the whole image with generous margin on soft white or neutral black, never on blue-black. Wallpapers sit on black.
- One exception: the collage puzzle on About Me, where each photo is cut to a puzzle piece (CEQ, 24 December 2026).
- Credit her by name, and get model releases for any recognisable person.

## 6. Other digital uses
- **Social posts**: use 1080×1350. Place the whole photo on soft white or black, with at most one line in Playwrite NZ below it. No burgundy.
- **YouTube, Insight Timer and other covers**: put the photo on black, with a title of six words at most in soft white.
- **Email**: soft white background and one burgundy button with white text. Email apps cannot be relied on to load Playwrite NZ, so use Georgia and Arial.
- **App**: black by default for evening use, with soft white as the light mode.

## 7. Do and don't
**Do**
- Let the background dominate, at about 65% of any screen.
- Use one burgundy action per screen.
- Keep the "What it is not" list visible (not diagnosis, nobody interprets your photos, not a class, not therapy). This is a permanent rule.

**Don't**
- Don't use "Imago" alone, or the earlier name "My Image", anywhere public.
- Don't use blue or turquoise.
- Don't put burgundy text on black.
- Don't use gradients.
- Don't tint her photographs.
- Don't use burgundy for warnings or errors. Use plain words in the text colour.

## 7a. Ashli's drawings
Black line drawings, kept as originals in `brand/artwork/` (duplicates removed). Use them in one colour only, the text colour: the site shows them as masks, so they turn soft white in dark mode by themselves. Never fill them with burgundy or put them on a photo.
- Book logos: `logo-look-closer`, `logo-colour-what-you-feel` (on the Books page; Look Closer also on Home).
- Meditations: `moon-sleeper-lotus` (Books page and Home), `moon-sleeper`.
- Colouring and art: `lotus-pencil-heart`, `heart-palette`, `heart-sunflower`. Kids' books: `kids-magnifier-ladybird`.
- Imago Methods mark candidates: `butterfly-figure-solid`, `butterfly-figure-outline` (and `-2`), `lotus-figure`, `magnifier-butterfly`, `butterfly-ripple`.

## 8. Still open
1. Logo: Ashli sent her drawings (13 Dec, now in `brand/artwork/`). Candidates for the Imago Methods mark: butterfly figure solid, butterfly figure outline, lotus figure, butterfly in a magnifier. The ripple "i" was drawn for Imago Methods. Or use the name alone as a wordmark.
2. Spelling: the colouring book logo says "Color What You Feel"; the site says "Colour". Pick one.
