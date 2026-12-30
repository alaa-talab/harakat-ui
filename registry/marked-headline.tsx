import type { CSSProperties } from "react";

/**
 * MarkedHeadline
 * A headline whose vowel marks (harakat) are inked in after the letters land.
 * Whole words move, never single letters, so Arabic letters stay joined.
 * It is CSS only, so it works in a server component and without JavaScript.
 */

const ARABIC = /[\u0600-\u06FF]/;
// Short vowels, tanwin, shadda, sukun and dagger alef.
// Madda and hamza (U+0653 to U+0655) are part of the letter, so they stay.
const ARABIC_MARKS = /[\u064B-\u0652\u0656-\u065F\u0670]/g;
const LATIN_MARKS = /[\u0300-\u036F]/g;

export function stripMarks(text: string) {
  return ARABIC.test(text)
    ? text.replace(ARABIC_MARKS, "")
    : text.normalize("NFD").replace(LATIN_MARKS, "").normalize("NFC");
}

// The full word sits underneath in the mark colour. A copy without marks is
// painted on top in the text colour, so only the marks show through.
const css = `
.hk-word{position:relative;display:inline-block;color:var(--hk-ink);animation:hk-rise .7s cubic-bezier(.16,1,.3,1) both;animation-delay:calc(var(--i)*90ms)}
.hk-full{display:inline-block;color:var(--hk-mark);padding-block:.35em;margin-block:-.35em;animation:hk-ink-ltr .6s cubic-bezier(.65,0,.35,1) both;animation-delay:calc(var(--n)*90ms + 350ms + var(--i)*220ms)}
.hk-full:dir(rtl){animation-name:hk-ink-rtl}
.hk-word::after{position:absolute;inset:0;white-space:nowrap;pointer-events:none;content:attr(data-base);content:attr(data-base)/"";-webkit-text-stroke:.012em currentColor}
@keyframes hk-rise{from{opacity:0;transform:translateY(.45em)}}
@keyframes hk-ink-ltr{from{clip-path:inset(0 100% 0 -.2em)}to{clip-path:inset(0 -.2em 0 -.2em)}}
@keyframes hk-ink-rtl{from{clip-path:inset(0 -.2em 0 100%)}to{clip-path:inset(0 -.2em 0 -.2em)}}
@media (prefers-reduced-motion:reduce){.hk-word,.hk-full{animation:none}}
@media (forced-colors:active){.hk-word::after{content:none}.hk-full{color:inherit}}
`;

export interface MarkedHeadlineProps {
  /** Write the vowel marks in the text itself, for example "الحَرَكَةُ". */
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Colour of the marks. Any CSS colour. */
  markColor?: string;
}

export function MarkedHeadline({
  text,
  as: Tag = "h1",
  className = "",
  markColor = "var(--primary, currentColor)",
}: MarkedHeadlineProps) {
  const words = text.split(/\s+/).filter(Boolean);
  const vars = {
    "--hk-ink": "currentColor",
    "--hk-mark": markColor,
    "--n": words.length,
  } as CSSProperties;

  return (
    <>
      <style href="harakat-marked-headline" precedence="default">
        {css}
      </style>
      <Tag className={`font-bold leading-[1.45] text-balance ${className}`} style={vars}>
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span
              className="hk-word"
              data-base={stripMarks(word)}
              style={{ "--i": i } as CSSProperties}
            >
              <span className="hk-full">{word}</span>
            </span>{" "}
          </span>
        ))}
      </Tag>
    </>
  );
}
