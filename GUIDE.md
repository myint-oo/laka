# How to draw a Laka icon

This guide is for anyone, person or AI agent, who needs an icon Laka doesn't have yet.
Follow it and your drawing will sit beside Laka's own and look like it was always there.

**First, look for one that exists.** `names` lists every drawing and `CATEGORIES` groups them.
Search by what the thing *is* (a `wallet`), not what you use it for ("accounts").
Only draw a new one when nothing fits.

## The rules, in short

1. A 48 × 48 grid. One line width. Round ends and corners.
2. Two fills only: soft (`f`) and solid (`k`). Never a colour.
3. Big simple shapes, at most three things, with a line's width of space between them.
4. It is built from named parts, and the parts move the way the real thing does.
5. It rests exactly as it is drawn, and plays only while pointed at.

## Drawing

**Canvas.** `viewBox="0 0 48 48"`. Keep the ink between about 5 and 43 on both axes, so nothing
touches the edge and nothing is clipped while it moves.

**Lines.** Laka sets the stroke for you: width 2, round caps, round joins. Do not write
`stroke`, `stroke-width`, `fill` or `style` on anything. A drawing that sets its own colour or
width can't be restyled by the app using it.

**Fills.** Two classes, nothing else:

| Class | What it gives | Use it for |
|---|---|---|
| `f` | the colour at 22%, with the outline kept | the body of the thing |
| `k` | solid colour, no outline | small details: dots, buttons, a chip, a keyhole |

No gradients, no shadows, no opacity tricks, no second colour.

