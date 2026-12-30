import "@fontsource-variable/reem-kufi";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "./index.css";
import { SiReact, SiShadcnui, SiTailwindcss } from "@icons-pack/react-simple-icons";
import { ArrowCounterClockwise, Check, Copy, FileTsx, GithubLogo, Moon, Sun, Terminal, Translate, Warning } from "@phosphor-icons/react";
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
const navItem = `flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 hover:text-primary ${focus}`;
const install = "npx shadcn@latest add https://alaa-talab.github.io/harakat-ui/r/marked-headline.json";
const usage = `import { MarkedHeadline } from "@/components/harakat/marked-headline";

export default function Page() {
  return <MarkedHeadline text="أَهْلاً وَسَهْلاً" className="text-7xl" />;
}`;

const tools = [
  [SiReact, "React 19"],
  [SiTailwindcss, "Tailwind CSS 4"],
  [SiShadcnui, "shadcn/ui"],
] as const;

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
        <nav className="flex gap-1 font-medium sm:gap-6">
          <button type="button" className={navItem} onClick={() => setDark(!dark)}>
            {dark ? <Sun size={22} aria-hidden="true" /> : <Moon size={22} aria-hidden="true" />}
            <span className="sr-only sm:not-sr-only">{dark ? t.light : t.dark}</span>
          </button>
          <button
            type="button"
            lang={lang === "ar" ? "en" : "ar"}
            className={navItem}
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          >
            <Translate size={22} aria-hidden="true" />
            {t.otherLang}
          </button>
          <a href="https://github.com/alaa-talab/harakat-ui" lang="en" className={navItem}>
            <GithubLogo size={22} aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">GitHub</span>
          </a>
        </nav>
      </header>

      <main>
        <section className={`${wrap} flex min-h-[calc(84dvh-4rem)] flex-col justify-center py-10`}>
          <MarkedHeadline
            key={`${lang}-${run}`}
            text={t.headline}
            className="font-display text-[clamp(3.25rem,9vw,8.5rem)] leading-[1.25]! rtl:text-[21vw] md:rtl:text-[clamp(3.75rem,13vw,11.5rem)] rtl:leading-[1.35]!"
          />
          <p className="mt-6 max-w-[42ch] text-xl leading-relaxed text-balance md:text-2xl md:leading-relaxed">{t.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CopyButton code={headlineCode} label={t.copyHeadline} t={t} primary />
            <button
              type="button"
              className={`flex h-12 cursor-pointer items-center gap-2.5 border border-current px-6 font-semibold transition-transform active:scale-[.98] ${focus}`}
              onClick={() => setRun(run + 1)}
            >
              <ArrowCounterClockwise size={20} weight="bold" aria-hidden="true" />
              {t.replay}
            </button>
          </div>
        </section>

        <section className="overflow-hidden pt-14 pb-20 md:pt-16 md:pb-28">
          <Intro title={t.strip} text={t.stripText}>
            <CopyButton code={stripCode} label={t.copyStrip} t={t} />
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
            <CopyButton code={reviewsCode} label={t.copyReviews} t={t} />
          </Intro>
          <div className={`${wrap} mt-14`}>
            <Reviews key={lang} reviews={reviews[lang]} label={t.reviewsLabel} />
          </div>
        </section>

        <section className={`${wrap} grid gap-10 py-20 md:grid-cols-2 md:items-center md:py-28`}>
          <div>
            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">{t.use}</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">{t.useText}</p>
            <ul dir="ltr" className="mt-8 flex flex-wrap gap-x-7 gap-y-4 font-medium rtl:justify-end">
              {tools.map(([Logo, name]) => (
                <li key={name} className="flex items-center gap-2.5">
                  <Logo size={24} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4">
            <Snippet icon={<Terminal size={20} aria-hidden="true" />} name="Terminal" code={install} t={t} />
            <Snippet icon={<FileTsx size={20} aria-hidden="true" />} name="app/page.tsx" code={usage} t={t} />
          </div>
        </section>
      </main>

      <footer className={wrap}>
        <p className="border-t border-current/20 py-8">{t.footer}</p>
      </footer>
    </>
  );
}

function Intro({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className={`${wrap} md:flex md:items-end md:justify-between md:gap-10`}>
      <div>
        <h2 className="max-w-[22ch] font-display text-4xl font-bold leading-tight text-balance md:text-6xl md:leading-tight">{title}</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-pretty">{text}</p>
      </div>
      <div className="mt-6 shrink-0">{children}</div>
    </div>
  );
}

type Text = (typeof copy)[Lang];

function useCopy(code: string) {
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
  return [state, onClick] as const;
}

const stateIcon = { idle: Copy, copied: Check, failed: Warning };

function Snippet({ icon, name, code, t }: { icon: ReactNode; name: string; code: string; t: Text }) {
  const [state, onClick] = useCopy(code);
  const Icon = stateIcon[state];
  return (
    <div dir="ltr" className="border border-current/20">
      <div className="flex items-center gap-2.5 border-b border-current/20 ps-5 text-sm font-medium md:ps-6">
        {icon}
        {name}
        <button type="button" onClick={onClick} className={`ms-auto grid size-12 cursor-pointer place-items-center hover:text-primary ${focus}`}>
          <Icon size={20} weight={state === "idle" ? "regular" : "bold"} aria-hidden="true" />
          <span className="sr-only" aria-live="polite">{state === "idle" ? `${t.copy} ${name}` : t[state]}</span>
        </button>
      </div>
      <pre className="p-5 text-sm leading-7 wrap-anywhere whitespace-pre-wrap md:p-6">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function CopyButton({ code, label, t, primary }: { code: string; label: string; t: Text; primary?: boolean }) {
  const [state, onClick] = useCopy(code);
  const Icon = stateIcon[state];

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-12 cursor-pointer items-center gap-2.5 px-6 font-semibold transition-transform active:scale-[.98] ${focus} ${primary ? "bg-primary text-background" : "bg-foreground text-background"}`}
    >
      <Icon size={20} weight="bold" aria-hidden="true" />
      {/* Both labels share one cell, so the button keeps its width. */}
      <span className="grid text-start *:col-start-1 *:row-start-1">
        <span className={state === "idle" ? "" : "invisible"}>{label}</span>
        <span aria-live="polite">{state !== "idle" && t[state]}</span>
      </span>
    </button>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
