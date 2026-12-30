import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { after, test } from "node:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error" });
after(() => vite.close());
const load = (name) => vite.ssrLoadModule(`/registry/${name}.tsx`);
const files = await readdir(new URL("../registry/", import.meta.url));
const source = (file) => readFile(new URL(`../registry/${file}`, import.meta.url), "utf8");

test("removes vowel marks but keeps hamza and madda", async () => {
  const { stripMarks } = await load("marked-headline");
  assert.equal(stripMarks("الحَرَكَةُ"), "الحركة");
  assert.equal(stripMarks("تُغَيِّرُ"), "تغير");
  assert.equal(stripMarks("هٰذَا"), "هذا");
  assert.equal(stripMarks("أَهْلاً"), "أهلا");
  assert.equal(stripMarks("آمَنَ"), "آمن");
  assert.equal(stripMarks("مُؤْمِن"), "مؤمن");
  assert.equal(stripMarks("Ḥarakāt"), "Harakat");
});

test("never splits an Arabic word into letters", async () => {
  const { MarkedHeadline } = await load("marked-headline");
  const html = renderToString(createElement(MarkedHeadline, { text: "الحَرَكَةُ تُغَيِّرُ" }));
  assert.ok(html.includes(">الحَرَكَةُ<"));
  assert.ok(html.includes(">تُغَيِّرُ<"));
});

test("content is in the HTML before any JavaScript runs", async () => {
  const { ProductStrip } = await load("product-strip");
  const { Reviews } = await load("reviews");
  const strip = renderToString(
    createElement(ProductStrip, { label: "x", products: [{ id: "a", name: "حاء", price: 18, media: null }] }),
  );
  assert.ok(strip.includes("حاء") && strip.includes("١٨"));
  assert.ok(!strip.includes("data-ready="), "cards must not start hidden");
  const reviews = renderToString(createElement(Reviews, { label: "x", reviews: [{ id: "a", name: "ليان", quote: "ملصق جميل" }] }));
  assert.ok(reviews.includes("ملصق") && reviews.includes('data-hk-review="still"'));
});

for (const file of files) {
  test(`${file} is one file, follows reading direction and respects reduced motion`, async () => {
    const code = await source(file);
    const imports = [...code.matchAll(/from "([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(imports, ["react"]);
    const classes = code.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
    assert.doesNotMatch(classes, /[\s"`:](?:[mp][lr]|left|right|text-(?:left|right)|border-[lr]|rounded-[lr])-/);
    assert.match(code, /prefers-reduced-motion/);
  });
}
