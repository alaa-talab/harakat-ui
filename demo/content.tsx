import { Armchair, ChalkboardTeacher, Coffee, type Icon } from "@phosphor-icons/react";
import type { Product } from "../registry/product-strip";
import type { Review } from "../registry/reviews";

export type Lang = "ar" | "en";

// Red, green and yellow are the inks early scribes used for vowels and hamza.
const posters = [
  { id: "ha", letter: "ح", size: 1.3, ar: "حاء", en: "Haa", price: 18, bg: "#c9281e", ink: "#f3f6f5" },
  { id: "dad", letter: "ض", ar: "ضاد", en: "Daad", price: 22, bg: "var(--poster-black)", ink: "#f2bd2c" },
  { id: "ain", letter: "ع", size: 1.3, ar: "عين", en: "Ayn", price: 18, bg: "#f2bd2c", ink: "#13201d" },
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
        {/* Letters that hang below the line are drawn larger and lifted. */}
        <span style={p.size ? { fontSize: `${p.size}em`, translate: "0 -.09em" } : undefined}>{p.letter}</span>
      </div>
    ),
  }));

const role = (Icon: Icon, text: string) => (
  <span className="mt-1 flex items-center gap-2">
    <Icon size={20} aria-hidden="true" />
    {text}
  </span>
);

export const reviews: Record<Lang, Review[]> = {
  ar: [
    { id: "1", name: "ليان الخطيب", role: role(Armchair, "مصممة داخلية"), quote: "علّقت ملصق الضاد في المدخل، وصار الضيوف يقرؤونه قبل أن يسلّموا." },
    { id: "2", name: "سند المجالي", role: role(Coffee, "صاحب مقهى"), quote: "طلبت ستة ملصقات للمقهى، والألوان على الجدار أجمل من الصور." },
    { id: "3", name: "هبة عبيدات", role: role(ChalkboardTeacher, "معلمة صف أول"), quote: "صار طلابي يتسابقون إلى قراءة الحروف قبل أن يبدأ الدرس." },
  ],
  en: [
    { id: "1", name: "Layan Al-Khatib", role: role(Armchair, "Interior designer"), quote: "The Daad poster hangs in my hallway. Guests read it before they say hello." },
    { id: "2", name: "Sanad Al-Majali", role: role(Coffee, "Cafe owner"), quote: "I ordered six posters for the cafe. The colours look better on the wall than in the photos." },
    { id: "3", name: "Hiba Obeidat", role: role(ChalkboardTeacher, "First grade teacher"), quote: "My students now race to read the letters before the lesson begins." },
  ],
};

export const copy = {
  ar: {
    title: "حركات: أقسام متحركة للمواقع العربية",
    brand: "حركات",
    headline: "الحَرَكَةُ تُغَيِّرُ المَعْنَى",
    intro: "كان النُّسّاخ الأوائل يكتبون الحركات بالحبر الأحمر. هذه ثلاثة أقسام متحركة لمواقع React، مجانية ومصمّمة للعربية أولاً.",
    replay: "أعد الحركة",
    copyHeadline: "انسخ كود العنوان",
    copyStrip: "انسخ كود الشريط",
    copyReviews: "انسخ كود الآراء",
    copy: "انسخ",
    copied: "نُسخ",
    failed: "تعذّر النسخ",
    otherLang: "English",
    dark: "داكن",
    light: "فاتح",
    strip: "شريط منتجات يتبع اتجاه القراءة",
    stripText: "مرّر البطاقات أو استخدم الأزرار. المتجر والأسعار هنا للتجربة فقط.",
    stripLabel: "ملصقات الحروف",
    reviews: "آراء تظهر كلمة كلمة",
    reviewsText: "اختر شخصاً لتقرأ رأيه. الأسماء والآراء هنا للتجربة فقط.",
    reviewsLabel: "أصحاب الآراء",
    use: "ملف واحد لكل قسم",
    useText: "تحتاج إلى React 19 وTailwind 4. شغّل الأمر إن كنت تستخدم shadcn/ui، أو الصق الكود في مجلد components/harakat.",
    footer: "الكود برخصة MIT. الخطان Reem Kufi وIBM Plex Sans Arabic برخصة OFL.",
    previous: "السابق",
    next: "التالي",
  },
  en: {
    title: "Harakat: animated sections for Arabic websites",
    brand: "Harakat",
    headline: "Ḥarakāt change the meaning",
    intro: "Harakat are the vowel marks in Arabic. Early scribes inked them in red. Three animated React sections, free to copy.",
    replay: "Play again",
    copyHeadline: "Copy headline code",
    copyStrip: "Copy strip code",
    copyReviews: "Copy reviews code",
    copy: "Copy",
    copied: "Copied",
    failed: "Could not copy",
    otherLang: "العربية",
    dark: "Dark",
    light: "Light",
    strip: "A product strip that follows the reading direction",
    stripText: "Scroll the cards or use the buttons. The shop and prices are only examples.",
    stripLabel: "Letter posters",
    reviews: "Reviews that fill in word by word",
    reviewsText: "Pick a name to read their review. The names and reviews are only examples.",
    reviewsLabel: "Reviewers",
    use: "One file per section",
    useText: "You need React 19 and Tailwind 4. Run the command if you use shadcn/ui, or paste the code into components/harakat.",
    footer: "Code under the MIT license. Reem Kufi and IBM Plex Sans Arabic under the OFL.",
    previous: "Previous",
    next: "Next",
  },
} satisfies Record<Lang, Record<string, string>>;
