# The Swiss rebuild: distribution kit

Three-week promotion plan for the five-part series and its three companion
guides. The posts and guides are all published in the repository; this plan
spaces the promotion so the hub gets repeated visits instead of one burst.

Always send the main link to the hub (`/blog/series/the-swiss-rebuild`) and put
the individual part or guide in the first reply or comment. That keeps each
share pointed at the reading path.

## Schedule

| Date | Post | Hook | Asset | Destination |
|---|---|---|---|---|
| Wed 16 Dec | Hub + Part 1 | "I changed the homepage at 09:12. Five minutes later I reverted it." | `/images/blog/the-swiss-rebuild/home-hard-right-rail.jpg` and `home-hard-right-edge.jpg` | Hub, then part 1 in reply |
| Fri 18 Dec | Part 2 | "Five things were wrong by evening. Only one correction came from the design system." | `/images/blog/the-swiss-rebuild/home-after-monochrome.jpg` | Hub, then part 2 in reply |
| Sun 20 Dec | Guide: one-hue palette | "40% opacity looked quiet. It measured 2.50:1. 62% measured 4.81:1." | Contrast table from the guide, or `home-after-monochrome.jpg` | Guide |
| Tue 23 Dec | Part 3 | "The cover passed its brief and still failed the series." | `/images/blog/the-swiss-rebuild/favicon-candidates.png` or the cover `/images/series/the-swiss-rebuild.jpg` | Hub, then part 3 in reply |
| Thu 25 Dec | Guide: favicon | "Design at 128px. Judge at true 16px. Package six sizes into one .ico." | `/images/blog/the-swiss-rebuild-glyph/favicon-check.png` | Guide |
| Sat 27 Dec | Part 4 | "A glyph is a status display, not decoration." | `/images/blog/the-swiss-rebuild-glyph/nothing-thread.jpg` or `error-404.jpg` | Hub, then part 4 in reply |
| Mon 29 Dec | Guide: 3x5 dot-matrix | "M and N differ by one dot. At footer size, that is a bug." | `/images/blog/the-swiss-rebuild-glyph/glyph-n-final.jpg` | Guide |
| Wed 31 Dec | Part 5 | "The failures that outlasted the rebuild were at the joints, not in the rules." | `/images/blog/the-swiss-rebuild-glyph/footer-mobile.jpg` | Hub, then part 5 in reply |
| Tue 6 Jan | Recap | "Eight thousand words on rebuilding a portfolio in Swiss style, with every correction measured." | `/images/blog/the-swiss-rebuild-glyph/footer-full-width.jpg` | Hub |

## Draft copy

### Hub + Part 1

I rebuilt my portfolio on a Swiss design system in December. Then I wrote down
what actually happened: the reverts, the measurements, the images that passed
their brief and still failed.

Part 1 starts with a question: why did a minimal homepage still feel cluttered?

https://judeadeniji.github.io/blog/series/the-swiss-rebuild/

### Part 2

The rebuild shipped in one commit. By evening, five things were wrong.

Only one of the five corrections came from the doctrine. The other four came
from measuring and looking.

Part 2 of The Swiss rebuild:
https://judeadeniji.github.io/blog/the-swiss-rebuild-2-the-first-wrong-pass/

### Palette guide

A one-hue opacity palette is easy to get almost right.

The first pass used 40% ink for metadata. Composited on the light canvas it
measured 2.50:1. Raising it to 62% got to 4.81:1, which clears WCAG AA for 12px
text.

The token set, the compositing math, and the full contrast table:
https://judeadeniji.github.io/blog/one-hue-opacity-palette/

### Part 3

The series cover followed every instruction in its brief. It was a Renaissance
engraving, a scholar, an armillary sphere, books, a skull. The halftone was
clean. Every symbol was present.

It still failed, because none of those symbols had anything to do with the
series.

Part 3, on what job an image has to do:
https://judeadeniji.github.io/blog/the-swiss-rebuild-3-the-honest-image/

### Favicon guide

Six favicon candidates at 128px. At true 16px, some stopped working.

The winner is an F and a square period. The guide covers the candidate test, the
SVG mark, a six-size `.ico` packaged with Python's `struct`, and the three checks
that verify the file.

https://judeadeniji.github.io/blog/favicon-that-survives-16px/

### Part 4

The rule that kept a dot-matrix glyph layer from turning a strict Swiss site
into a noisy one: a glyph is a status display, not decoration.

That one sentence allowed the status bars, the error numerals, the footer
signature, and refused everything else.

Part 4 of The Swiss rebuild:
https://judeadeniji.github.io/blog/the-swiss-rebuild-4-the-glyph-layer/

### Dot-matrix guide

A 3x5 dot-matrix font is five rows of bits per character. The tricky part is
not drawing it. It is what happens at footer size, where an uppercase M and N
differ by one centre dot and turn into the same letter.

The bit table, CSS grid renderer, container-width scaling, and the N fix:
https://judeadeniji.github.io/blog/3x5-dot-matrix-font/

### Part 5

Every rule in a design system describes a component. The failures that
outlasted this rebuild were at the joints: a footer that stacked on mobile, a
menu that stayed open because the click landed on a span, an M that read as N,
and a heading tag nobody had styled.

Part 5, the last part:
https://judeadeniji.github.io/blog/the-swiss-rebuild-5-what-the-system-forgot/

### Recap

Eight thousand words on rebuilding a portfolio in Swiss style, with every claim
tied to a measurement: 29 files in the first commit, five corrections by
evening, 490 dots in the footer signature, and a 5,145-byte favicon packaged
from a 946-byte placeholder.

Read it in order:
https://judeadeniji.github.io/blog/series/the-swiss-rebuild/

## Measurement

- Set `PUBLIC_PLAUSIBLE_DOMAIN` in the deploy environment so the Plausible
  script renders. It is already wired in `Layout.astro`.
- Watch hub visits, part-to-part navigation, and outbound clicks to the Python
  or CSS snippets in the guides. The hub is the page that should accumulate
  authority.
- After each post, check that the URL is indexed in Search Console. The RSS feed
  is at `/rss.xml`; submit it once so feed readers can pick up new posts.
- Check the guides in Search Console separately. Search impressions on the
  guide queries (favicon 16px, one-hue palette contrast, 3x5 dot-matrix font)
  are the signal that the cluster is working.
- If a hub caption or image note needs changing, keep the note honest about
  the cover. The failed cover is part of the series argument.
