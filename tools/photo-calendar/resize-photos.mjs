// Makes web-sized copies of the originals in photos-original/ and writes them to photos/.
//
// - Long edge is limited to MAX_EDGE pixels (aspect ratio kept).
// - Rotation from the camera is applied to the pixels.
// - EXIF is kept, so build-photos.mjs can still read the date taken.
// - Raw files (.NEF, .CR2, ...) are skipped; export a JPG from them first.
//
// Run from the project root with: npm run photos

import { mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const originalsDir = join(here, "photos-original");
const photosDir = join(here, "..", "..", "public", "mymellovendar", "photos");

const MAX_EDGE = 2000;
const JPEG_QUALITY = 82;

const RESIZABLE = /\.(jpe?g|png|webp)$/i;
const RAW = /\.(nef|cr2|cr3|arw|dng|raw|orf|rw2)$/i;

mkdirSync(photosDir, { recursive: true });

let done = 0;
let savedBytes = 0;

for (const file of readdirSync(originalsDir).sort()) {
  const source = join(originalsDir, file);
  if (!statSync(source).isFile() || RAW.test(file)) continue;

  if (RESIZABLE.test(file)) {
    const target = join(photosDir, file);
    const pipeline = sharp(source, { failOn: "none" })
      .rotate()
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
      .withMetadata();

    const ext = extname(file).toLowerCase();
    if (ext === ".png") await pipeline.png({ compressionLevel: 9 }).toFile(target);
    else if (ext === ".webp") await pipeline.webp({ quality: JPEG_QUALITY }).toFile(target);
    else await pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toFile(target);

    savedBytes += statSync(source).size - statSync(target).size;
    done++;
  }
}

const saved = (savedBytes / 1024 / 1024).toFixed(1);
console.log(`Resized ${done} image(s) into photos/ (${saved} MB smaller than the originals).`);
