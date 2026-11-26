# The Christmas Village — one-pager

Event page for The Christmas Village (Ikaze PCO, Mövenpick Hotel Kigali, December 2026),
with a 3D intro: a decorated tree, a present you open, and a camera dive into the box
that hands off to the page.

## Run it

```
npm install
npm run dev       # http://localhost:5173
npm run build     # static files in dist/, upload anywhere
```

Add `?intro=off` to the URL to jump straight to the page while editing.

## Fill in the missing details

Everything that isn't decided yet lives in `src/config.js`: date, hours, ticket prices,
booking link, WhatsApp, email, phone and Instagram. Until a value is set, the page shows
"to be announced". Book buttons go to `bookingUrl`, or WhatsApp if there's no booking link.

## Add photos

Every photo slot is a `<figure class="arch" data-photo="...">` in `index.html`. Put images in
`public/photos/` and drop an `<img>` inside the figure:

```html
<figure class="arch" data-photo="sack-race">
  <img src="/photos/sack-race.jpg" alt="Kids racing in sacks on the lawn" loading="lazy">
</figure>
```

Slots: `ring-toss`, `video-games`, `bouncy-castle`, `pop-a-shot`, `sack-race`,
`soap-football`, `trampoline`, `face-painting`, `lounge`. The hero has an animated bell instead of a photo. Every slot currently holds a free stock photo (Pexels / CC0, sources in `public/photos/CREDITS.md`); swap in your own event photos when you have them. Portrait photos (4:5 or 3:4) fit best.

## Music

`public/audio/silent-night.mp3`: "Silent Night" by Kevin MacLeod (incompetech.com), CC BY 4.0.
The credit is required and is printed in the footer (`src/audio.js`). To swap the track,
replace the file and update `MUSIC.credit` in the same file.

## How the intro behaves

- It is skipped for visitors with reduced motion turned on, for browsers without WebGL2,
  for links that point at a section (`/#tickets`), and for the rest of a browsing session
  once someone has seen it.
- "Skip intro" and the Esc key work at any point.
- Music only starts when someone picks "Come in with music" (browsers block sound
  before a click). The note button in the header turns it on or off, and the choice is remembered.
- On phones there's no bloom and no shadows, and the pixel ratio is capped.
- The tree and presents are built in code (`src/intro/`), so there are no model files
  to download.

## Village map

The "Find your way around" map is the aerial photo in `public/image/`. The page loads
`aerial-1200` / `aerial-2000` (WebP with JPEG fallback), resized from `aerial view.png`.
The original PNG is 20 MB and is not used by the page, so it can stay out of the upload.
Each pin is a `<button class="pin">` in `index.html` with its position set as
`--x` / `--y` percentages of the photo. Nudge those numbers to move a pin.
