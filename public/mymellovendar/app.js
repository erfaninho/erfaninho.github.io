import { photos } from "./photos.js";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// February has 29 days so a leap day can hold photos.
const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const calendar = document.getElementById("calendar");
const viewer = document.getElementById("viewer");
const viewerTitle = document.getElementById("viewer-title");
const viewerCount = document.getElementById("viewer-count");
const viewerImg = document.getElementById("viewer-img");
const viewerCaption = document.getElementById("viewer-caption");
const viewerQuote = document.getElementById("viewer-quote");
const viewerPrev = document.getElementById("viewer-prev");
const viewerNext = document.getElementById("viewer-next");
const viewerThumbs = document.getElementById("viewer-thumbs");

const byDate = groupByDate(photos);

// The album currently open in the viewer.
let album = { title: "", items: [], index: 0 };

render();
bindViewer();

function groupByDate(list) {
  const map = new Map();
  for (const photo of list) {
    const key = dateKey(photo.month, photo.day);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(photo);
  }
  return map;
}

function dateKey(month, day) {
  return `${month}-${day}`;
}

function countInMonth(month) {
  return photos.filter((photo) => photo.month === month).length;
}

/* ---------- Calendar grid ---------- */

function render() {
  const fragment = document.createDocumentFragment();

  MONTHS.forEach((name, index) => {
    const month = index + 1;
    const section = document.createElement("section");
    section.className = "month";

    const header = document.createElement("header");
    header.className = "month-head";

    const heading = document.createElement("h2");
    heading.textContent = name;

    const total = countInMonth(month);
    const meta = document.createElement("span");
    meta.className = "month-meta";
    meta.textContent = total ? `${total} ${total === 1 ? "photo" : "photos"}` : "";

    header.append(heading, meta);

    const grid = document.createElement("div");
    grid.className = "days";
    for (let day = 1; day <= DAYS_IN_MONTH[index]; day++) {
      grid.append(createDay(month, day));
    }

    section.append(header, grid);
    fragment.append(section);
  });

  calendar.replaceChildren(fragment);
}

function createDay(month, day) {
  const key = dateKey(month, day);
  const entries = byDate.get(key) ?? [];
  const label = `${MONTHS[month - 1]} ${day}`;

  const cell = document.createElement("button");
  cell.type = "button";
  cell.className = "day";

  if (entries.length === 0) {
    cell.classList.add("empty");
    cell.disabled = true;
    cell.setAttribute("aria-label", label);
  } else {
    const countText = entries.length > 1 ? `, album of ${entries.length} photos` : ", photo";
    cell.setAttribute("aria-label", `${label}${countText}, open`);
    cell.addEventListener("click", () => openAlbum(label, entries));
  }

  paint(cell, day, entries);
  return cell;
}

function paint(cell, day, entries) {
  cell.classList.toggle("album", entries.length > 1);

  const children = [];

  if (entries.length > 0) {
    cell.classList.add("revealed");
    const img = document.createElement("img");
    img.src = entries[0].image;
    img.alt = "";
    img.loading = "lazy";
    if (entries[0].focus) img.style.objectPosition = entries[0].focus;
    children.push(img);
  }

  const number = document.createElement("span");
  number.className = "num";
  number.textContent = String(day);
  children.push(number);

  if (entries.length > 1) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = String(entries.length);
    badge.setAttribute("aria-hidden", "true");
    children.push(badge);
  }

  cell.replaceChildren(...children);
}

/* ---------- Album viewer ---------- */

function openAlbum(title, items) {
  album = { title, items, index: 0 };
  viewerTitle.textContent = title;
  buildThumbs();
  showSlide(0);
  viewer.showModal();
}

function showSlide(index) {
  const total = album.items.length;
  album.index = (index + total) % total;
  const photo = album.items[album.index];
  const multi = total > 1;

  viewerImg.src = photo.image;
  viewerImg.alt = photo.alt ?? photo.caption ?? album.title;

  viewerCaption.textContent = photo.caption ?? "";
  viewerCaption.hidden = !photo.caption;

  viewerQuote.textContent = photo.quote ?? "";
  viewerQuote.hidden = !photo.quote;

  viewerCount.textContent = multi ? `${album.index + 1} of ${total}` : "";
  viewerPrev.hidden = !multi;
  viewerNext.hidden = !multi;
  viewerThumbs.hidden = !multi;

  for (const [i, thumb] of [...viewerThumbs.children].entries()) {
    thumb.setAttribute("aria-current", i === album.index ? "true" : "false");
  }
  const active = viewerThumbs.children[album.index];
  active?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
}

function buildThumbs() {
  const buttons = album.items.map((photo, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "thumb";
    button.setAttribute("aria-label", `Photo ${i + 1}`);
    const img = document.createElement("img");
    img.src = photo.image;
    img.alt = "";
    img.loading = "lazy";
    if (photo.focus) img.style.objectPosition = photo.focus;
    button.append(img);
    button.addEventListener("click", () => showSlide(i));
    return button;
  });
  viewerThumbs.replaceChildren(...buttons);
}

function bindViewer() {
  viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
  viewerPrev.addEventListener("click", () => showSlide(album.index - 1));
  viewerNext.addEventListener("click", () => showSlide(album.index + 1));

  viewer.addEventListener("click", (event) => {
    // A click directly on the dialog (not its content) is a click on the backdrop.
    if (event.target === viewer) viewer.close();
  });

  viewer.addEventListener("keydown", (event) => {
    if (album.items.length < 2) return;
    if (event.key === "ArrowLeft") showSlide(album.index - 1);
    if (event.key === "ArrowRight") showSlide(album.index + 1);
  });
}
