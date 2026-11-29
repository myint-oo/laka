# Laka

Hand-drawn icons that move the way the thing does. Coffee steams, the pot's lid rattles,
the car drives off with its wheels turning. Point at one and it plays.

**Laka** is *la* (လ), moon, and *ka* (က), to dance. Named for Moon.

> Not published yet. This repo is being prepared; the npm package and the website come later.

## Use it

Every drawing is a small SVG plus a shared stylesheet. No images, no GIFs, no JavaScript needed to move.

**Any project:**

```js
import { svg } from 'laka';
import 'laka/laka.css';

el.innerHTML = `<span class="laka" style="width:32px;height:32px">${svg('coffee')}</span>`;
```

**Svelte:**

```svelte
<script>
  import { Laka } from 'laka';
  import 'laka/laka.css';
</script>

<Laka name="coffee" size={32} />
```

### When it plays

A drawing plays while you point at it, or at the link, button or list row it sits in
(or anything with the class `play`). Add the class `go` (or `go` on the component) to play it now.
People who ask for less motion get still drawings.

### Restyle it

Set these on the drawing, any parent, or the whole page:

| Variable | Default | What it changes |
|---|---|---|
| `--laka-color` | the text colour | lines and solid parts |
| `--laka-stroke` | `2.6` | line thickness (on a 48 grid) |
| `--laka-fill` | the colour at 22% | the soft fill |

## What's in it

| File | What it is |
|---|---|
| `icons.ts` | the drawings: name → `{ label, svg }` |
| `laka.src.css` → `laka.css` | the motion (edit the source, then build) |
| `offsets.ts` | nudges that sit each drawing in the middle (generated) |
| `svg.ts`, `Laka.svelte`, `index.ts` | ways to draw one |
| `app.ts`, `routes/` | Laka's own page on madebymo (not part of the library) |

## Scripts

Run from this folder:

- `node scripts/build-css.mjs`: build `laka.css` after editing `laka.src.css`
- `node --experimental-strip-types scripts/offsets.mjs`: re-centre after changing a drawing
- `node --experimental-strip-types scripts/gallery.mjs out.html`: a page of every drawing
- `node scripts/check.mjs`: labels, motion and the built CSS are all right (runs on every push)

## Licence

MIT.
