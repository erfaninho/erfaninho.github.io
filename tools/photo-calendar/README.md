# Photo calendar tools

The calendar itself lives in `public/mymellovendar/`. Vite copies that folder
into the build, so the calendar is served at:

- Local: <http://localhost:3000/mymellovendar>
- GitHub Pages: <https://erfaninho.github.io/mymellovendar>

This folder holds the scripts that prepare its photos.

## Files

| Path | Purpose |
| --- | --- |
| `photos-original/` | Your full-size originals. Git-ignored, never published. |
| `resize-photos.mjs` | Makes web-sized copies of the originals in `public/mymellovendar/photos/` |
| `build-photos.mjs` | Reads the dates and writes `public/mymellovendar/photos.js` |
| `notes.json` | Optional quotes, captions, and dates, per filename |

## Add photos

1. Put the new JPG files in `public/mymellovendar/photos/` and name them by date,
   for example `7-apr-1.jpg`, `1-sept-3.jpg` or `2026-04-07-beach.jpg`. Several
   photos on one day form an album.
2. Or put full-size originals in `photos-original/`. They are resized into
   `photos/` in the next step.
3. From the project root, run:

   ```powershell
   npm run photos
   ```

   It lists any file it couldn't place, with the reason.

Each photo's date is taken from the first of these that is available:

1. a `date` in `notes.json`
2. the date in the filename (`YYYY-MM-DD`, or `D-mon-N`, with no year needed)
3. the camera's "date taken" stored in the JPG
4. a creation date that ffprobe (part of ffmpeg) finds in the file

Raw files (`.NEF`, `.CR2`, `.ARW`, …) can't be shown in a browser. Export a JPG
from them first.

## Add quotes, captions, or dates

Create `notes.json` in this folder. Keys are the exact filenames:

```json
{
  "7-apr-1.jpg": {
    "quote": "Your words here",
    "caption": "Morning walk"
  },
  "_DSC0219.JPG": {
    "date": "2025-11-10",
    "alt": "A short description for screen readers"
  }
}
```

- `quote`: shown under the photo in the viewer.
- `caption`: small text over the bottom of the photo.
- `alt`: a description for screen readers.
- `date`: `YYYY-MM-DD`. Use it when a photo's date is missing or wrong.
- `focus`: which part of the photo stays in the square thumbnail, as CSS `object-position`, for example `"50% 0%"` (top) or `"50% 60%"` (lower). The default is `"50% 30%"`, which keeps most faces in view. Use it when a face is cut off.

Run `npm run photos` again after editing `notes.json`.

## Publish

Run `npm run build` (or `npm run photos` first for new photos). Then publish the
`dist/` folder the same way you publish the rest of the site. The calendar is in
`dist/mymellovendar/`.

## Privacy

The calendar is not linked from the site, and its page asks search engines not
to index it. Anyone who has the address can still open it, and the photos and
the git history of this repository are public if the repository is public.
