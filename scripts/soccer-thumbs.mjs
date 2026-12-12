/* eslint-disable no-console */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { SOCCER_THUMB_WIDTH, thumbPathFor } from "../src/utils/soccerThumb.mjs";

const BLOG_DIR = "src/data/blog";
const PUBLIC_DIR = "public";

const frontmatterOf = (text) => text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";

const fieldOf = (frontmatter, key) =>
  frontmatter
    .match(new RegExp(`^${key}:\\s*(.+?)\\s*$`, "m"))?.[1]
    .replace(/^(["'])(.*)\1$/, "$2");

const loadSharp = async () => {
  try {
    return (await import("sharp")).default;
  } catch (error) {
    console.warn(`soccer-thumbs: sharp unavailable, skipped: ${error.message}`);
    return null;
  }
};

const sharp = await loadSharp();
if (sharp) {
  const entries = await readdir(BLOG_DIR, { recursive: true });
  let made = 0;

  for (const file of entries.filter((f) => f.endsWith(".md"))) {
    const frontmatter = frontmatterOf(
      await readFile(path.join(BLOG_DIR, file), "utf8"),
    );
    const hero = fieldOf(frontmatter, "heroImage");
    if (fieldOf(frontmatter, "postType") !== "soccer" || !hero) continue;

    try {
      await sharp(path.join(PUBLIC_DIR, hero))
        .resize({ width: SOCCER_THUMB_WIDTH, withoutEnlargement: true })
        .webp({ quality: 72 })
        .toFile(path.join(PUBLIC_DIR, thumbPathFor(hero)));
      made += 1;
    } catch (error) {
      console.warn(`soccer-thumbs: skipped ${hero}: ${error.message}`);
    }
  }

  console.log(`soccer-thumbs: ${made} thumbnail(s) written`);
}
