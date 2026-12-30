import type { Product } from "../registry/product-strip";
import type { Review } from "../registry/reviews";

export type Lang = "ar" | "en";

// Red, green and yellow are the inks early scribes used for vowels and hamza.
const posters = [
  { id: "ha", letter: "ح", ar: "حاء", en: "Haa", price: 18, bg: "#c9281e", ink: "#f3f6f5" },
  { id: "dad", letter: "ض", ar: "ضاد", en: "Daad", price: 22, bg: "#13201d", ink: "#f2bd2c" },
  { id: "ain", letter: "ع", ar: "عين", en: "Ayn", price: 18, bg: "#f2bd2c", ink: "#13201d" },
  { id: "heh", letter: "هـ", ar: "هاء", en: "Heh", price: 18, bg: "#0c6b4f", ink: "#f3f6f5" },
  { id: "qaf", letter: "ق", ar: "قاف", en: "Qaaf", price: 20, bg: "#c5d3cf", ink: "#c9281e" },
  { id: "lamalif", letter: "لا", ar: "لام ألف", en: "Laam Alif", price: 24, bg: "#c9281e", ink: "#f2bd2c" },
  { id: "kaf", letter: "ك", ar: "كاف", en: "Kaaf", price: 20, bg: "#0c6b4f", ink: "#f2bd2c" },
];

export const products = (lang: Lang): Product[] =>
  posters.map((p) => ({
    id: p.id,
    name: p[lang],
    price: p.price,
    media: (
      <div
        aria-hidden="true"
        lang="ar"
        className="-mx-[16%] grid place-items-center pb-[.5em] font-display text-[13rem] leading-none md:text-[15rem]"
        style={{ background: p.bg, color: p.ink }}
      >
        {p.letter}
      </div>
    ),
  }));

export const reviews: Record<Lang, Review[]> = {
  ar: [
    { id: "1", name: "ليان الخطيب", role: "مصممة داخلية", quote: "وصلني ملصق الضاد مغلّفاً بعناية وعلّقته في المدخل. كل ضيف يسألني من أين اشتريته." },
    { id: "2", name: "سند المجالي", role: "صاحب مقهى", quote: "طلبت ستة ملصقات للمقهى، والألوان على الجدار أجمل من الصور." },
    { id: "3", name: "هبة عبيدات", role: "معلمة صف أول", quote: "صار طلابي يتسابقون إلى قراءة الحروف قبل أن يبدأ الدرس." },
  ],
  en: [
    { id: "1", name: "Layan Al-Khatib", role: "Interior designer", quote: "My Daad poster arrived carefully wrapped and now hangs in the hallway. Every guest asks where I bought it." },
    { id: "2", name: "Sanad Al-Majali", role: "Cafe owner", quote: "I ordered six posters for the cafe. The colours look better on the wall than in the photos." },
    { id: "3", name: "Hiba Obeidat", role: "First grade teacher", quote: "My students now race to read the letters before the lesson begins." },
  ],
};

export const copy = {
  ar: {
    title: "حركات: أقسام متحركة للمواقع العربية",
    brand: "حركات",
    headline: "الحَرَكَةُ تُغَيِّرُ المَعْنَى",
    intro: "ثلاثة أقسام متحركة لمواقع React، مجانية ومصمّمة للعربية أولاً. وتعمل بالإنجليزية أيضاً.",
    replay: "أعد الحركة",
    copyCode: "انسخ الكود",
    copied: "نُسخ",
    failed: "تعذّر النسخ",
    otherLang: "English",
    dark: "الوضع الداكن",
    light: "الوضع الفاتح",
    strip: "شريط منتجات يتبع اتجاه القراءة",
    stripText: "مرّر البطاقات أو استخدم الأزرار. المتجر والأسعار هنا للتجربة فقط.",
    stripLabel: "ملصقات الحروف",
    reviews: "آراء تُكتب كلمةً كلمة",
    reviewsText: "اختر اسماً لتقرأ رأيه. الأسماء والآراء هنا للتجربة فقط.",
    reviewsLabel: "أصحاب الآراء",
    use: "ملف واحد لكل قسم",
    useText: "انسخ الملف إلى مشروع يستخدم React 19 وTailwind 4، ثم اكتب محتواك. لا تحتاج إلى مكتبة حركة.",
    footer: "الكود برخصة MIT. الخطان Reem Kufi وIBM Plex Sans Arabic برخصة OFL.",
    previous: "السابق",
    next: "التالي",
  },
  en: {
    title: "Harakat: animated sections for Arabic websites",
    brand: "Harakat",
    headline: "Ḥarakāt change the meaning",
    intro: "Three free animated sections for React websites, designed for Arabic first. They work in English too.",
    replay: "Play again",
    copyCode: "Copy code",
    copied: "Copied",
    failed: "Could not copy",
    otherLang: "العربية",
    dark: "Dark mode",
    light: "Light mode",
    strip: "A product strip that scrolls your way",
    stripText: "Scroll the cards or use the buttons. The shop and prices are only examples.",
    stripLabel: "Letter posters",
    reviews: "Reviews that fill in word by word",
    reviewsText: "Pick a name to read their review. The names and reviews are only examples.",
    reviewsLabel: "Reviewers",
    use: "One file per section",
    useText: "Copy the file into a project with React 19 and Tailwind 4, then add your content. No animation library needed.",
    footer: "Code under the MIT license. Reem Kufi and IBM Plex Sans Arabic under the OFL.",
    previous: "Previous",
    next: "Next",
  },
} satisfies Record<Lang, Record<string, string>>;
