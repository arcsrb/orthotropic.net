import { readdirSync } from "node:fs";

// Groups the photos in src/gallery by year folder, newest year first, each in
// file name order. The file name is the caption, without its leading numbers:
// "2027/02 Loch at dusk.jpg" reads "Loch at dusk" under 2027.
// Names straight from a camera, such as IMG_1234.jpg, get no caption.
const gallery = new URL("../gallery/", import.meta.url);
const photo = /\.(jpe?g|png|webp|avif|tiff?)$/i;
const camera = /^(img|dsc[fn]?|dji|gopr|pxl|mvimg|photo|image|screenshot|p\d)?[\s_~()-]*[\d\s_~().:-]*$/i;
const byName = (a, b) => a.localeCompare(b, "en", { numeric: true });

function caption(file) {
  const name = file.replace(/\.[^.]+$/, "");
  if (camera.test(name)) return "";
  const words = name.replace(/^(\d+[\s._-]+)+/, "").trim();
  // Hyphens only stand for spaces when the name has no spaces or underscores.
  return /[\s_]/.test(words) ? words.replace(/_+/g, " ").trim() : words.replace(/-+/g, " ").trim();
}

function list(folder) {
  const path = folder ? encodeURIComponent(folder) + "/" : "";
  const photos = readdirSync(new URL(path, gallery))
    .filter((file) => photo.test(file))
    .sort(byName)
    .map((file) => ({ src: "/gallery/" + path + encodeURIComponent(file), caption: caption(file) }));
  return { year: folder || "Undated", photos };
}

export default function () {
  let entries = [];
  try {
    entries = readdirSync(gallery, { withFileTypes: true });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const years = entries.filter((e) => e.isDirectory()).map((e) => e.name).sort(byName).reverse();
  // Photos left outside a year folder still show, at the end.
  if (entries.length) years.push("");
  return years.map(list).filter((group) => group.photos.length);
}
