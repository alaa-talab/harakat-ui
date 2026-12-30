// Turns each file in registry/ into a JSON file the shadcn command can install.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const info = {
  "marked-headline": ["Marked headline", "A headline whose Arabic vowel marks are inked in after the letters land."],
  "product-strip": ["Product strip", "A product row that scrolls in the reading direction."],
  reviews: ["Reviews", "Customer reviews that fill in word by word when you pick a name."],
};

await mkdir(new URL("public/r/", root), { recursive: true });
for (const file of await readdir(new URL("registry/", root))) {
  const name = file.replace(/\.tsx$/, "");
  if (!info[name]) throw new Error(`Add a title and description for ${name}`);
  const [title, description] = info[name];
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: "registry:component",
    title,
    description,
    files: [
      {
        path: `components/harakat/${file}`,
        type: "registry:component",
        target: `components/harakat/${file}`,
        content: await readFile(new URL(`registry/${file}`, root), "utf8"),
      },
    ],
  };
  await writeFile(new URL(`public/r/${name}.json`, root), `${JSON.stringify(item, null, 2)}\n`);
}