**Shape.**
- Draw the simplest version people recognise at a glance. A lock is a body and a shackle.
- Round the corners: `rx` between 2 and 4.5.
- At most three objects in one drawing. One is better.
- Leave at least 2.5 (a little more than a line's width) of clear space between any two lines that aren't joined.
  Closer than that and they melt together at small sizes.
- Small solid details are circles of radius 1.3 to 2.4.
- Don't write text or digits. Suggest them with short lines.

**It must read at 24 pixels.** That is half the grid: a line of 2 becomes 1 pixel. If a detail
vanishes or turns to mud at 24, remove it.

## Structure

A drawing is the *inside* of an SVG, with no `<svg>` tag. Group each part that moves and give
the group a short class:

```html
<g class="lid"><path class="f" d="M11 22a13 6 0 0 1 26 0z"/><path d="M11 22h26"/></g>
<path class="f" d="M10 25h28v9a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7z"/>
```

- Class names are short and say what the part is: `lid`, `hand`, `pen`, `w` (wheel), `l1` `l2` `l3` (lines).
- **Never put a `transform` attribute on a part that is animated.** The animation replaces it.
  If a part needs a fixed shift, wrap its contents: `<g class="leaf"><g transform="translate(2 0)">…</g></g>`.
- **Never use `rotate()` in a `transform` attribute.** Laka turns everything around its own centre,
  so a rotation lands somewhere else when measured. Work the rotation into the coordinates.
- A line that gets *written* (a signature, a tick, a row of text) needs `pathLength="1"` on its path.
- Draw things in the order they overlap: what's behind comes first.

## Motion

Motion lives in `laka.src.css`, never in the drawing.

**What should move.** One main act and up to two small accents. Ask what the thing does in real
life and show that: a bell rings, a stamp comes down, a clock's hand goes round, steam rises.
If it does nothing in real life (a folder, a shield), give it one small sign of life: a sheet
peeks out, a tick is drawn. Never spin, bounce or pulse something just because you can.

**Start and end at rest.** The `0%` and `100%` frames must be the drawing as drawn (or loop
seamlessly, like a wheel). The icon then starts and stops without a jump.

**Keep it small.**

| | Use |
|---|---|
| Loop length | 0.5s to 2.4s. Fast for small busy things (wheels, a ringing phone), slow for calm ones |
| Distance | 1.5 to 6 units on the 48 grid |
| Turn | up to 15°, unless it is a full spin |
| Grow or shrink | between 0.85 and 1.15 |
| Easing | `ease-in-out` for anything alive or hand-moved; `linear` for wheels, clocks and roads; `steps()` for ticking |
| Several parts | stagger them 0.12s to 0.35s apart, in the order a person would do them |

**How to write it.** Every rule starts with `@P`, which means "this drawing, or the row, link or
button it sits in, is pointed at":

```css
/* bell: rings */
@keyframes laka-ring { 0%, 100% { transform: rotate(0); } 15% { transform: rotate(13deg); } 35% { transform: rotate(-11deg); } 55% { transform: rotate(8deg); } 75% { transform: rotate(-5deg); } }
@P svg[data-laka='bell'] .bl { transform-origin: 50% 0%; animation: laka-ring 1.2s ease-in-out infinite; }
```

- Start each drawing's block with a comment: its name and what it does, in plain words.
- `transform-origin` is in percent of the part's own box: `50% 0%` is its top middle, `50% 100%` its foot.
- Only animate `transform`, `opacity` and `stroke-dashoffset`. They are smooth everywhere.
- New keyframes are named `laka-<what-it-does>`.
- Reuse the shared ones before writing your own:

| Keyframes | What it does |
|---|---|
| `laka-bob` | a small lift and settle |
| `laka-spin` | a full turn |
| `laka-shake` | a quick rattle, ±5° |
| `laka-pulse` | swells a little |
| `laka-rise` | floats up and fades (steam, bubbles) |
| `laka-blink` | on, off |
| `laka-fade` | dims and returns |
| `laka-grow` | grows up from its foot (bars) |
| `laka-ink` | a line is written (needs `pathLength="1"` and `stroke-dasharray: 1`) |
| `laka-write` | a pen scribbling |
| `laka-swing-top` | hangs and swings from its top |
| `laka-road` | a dashed line rushing past |

People who ask their device for less motion get still drawings. That is already handled; don't undo it.

## Names and labels

- **Name:** lowercase, hyphens, the thing itself: `stopwatch`, `id-badge`. Not its use in one app.
- **Label:** one or two plain words a person would search for: `Timer`, `ID badge`.
- Put it in the group where someone would look for it.

## Adding it to Laka

1. `icons.ts`: add `name: { label: '…', svg: \`…\` }`.
2. `categories.ts`: add the name to one group.
3. `laka.src.css`: add its motion.
4. Run, from Laka's folder:
   - `node scripts/build-css.mjs`
   - `node --experimental-strip-types scripts/offsets.mjs` (centres it)
   - `node scripts/check.mjs` (must print `ok`)
5. **Look at it.** `node --experimental-strip-types scripts/gallery.mjs out.html`, then open the page.
   Check it still and playing, at 24, 48 and 112 pixels, on a light and a dark background,
   next to five drawings that already exist. If yours is the one you notice, it isn't done.

## Drawing one inside your own project

If you can't add to Laka itself, keep your drawings in your own file and follow every rule above.
Render them the same way Laka does, so they pick up the same look, colours and line width:

```html
<span class="laka" style="width:24px;height:24px">
  <svg viewBox="0 0 48 48" data-laka="my-thing">…the drawing…</svg>
</span>
```

For motion, write your own CSS with this in place of `@P`:

```css
:is(:is(.play, a, button, li):hover, :is(.play, a, button):focus-visible, .laka:hover, .laka.go) svg[data-laka='my-thing'] .part { … }
```

Give your names a prefix (`acme-ledger`) so they never clash with a drawing Laka adds later.
When a drawing proves useful, offer it to Laka.

## Before you call it done

- [ ] Nothing in the drawing sets a colour, a width or a style.
- [ ] Only `f` and `k` fills.
- [ ] Reads at 24 pixels; no two loose lines closer than 2.5.
- [ ] Moving parts are in named groups; no `transform` attribute on an animated part; no `rotate()` attributes.
- [ ] One main act, at most two accents, and it is what the real thing does.
- [ ] Rests exactly as drawn; the loop has no jump.
- [ ] Loop between 0.5s and 2.4s; moves no more than 6 units; turns no more than 15° (unless a spin).
- [ ] `check.mjs` prints `ok`, and you looked at it beside existing drawings.
