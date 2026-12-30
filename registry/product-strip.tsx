"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * ProductStrip
 * A product row that scrolls in the reading direction. It uses the browser's own
 * scrolling, so touch, trackpad and keyboard all work. Cards settle into place as
 * they enter. Without JavaScript they are simply there.
 */

const css = `
.hk-strip{--hk-dir:1;scrollbar-width:none}
.hk-strip:dir(rtl){--hk-dir:-1}
.hk-strip::-webkit-scrollbar{display:none}
@media (prefers-reduced-motion:no-preference){
.hk-card{transition:opacity .5s,transform .7s cubic-bezier(.16,1,.3,1)}
.hk-media>*{transition:transform .9s cubic-bezier(.16,1,.3,1)}
.hk-strip[data-ready] .hk-card:not([data-in]){opacity:.2;transform:scale(.88)}
.hk-strip[data-ready] .hk-card:not([data-in]) .hk-media>*{transform:translateX(calc(var(--hk-dir)*14%))}
}
`;

export interface Product {
  id: string;
  name: string;
  price: number;
  href?: string;
  /** An <img>, or anything else that fills the card. */
  media: ReactNode;
}

export interface ProductStripProps {
  products: Product[];
  /** Names the row for screen readers. */
  label: string;
  /** Formats prices, for example "ar-JO" or "en-JO". */
  locale?: string;
  currency?: string;
  previousLabel?: string;
  nextLabel?: string;
  /** Set the space at the sides with "[--hk-gutter:2rem]". */
  className?: string;
}

export function ProductStrip({
  products,
  label,
  locale = "ar-JO",
  currency = "JOD",
  previousLabel = "السابق",
  nextLabel = "التالي",
  className = "",
}: ProductStripProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  // Whole prices drop the empty decimals: 18, not 18.000.
  const format = (price: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: Number.isInteger(price) ? 0 : undefined,
    }).format(price);

  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    const cards = [...root.querySelectorAll<HTMLElement>("li")];
    const watch = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio: ratio } of entries) {
          (target as HTMLElement).toggleAttribute("data-in", ratio >= 0.2);
          if (target === cards[0]) setEdge((e) => ({ ...e, start: ratio > 0.9 }));
          if (target === cards.at(-1)) setEdge((e) => ({ ...e, end: ratio > 0.9 }));
        }
        root.toggleAttribute("data-ready", true);
      },
      { root, threshold: [0, 0.2, 0.9, 1] },
    );
    for (const card of cards) watch.observe(card);
    return () => watch.disconnect();
  }, [products]);

  // In a right-to-left page, "next" means scrolling to the left.
  const move = (step: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const side = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: step * side * el.clientWidth * 0.7,
      behavior: calm ? "auto" : "smooth",
    });
  };

  const button =
    "grid size-12 place-items-center rounded-lg border border-current transition-[opacity,transform] active:scale-95 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div className={className}>
      <style href="harakat-product-strip" precedence="default">
        {css}
      </style>
      <div
        ref={scroller}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="hk-strip snap-x snap-mandatory scroll-px-(--hk-gutter,1rem) overflow-x-auto overscroll-x-contain px-(--hk-gutter,1rem) focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        <ul className="flex w-max gap-4 md:gap-6">
          {products.map((product) => {
            const body = (
              <>
                <div className="hk-media grid aspect-3/4 overflow-hidden rounded-lg">
                  {product.media}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="text-lg font-semibold">{product.name}</span>
                  <bdi className="tabular-nums opacity-75">{format(product.price)}</bdi>
                </div>
              </>
            );
            return (
              <li key={product.id} className="hk-card w-[68vw] max-w-80 snap-start">
                {product.href ? (
                  <a href={product.href} className="block focus-visible:outline-2">
                    {body}
                  </a>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-8 flex gap-3 px-(--hk-gutter,1rem)">
        <button type="button" className={button} disabled={edge.start} aria-label={previousLabel} onClick={() => move(-1)}>
          <Chevron className="rotate-180 rtl:rotate-0" />
        </button>
        <button type="button" className={button} disabled={edge.end} aria-label={nextLabel} onClick={() => move(1)}>
          <Chevron className="rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}

function Chevron({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-5 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}
