# Harakat حركات

Animated website sections for React and Tailwind, designed for Arabic first. They work in English too.

**[See it move](https://alaa-talab.github.io/harakat-ui/)** or [open the demo in English](https://alaa-talab.github.io/harakat-ui/?lang=en).

![The Harakat headline with its vowel marks in red](docs/headline.png)

In Arabic, *harakat* means both "movements" and the small vowel marks around the letters. In early manuscripts scribes wrote those marks in coloured ink. The headline in this kit does the same.

## Sections

| Section | What it does |
| --- | --- |
| [Marked headline](registry/marked-headline.tsx) | Words land, then their vowel marks are inked in, in reading order. CSS only. |
| [Product strip](registry/product-strip.tsx) | A product row that scrolls in the reading direction, with prices in the reader's own number format. |
| [Reviews](registry/reviews.tsx) | Pick a name and that review fills in word by word. Nothing moves by itself. |

![The product strip with Arabic letter posters](docs/strip.png)

## Add one to your project

You need React 19 and Tailwind CSS 4. There is no animation library to install.

If your project uses [shadcn/ui](https://ui.shadcn.com), one command adds a section:

```bash
npx shadcn@latest add https://alaa-talab.github.io/harakat-ui/r/marked-headline.json
```

The other two are `product-strip.json` and `reviews.json`. Without shadcn/ui, copy the file yourself:

1. Copy the file you want from [`registry/`](registry) into `components/harakat/`.
2. Use it:

```tsx
import { MarkedHeadline } from "@/components/harakat/marked-headline";

<MarkedHeadline text="أَهْلاً وَسَهْلاً" className="text-7xl" />;
```

The marks use your `--primary` colour. Change it with `markColor="crimson"`. Reviews also uses the `primary` colour from your Tailwind theme, which shadcn/ui projects already have.

## What the kit takes care of

- **Joined letters.** Words move whole, so Arabic letters never come apart.
- **Reading direction.** Everything follows the `dir` of the page.
- **Reduced motion.** Animations stop for people who ask their device for less movement.
- **Keyboard and screen readers.** Every control works without a mouse.
- **No JavaScript, no problem.** The content is in the page before any script runs.

## Good to know

- Pick a font that includes vowel marks. The demo uses [Reem Kufi](https://github.com/aliftype/reem-kufi).
- The headline draws each word twice, so a semi-transparent text colour will show both layers.

## Run the demo

```bash
pnpm install
pnpm dev
```

Run the checks with `pnpm test` and `pnpm build`.

## License

Code: [MIT](LICENSE). Fonts in the demo: SIL Open Font License.

<div dir="rtl">

## بالعربية

**حركات** ([شاهد التجربة](https://alaa-talab.github.io/harakat-ui/)) أقسام متحركة مجانية لمواقع React وTailwind، مصمّمة للعربية أولاً. انسخ الملف الذي تريده من مجلد `registry` إلى مشروعك واكتب محتواك. تبقى الحروف متصلة، وتتبع الحركة اتجاه القراءة، وتتوقف لمن يفضّل تقليل الحركة.

</div>
