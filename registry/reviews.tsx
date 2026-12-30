"use client";

import { type CSSProperties, type KeyboardEvent, useEffect, useId, useRef, useState } from "react";

/**
 * Reviews
 * Pick a name and that person's review fills in word by word, in reading order.
 * Nothing moves on its own: the reader chooses, so there is no carousel to chase.
 */

const css = `
[data-hk-review] .hk-quote-word{animation:hk-fill .5s ease-out both;animation-delay:calc(var(--i)*55ms)}
[data-hk-review=still] .hk-quote-word{animation:none}
[data-hk-review=waiting] .hk-quote-word{animation-play-state:paused}
@keyframes hk-fill{from{opacity:.15}}
@media (prefers-reduced-motion:reduce){[data-hk-review] .hk-quote-word{animation:none}}
`;

export interface Review {
  id: string;
  quote: string;
  name: string;
  role?: string;
}

export interface ReviewsProps {
  reviews: Review[];
  /** Names the list of people for screen readers. */
  label: string;
  className?: string;
}

export function Reviews({ reviews, label, className = "" }: ReviewsProps) {
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<"still" | "waiting" | "play">("still");
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  // Without JavaScript the quote is simply there. With it, the first one waits
  // until it is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("play");
          watch.disconnect();
        } else setPhase("waiting");
      },
      { threshold: 0.4 },
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = reviews.length - 1;
    const target = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActive(target);
    tabs.current[target]?.focus();
  };

  return (
    <div ref={root} data-hk-review={phase} className={`grid gap-10 md:grid-cols-[2fr_1fr] md:gap-16 ${className}`}>
      <style href="harakat-reviews" precedence="default">
        {css}
      </style>
      {/* Every quote shares one grid cell, so the height never jumps. */}
      <div className="grid">
        {reviews.map((review, i) => (
          <div
            key={review.id}
            role="tabpanel"
            id={`${id}-panel-${i}`}
            aria-labelledby={`${id}-tab-${i}`}
            className={`col-start-1 row-start-1 text-2xl font-medium leading-relaxed text-pretty md:text-4xl md:leading-normal ${i === active ? "" : "invisible"}`}
          >
            <blockquote key={i === active ? "on" : "off"}>
              {review.quote.split(/\s+/).map((word, w) => (
                <span key={w} className="hk-quote-word" style={{ "--i": w } as CSSProperties}>
                  {word}{" "}
                </span>
              ))}
            </blockquote>
          </div>
        ))}
      </div>
      <div role="tablist" aria-orientation="vertical" aria-label={label} onKeyDown={onKeyDown} className="flex flex-col">
        {reviews.map((review, i) => (
          <button
            key={review.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="border-s-2 border-current/20 py-4 ps-5 text-start transition-colors hover:border-current/50 focus-visible:outline-2 aria-selected:border-primary"
          >
            <span className="block text-lg font-semibold">{review.name}</span>
            {review.role && <span className="block opacity-75">{review.role}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
