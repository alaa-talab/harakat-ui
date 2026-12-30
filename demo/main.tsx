import "@fontsource-variable/reem-kufi";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "./index.css";
import { type ReactNode, StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { MarkedHeadline } from "../registry/marked-headline";
import headlineCode from "../registry/marked-headline.tsx?raw";
import { ProductStrip } from "../registry/product-strip";
import stripCode from "../registry/product-strip.tsx?raw";
import { Reviews } from "../registry/reviews";
import reviewsCode from "../registry/reviews.tsx?raw";
import { copy, type Lang, products, reviews } from "./content";

const root = document.documentElement;
const wrap = "mx-auto max-w-[1400px] px-4 md:px-10";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2";
const usage = `import { MarkedHeadline } from "@/components/harakat/marked-headline";

export default function Page() {
  return <MarkedHeadline text="أَهْلاً وَسَهْلاً" className="text-7xl" />;
}`;

function App() {
  const [lang, setLang] = useState<Lang>(root.lang === "en" ? "en" : "ar");
  const [dark, setDark] = useState(root.classList.contains("dark"));
  const [run, setRun] = useState(0);
  const t = copy[lang];

  useEffect(() => {
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.title;
  }, [lang, t]);
  useEffect(() => {
    root.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      <header className={`${wrap} flex h-16 items-center justify-between`}>
        <span className="font-display text-2xl font-bold">{t.brand}</span>
        <nav className="flex gap-4 font-medium sm:gap-6">
          <button type="button" className={`cursor-pointer hover:text-primary ${focus}`} onClick={() => setDark(!dark)}>
            {dark ? t.light : t.dark}
          </button>
          <button
            type="button"
            lang={lang === "ar" ? "en" : "ar"}
            className={`cursor-pointer hover:text-primary ${focus}`}
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          >
            {t.otherLang}
          </button>
          <a href="https://github.com/alaa-talab/harakat-ui" lang="en" className={`hover:text-primary ${focus}`}>
            GitHub
          </a>
        </nav>
      </header>

      <main>
        <section className={`${wrap} flex min-h-[calc(100dvh-4rem)] flex-col justify-center pb-16`}>
          <MarkedHeadline
            key={`${lang}-${run}`}
            text={t.headline}
            className="font-display text-[clamp(3.25rem,9vw,8.5rem)] leading-[1.25]! rtl:text-[clamp(3.75rem,13vw,11.5rem)] rtl:leading-[1.35]!"
          />
          <p className="mt-6 max-w-[42ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">{t.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CopyButton code={headlineCode} t={t} primary />
            <button
              type="button"
              className={`h-12 cursor-pointer border border-current px-6 font-semibold transition-transform active:scale-[.98] ${focus}`}
              onClick={() => setRun(run + 1)}
            >
              {t.replay}
            </button>
          </div>
        </section>

        <section className="overflow-hidden py-20 md:py-28">
          <Intro title={t.strip} text={t.stripText}>
            <CopyButton code={stripCode} t={t} />
          </Intro>
          <ProductStrip
            key={lang}
            className="mt-12 [--hk-gutter:max(1rem,calc((100%-1400px)/2+1rem))] md:[--hk-gutter:max(2.5rem,calc((100%-1400px)/2+2.5rem))]"
            products={products(lang)}
            label={t.stripLabel}
            locale={lang === "ar" ? "ar-JO" : "en-JO"}
            previousLabel={t.previous}
            nextLabel={t.next}
          />
        </section>

        <section className="bg-panel py-20 md:py-28">
          <Intro title={t.reviews} text={t.reviewsText}>
            <CopyButton code={reviewsCode} t={t} />
          </Intro>
          <div className={`${wrap} mt-14`}>
            <Reviews key={lang} reviews={reviews[lang]} label={t.reviewsLabel} />
          </div>
        </section>

        <section className={`${wrap} grid gap-10 py-20 md:grid-cols-2 md:items-center md:py-28`}>
          <div>
            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">{t.use}</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">{t.useText}</p>
          </div>
          <pre dir="ltr" tabIndex={0} className="overflow-x-auto border border-current/20 p-6 text-sm leading-7">
            <code>{usage}</code>
          </pre>
        </section>
      </main>

      <footer className={`${wrap} border-t border-current/20 py-8`}>
        <p>{t.footer}</p>
      </footer>
    </>
  );
}

function Intro({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className={wrap}>
      <h2 className="max-w-[22ch] font-display text-4xl font-bold leading-tight text-balance md:text-6xl md:leading-tight">{title}</h2>
      <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{text}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function CopyButton({ code, t, primary }: { code: string; t: (typeof copy)[Lang]; primary?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const onClick = () =>
    navigator.clipboard.writeText(code).then(
      () => setState("copied"),
      () => setState("failed"),
    );

  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-12 min-w-36 cursor-pointer px-6 font-semibold transition-transform active:scale-[.98] ${focus} ${primary ? "bg-primary text-background" : "bg-foreground text-background"}`}
    >
      <span aria-live="polite">{state === "idle" ? t.copyCode : t[state]}</span>
    </button>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
