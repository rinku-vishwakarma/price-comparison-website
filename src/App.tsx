import { useEffect, useRef, useState, type FormEvent } from "react";
import { OFFERS, PHONES, STORE_SEARCH, type Offer, type Phone, type UseCase } from "./data";

type Lang = "hi" | "en";
type Theme = "light" | "dark";
type Mode = "compare" | "top5" | "ai";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const BUDGETS = [10000, 15000, 20000, 30000, 50000, 100000];
const EXAMPLES = ["sunscreen", "Derma Co Hyaluronic Aqua Gel Sunscreen", "Redmi 20000mAh power bank", "boAt Airdopes 141"];
const STORES = ["Amazon", "Flipkart", "Croma", "Vijay Sales", "Reliance Digital", "Brand Official Stores"];

// Saari UI language yahan hai — English default, Hindi toggle par
const STR = {
  hi: {
    studentLine: "B.Tech Student · Data Science + AI",
    hero1: "Sabse sasta deal,",
    hero2: "ek search me.",
    intro: "Koi bhi product search karo ya uska link paste karo — Amazon, Flipkart aur authorised stores se price + rating dono dekh ke best deal, #1, #2, #3 ranking ke saath.",
    compareTab: "Product Search",
    compareSubtitle: "'sunscreen' likho to achhi rating wale options milenge. Poora product naam ya Amazon/Flipkart ka link paste karo to price + rating judge karke best deal sabse upar milegi. Budget daaloge to deals budget ke andar hi dikhengi.",
    top5Tab: "Top 5 Phone",
    top5Subtitle: "Budget aur kaam chuno — camera, gaming, overall ya battery ke 5 sabse best phone.",
    aiTab: "AI Assistant",
    aiSubtitle: "Poochho kaunsa product lena chahiye — assistant jawab dega aur sahi search chala dega.",
    productPlaceholder: "Product naam likho ya Amazon/Flipkart link paste karo",
    linkDetected: "Link mil gaya — is product ka price + rating doosre stores se judge hoga.",
    compareBtn: "Search",
    budgetLabel: "Customer ka budget (optional)",
    budgetPlaceholder: "Budget ₹",
    budgetHint: "Budget hai to daal do — sirf budget ke andar ke best deals dikhenge.",
    budgetError: "Budget sahi likho — jaise 500 ya 20000. Budget nahi hai to khaali chhod do.",
    queryError: "Product ka naam, model number ya product link likho — jaise Redmi power bank 20000mAh.",
    budgetQ: "Budget kitna hai?",
    upTo: "tak",
    customBudgetPlaceholder: "Apna budget ₹",
    useCaseQ: "Phone kis kaam ke liye?",
    showTop5: "Top 5 Phone Dikhao",
    history: "Purani searches",
    historyEmpty: "Abhi koi search nahi hui.",
    bestDeal: "SABSE SASTA",
    bestRated: "BEST REVIEW",
    topPick: "TOP PICK",
    lowestPrice: "Sabse kam price",
    highestRated: "Sabse achhi rating",
    withinBudget: "Budget ke andar",
    overBudget: (a: string) => `Budget se ${a} upar`,
    viewDeal: "Deal kholo →",
    savings: (a: string) => `${a} tak bachat`,
    rankedCategory: "Achhi rating + value · ranking ke saath",
    rankedSpecific: "Wahi product · price + rating me best sabse upar",
    priceNote: "Price sample data hai — kharidne se pehle store par final price confirm kar lena.",
    noMatch: "Ye product sample data me nahi mila. Neeche diye store links par seedha search karke price dekh lo.",
    storeSearch: "Stores par seedha search karo",
    aiPlaceholder: "Jaise: 20000 ke andar gaming phone kaunsa lu?",
    aiAsk: "Poochho",
    aiSuggestions: ["₹20,000 ke andar gaming phone kaunsa lu?", "Travel ke liye power bank me kya dekhu?", "₹30,000 ke andar camera phone kaunsa best hai?"],
    aiCompareThis: "Iska price compare karo",
    aiShowTop5: "Top 5 phone dikhao",
    aiVerdict: "AI VERDICT",
    aiAnalyze: "AI se in deals ka analysis karwao",
    aiBestPick: "AI ki pasand",
    aiCaution: "Dhyaan do",
    madeBy: "Banaya gaya hai",
    hints: { camera: "Photo / video best", gaming: "BGMI / heavy games", overall: "Sab kuch balanced", battery: "Lamba backup" } as Record<UseCase, string>,
  },
  en: {
    studentLine: "B.Tech Student · Data Science + AI",
    hero1: "The best deal,",
    hero2: "in one search.",
    intro: "Search any product or paste its link — the best deal by price + rating from Amazon, Flipkart and authorised stores, ranked #1, #2, #3.",
    compareTab: "Search Product",
    compareSubtitle: "Type 'sunscreen' for top-rated options. Type a full product name or paste an Amazon/Flipkart link and the best deal by price + rating comes first. Add your budget and deals stay within it.",
    top5Tab: "Top 5 Phones",
    top5Subtitle: "Pick a budget and use case — the 5 best phones for camera, gaming, overall or battery.",
    aiTab: "AI Assistant",
    aiSubtitle: "Ask which product to buy — the assistant answers and runs the right search for you.",
    productPlaceholder: "Type a product name or paste an Amazon/Flipkart link",
    linkDetected: "Link detected — this product's price + rating will be judged against other stores.",
    compareBtn: "Search",
    budgetLabel: "Your budget (optional)",
    budgetPlaceholder: "Budget ₹",
    budgetHint: "Add a budget and only the best deals within it will show.",
    budgetError: "Enter a valid budget — for example 500 or 20000. Leave it empty if you have no budget.",
    queryError: "Enter a product name, model number or product link — for example Redmi power bank 20000mAh.",
    budgetQ: "What is your budget?",
    upTo: "up to",
    customBudgetPlaceholder: "Your budget ₹",
    useCaseQ: "What will you use the phone for?",
    showTop5: "Find Top 5 Phones",
    history: "Previous searches",
    historyEmpty: "No searches yet.",
    bestDeal: "BEST DEAL",
    bestRated: "BEST RATED",
    topPick: "TOP PICK",
    lowestPrice: "Lowest price",
    highestRated: "Highest rated",
    withinBudget: "Within budget",
    overBudget: (a: string) => `${a} over budget`,
    viewDeal: "Open deal →",
    savings: (a: string) => `Save up to ${a}`,
    rankedCategory: "Best rating + value · ranked",
    rankedSpecific: "Same product · best price + rating first",
    priceNote: "Prices are sample data — confirm the final price on the store before buying.",
    noMatch: "This product is not in the sample data yet. Use the store links below to check its price directly.",
    storeSearch: "Search directly on stores",
    aiPlaceholder: "e.g. Which gaming phone should I buy under ₹20,000?",
    aiAsk: "Ask AI",
    aiSuggestions: ["Which gaming phone should I buy under ₹20,000?", "What should I look for in a power bank for travel?", "Which camera phone is best under ₹30,000?"],
    aiCompareThis: "Compare its price",
    aiShowTop5: "Show top 5 phones",
    aiVerdict: "AI VERDICT",
    aiAnalyze: "Get AI analysis of these deals",
    aiBestPick: "AI pick",
    aiCaution: "Caution",
    madeBy: "Built by",
    hints: { camera: "Best photo / video", gaming: "BGMI / heavy games", overall: "Balanced for everything", battery: "Long backup" } as Record<UseCase, string>,
  },
};
type Strings = (typeof STR)["hi"];

const USE_CASES: { key: UseCase; label: string }[] = [
  { key: "camera", label: "Camera" },
  { key: "gaming", label: "Gaming" },
  { key: "overall", label: "Overall" },
  { key: "battery", label: "Battery" },
];

function saved(key: string): string | null {
  try { return window.localStorage.getItem(key); } catch { return null; }
}
function store(key: string, value: string) {
  try { window.localStorage.setItem(key, value); } catch { /* storage band ho to toggle phir bhi chalega */ }
}

const looksLikeLink = (text: string) =>
  /https?:\/\//i.test(text) || /\b(?:amazon\.in|amzn\.in|flipkart\.com|croma\.com|vijaysales\.com|reliancedigital\.in)\//i.test(text);

// ---------- search logic (sample data par) ----------

const STOP = new Set(["the", "for", "and", "with", "best", "buy", "under", "price", "india", "online"]);
function tokens(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));
}

function matchScore(offer: Offer, queryTokens: string[]): number {
  const hay = `${offer.productName} ${offer.keywords}`.toLowerCase();
  let score = 0;
  for (const w of queryTokens) if (hay.includes(w)) score += w.length > 5 ? 2 : 1;
  return score;
}

// Ranking me price aur rating dono matter karte hain —
// sirf sasta wala upar nahi, achhi rating wala bhi aage badhta hai
function rankOffers(offers: Offer[], category: boolean): Offer[] {
  const maxPrice = Math.max(...offers.map((o) => o.priceInr), 1);
  const score = (o: Offer) =>
    category
      ? o.rating * 10 + Math.log10(o.ratingCount + 1) - (o.priceInr / maxPrice) * 3
      : o.rating * 15 - o.priceInr / 100;
  return [...offers].sort((a, b) => score(b) - score(a));
}

type Result = {
  title: string;
  summary: string;
  offers: Offer[];
  phones: (Phone & { rank: number })[];
  category: boolean;
  budgetInr: number | null;
  storeLinks: { store: string; url: string }[];
};

function searchProducts(query: string, budgetInr: number | null, lang: Lang): Result {
  const qTokens = tokens(query);
  const scored = OFFERS.map((o) => ({ o, s: matchScore(o, qTokens) })).filter((x) => x.s > 0);
  const best = Math.max(...scored.map((x) => x.s), 0);
  // Generic search ("sunscreen") me category ke saare options,
  // specific naam me sirf wahi product ke offers
  const category = qTokens.length <= 2;
  let offers = scored.filter((x) => (category ? x.s >= 1 : x.s >= best - 1)).map((x) => x.o);

  // Phone ka naam search ho to phone bhi deal ki tarah dikhao
  for (const p of PHONES) {
    const hay = p.name.toLowerCase();
    if (qTokens.some((w) => hay.includes(w))) {
      offers.push({
        productName: p.name, store: p.store, priceInr: p.priceInr, rating: p.rating,
        ratingCount: p.ratingCount, url: p.url, note: p.keySpecs, keywords: "phone mobile",
      });
    }
  }

  offers = rankOffers(offers, category).slice(0, 8);

  let summary = "";
  if (budgetInr && offers.length) {
    const within = offers.filter((o) => o.priceInr <= budgetInr);
    if (within.length) {
      offers = within;
      summary = lang === "hi"
        ? `Ye deals tumhare ${inr(budgetInr)} budget ke andar hain.`
        : `These deals are within your ${inr(budgetInr)} budget.`;
    } else {
      const cheapest = offers.reduce((a, b) => (b.priceInr < a.priceInr ? b : a));
      offers = [cheapest];
      summary = lang === "hi"
        ? `${inr(budgetInr)} budget ke andar deal nahi mili. Sabse sasti deal ${inr(cheapest.priceInr)} ki hai — budget se ${inr(cheapest.priceInr - budgetInr)} upar.`
        : `No deal within your ${inr(budgetInr)} budget. The cheapest is ${inr(cheapest.priceInr)} — ${inr(cheapest.priceInr - budgetInr)} over budget.`;
    }
  }

  return {
    title: query,
    summary,
    offers,
    phones: [],
    category,
    budgetInr,
    storeLinks: offers.length ? [] : STORE_SEARCH.map((s) => ({ store: s.store, url: s.make(query) })),
  };
}

function judgeLink(link: string, budgetInr: number | null, lang: Lang): Result {
  let storeName = "Store";
  let slug = link;
  try {
    const u = new URL(link.startsWith("http") ? link : `https://${link}`);
    if (/amazon|amzn/.test(u.hostname)) storeName = "Amazon";
    else if (/flipkart/.test(u.hostname)) storeName = "Flipkart";
    else if (/croma/.test(u.hostname)) storeName = "Croma";
    else if (/vijay/.test(u.hostname)) storeName = "Vijay Sales";
    else if (/reliance/.test(u.hostname)) storeName = "Reliance Digital";
    slug = decodeURIComponent(u.pathname).replace(/[-_/]+/g, " ");
  } catch { /* link aadha-adhoora hai, slug se hi kaam chalega */ }

  const words = tokens(slug).filter((w) => !["dp", "product", "item", "buy", "online"].includes(w));
  const guess = words.slice(0, 6).join(" ") || "product";
  const result = searchProducts(guess, budgetInr, lang);
  const cheapest = result.offers.length
    ? result.offers.reduce((a, b) => (b.priceInr < a.priceInr ? b : a))
    : null;
  result.title = lang === "hi" ? `Tumhara ${storeName} link` : `Your ${storeName} link`;
  result.summary = cheapest
    ? lang === "hi"
      ? `Link ${storeName} ka hai. Sample data me is product ki sabse sasti deal ${cheapest.store} par ${inr(cheapest.priceInr)} (★ ${cheapest.rating}) hai — apne link ka price isse compare kar lo, isse zyada hai to deal achhi nahi hai.`
      : `That link is from ${storeName}. In the sample data the cheapest deal for this product is ${inr(cheapest.priceInr)} at ${cheapest.store} (★ ${cheapest.rating}) — compare your link's price with it; if yours is higher, it is not a good deal.`
    : lang === "hi"
      ? `Link ${storeName} ka hai, lekin ye product sample data me nahi mila. Neeche stores par search karke price compare kar lo.`
      : `That link is from ${storeName}, but this product is not in the sample data. Search the stores below to compare prices.`;
  if (!result.offers.length) {
    result.storeLinks = STORE_SEARCH.map((s) => ({ store: s.store, url: s.make(guess) }));
  }
  return result;
}

function top5Phones(budgetInr: number, useCase: UseCase, lang: Lang): Result {
  const phones = PHONES.filter((p) => p.priceInr <= budgetInr)
    .sort((a, b) => b.score[useCase] - a.score[useCase] || b.rating - a.rating)
    .slice(0, 5)
    .map((p, i) => ({ ...p, rank: i + 1 }));
  const label = USE_CASES.find((u) => u.key === useCase)?.label ?? useCase;
  return {
    title: lang === "hi" ? `Top 5 Phone ${inr(budgetInr)} ke andar — ${label}` : `Top 5 Phones under ${inr(budgetInr)} — ${label}`,
    summary: phones.length
      ? lang === "hi"
        ? `${inr(budgetInr)} ke andar ${label.toLowerCase()} ke liye ye 5 phone sabse best hain. #1 wala meri top pick hai.`
        : `These are the 5 best phones for ${label.toLowerCase()} under ${inr(budgetInr)}. #1 is my top pick.`
      : lang === "hi"
        ? "Is budget me koi phone sample data me nahi hai, budget thoda badha ke dekho."
        : "No phone in the sample data fits this budget — try a slightly higher budget.",
    offers: [],
    phones,
    category: false,
    budgetInr,
    storeLinks: [],
  };
}

// ---------- AI assistant (simple rules, koi API key nahi chahiye) ----------

type AiReply = {
  answer: string;
  compareQuery: string | null;
  compareBudgetInr: number | null;
  top5: { budgetInr: number; useCase: UseCase } | null;
};

function parseBudget(text: string): number | null {
  const k = text.match(/(\d+(?:\.\d+)?)\s*k\b/i);
  if (k) return Math.round(Number(k[1]) * 1000);
  const hazaar = text.match(/(\d+)\s*(?:hazaar|hazar|thousand)/i);
  if (hazaar) return Number(hazaar[1]) * 1000;
  const plain = text.replace(/,/g, "").match(/(\d{3,6})/);
  return plain ? Number(plain[1]) : null;
}

function askAssistant(question: string, lang: Lang): AiReply {
  const q = question.toLowerCase();
  const budget = parseBudget(q);
  const useCase: UseCase = /camera|photo|video/.test(q) ? "camera"
    : /gaming|game|bgmi|pubg/.test(q) ? "gaming"
    : /battery|backup/.test(q) ? "battery" : "overall";

  if (/phone|mobile|smartphone/.test(q)) {
    const b = budget ?? 20000;
    const top = top5Phones(b, useCase, lang).phones[0];
    return {
      answer: top
        ? lang === "hi"
          ? `${inr(b)} ke andar ${useCase} ke liye meri pehli pasand ${top.name} hai — ${inr(top.priceInr)} me, ★ ${top.rating} rating ke saath. ${top.why[useCase]} Neeche button se poori Top 5 list dekh lo.`
          : `Under ${inr(b)}, my first pick for ${useCase} is the ${top.name} at ${inr(top.priceInr)} with a ★ ${top.rating} rating. ${top.why[useCase]} Tap the button below for the full Top 5 list.`
        : lang === "hi" ? "Is budget me phone mushkil hai, budget thoda badhao." : "A phone in this budget is tough — try raising it a little.",
      compareQuery: null, compareBudgetInr: null, top5: { budgetInr: b, useCase },
    };
  }
  if (/power\s?bank|powerbank/.test(q)) {
    return {
      answer: lang === "hi"
        ? "Power bank lete waqt teen cheezein dekho — capacity (travel ke liye 20000mAh sahi hai), fast charging (18W ya usse upar), aur Type-C port. Redmi ka 20000mAh wala value for money hai. Neeche se price compare kar lo."
        : "For a power bank, check three things — capacity (20000mAh is right for travel), fast charging (18W or more), and a Type-C port. The Redmi 20000mAh is good value. Compare prices below.",
      compareQuery: "Redmi 20000mAh power bank", compareBudgetInr: budget, top5: null,
    };
  }
  if (/sunscreen/.test(q)) {
    return {
      answer: lang === "hi"
        ? "Sunscreen me SPF 50 aur PA++++ dekho, aur apni skin type ke hisaab se gel ya cream chuno. Roz subah lagana sabse zaroori hai. Neeche best rated options compare kar lo."
        : "Look for SPF 50 with PA++++, and pick gel or cream by your skin type. Applying it every morning matters most. Compare the best rated options below.",
      compareQuery: "sunscreen", compareBudgetInr: budget, top5: null,
    };
  }
  if (/earbud|airpods|buds|headphone/.test(q)) {
    return {
      answer: lang === "hi"
        ? "Earbuds me battery backup, call quality aur fit dekho. 1500 ke andar boAt Airdopes 141 aur realme Buds T110 dono achhe options hain. Neeche price compare kar lo."
        : "For earbuds, check battery backup, call quality and fit. Under ₹1,500, the boAt Airdopes 141 and realme Buds T110 are both good. Compare prices below.",
      compareQuery: "earbuds", compareBudgetInr: budget, top5: null,
    };
  }
  return {
    answer: lang === "hi"
      ? "Main phone, power bank, sunscreen aur earbuds jaise products me madad kar sakta hu. Budget ke saath poochho, jaise '20000 ke andar gaming phone' — ya neeche search me product ka naam likh do, main best deal dhoondh dunga."
      : "I can help with phones, power banks, sunscreen and earbuds. Ask with a budget, like 'gaming phone under 20000' — or type a product name in the search and I will find the best deal.",
    compareQuery: null, compareBudgetInr: null, top5: null,
  };
}

// ---------- chhote components ----------

function RankBadge({ rank }: { rank: number }) {
  return (
    <span aria-hidden="true" className={`font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${rank === 1 ? "bg-[#f5b301] text-black shadow-[0_6px_16px_rgba(245,179,1,0.45)]" : "bg-[var(--surface2)] text-[var(--text)]"}`}>
      #{rank}
    </span>
  );
}

function OfferCard({ offer, rank, t, budgetInr, isCheapest, isHighestRated, topLabel, savings }: {
  offer: Offer; rank: number; t: Strings; budgetInr: number | null;
  isCheapest: boolean; isHighestRated: boolean; topLabel: string; savings: number;
}) {
  const off = offer.mrpInr && offer.mrpInr > offer.priceInr ? Math.round((1 - offer.priceInr / offer.mrpInr) * 100) : 0;
  const best = rank === 1;
  return (
    <a href={offer.url} target="_blank" rel="noopener"
      className={`deal-card block rounded-[var(--radius)] border p-4 no-underline sm:p-5 ${best ? "border-[var(--accent)] bg-[var(--surface)] shadow-[0_0_0_2px_var(--accent),0_16px_40px_rgba(0,0,0,0.22)]" : "border-[var(--border)] bg-[var(--surface)]"}`}>
      <div className="flex items-start gap-3">
        <RankBadge rank={rank} />
        <div className="min-w-0 flex-1">
          <p className="font-display line-clamp-2 text-base font-bold leading-snug text-[var(--text)]">{offer.productName}</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--dim)]">
            <span className="font-bold text-[var(--text)]">{offer.store}</span>
            <span className="rounded-full bg-[color-mix(in_srgb,var(--amber)_16%,transparent)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--amber)]">
              ★ {offer.rating} ({offer.ratingCount.toLocaleString("en-IN")})
            </span>
            {best && <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--on-accent)]">{topLabel}</span>}
            {isHighestRated && !best && <span className="rounded-full bg-[var(--amber)] px-2 py-0.5 text-[11px] font-extrabold text-black">{t.highestRated}</span>}
            {isCheapest && !best && <span className="rounded-full border border-[var(--accent)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--accent)]">{t.lowestPrice}</span>}
            {off > 0 && <span className="font-bold text-[var(--amber)]">{off}% OFF</span>}
            {budgetInr ? (
              offer.priceInr <= budgetInr
                ? <span className="rounded-full bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--accent)]">✓ {t.withinBudget}</span>
                : <span className="rounded-full bg-[color-mix(in_srgb,var(--amber)_18%,transparent)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--amber)]">{t.overBudget(inr(offer.priceInr - budgetInr))}</span>
            ) : null}
          </p>
          {offer.note && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--dim)]">{offer.note}</p>}
        </div>
        <div className="shrink-0 text-right">
          <p className={`font-display text-[26px] font-extrabold leading-none ${best ? "text-[var(--accent)]" : "text-[var(--text)]"}`}>{inr(offer.priceInr)}</p>
          {offer.mrpInr && offer.mrpInr > offer.priceInr && <p className="mt-1 text-xs text-[var(--dim)] line-through">{inr(offer.mrpInr)}</p>}
          {isCheapest && savings > 0 && <p className="mt-1 text-xs font-bold text-[var(--amber)]">{t.savings(inr(savings))}</p>}
          <p className="mt-2.5 text-sm font-bold text-[var(--accent)]">{t.viewDeal}</p>
        </div>
      </div>
    </a>
  );
}

function PhoneCard({ phone, useCase, t }: { phone: Phone & { rank: number }; useCase: UseCase; t: Strings }) {
  return (
    <a href={phone.url} target="_blank" rel="noopener"
      className={`deal-card block rounded-[var(--radius)] border p-4 no-underline sm:p-5 ${phone.rank === 1 ? "border-[var(--accent)] bg-[var(--surface)] shadow-[0_0_0_2px_var(--accent),0_16px_40px_rgba(0,0,0,0.22)]" : "border-[var(--border)] bg-[var(--surface)]"}`}>
      <div className="flex items-start gap-3">
        <RankBadge rank={phone.rank} />
        <div className="min-w-0 flex-1">
          <p className="font-display text-base font-bold text-[var(--text)]">
            {phone.name}
            {phone.rank === 1 && <span className="ml-2 rounded-full bg-[var(--accent)] px-2 py-0.5 align-middle text-[11px] font-extrabold text-[var(--on-accent)]">{t.topPick}</span>}
          </p>
          <p className="mt-1">
            <span className="rounded-full bg-[color-mix(in_srgb,var(--amber)_16%,transparent)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--amber)]">
              ★ {phone.rating} ({phone.ratingCount.toLocaleString("en-IN")})
            </span>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">{phone.why[useCase]}</p>
          <p className="mt-1 text-xs text-[var(--dim)]">{phone.keySpecs}</p>
          <p className="mt-2.5 text-sm">
            <span className="font-display text-[22px] font-extrabold text-[var(--accent)]">{inr(phone.priceInr)}</span>
            <span className="ml-2 text-[var(--dim)]">{phone.store}</span>
            <span className="ml-2 font-bold text-[var(--accent)]">{t.viewDeal}</span>
          </p>
        </div>
      </div>
    </a>
  );
}

type HistoryItem = {
  id: number; title: string; kind: "compare" | "top5";
  query: string; budgetInr: number | null; useCase: UseCase; at: number; bestLine: string;
};

export default function App() {
  const [mode, setMode] = useState<Mode>("compare");
  const [query, setQuery] = useState("");
  const [queryError, setQueryError] = useState("");
  const [productBudget, setProductBudget] = useState("");
  const [budgetError, setBudgetError] = useState("");
  const [budget, setBudget] = useState(20000);
  const [customBudget, setCustomBudget] = useState("");
  const [top5Error, setTop5Error] = useState("");
  const [useCase, setUseCase] = useState<UseCase>("overall");
  const [result, setResult] = useState<Result | null>(null);
  const [resultUseCase, setResultUseCase] = useState<UseCase>("overall");
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [lang, setLang] = useState<Lang>(() => (saved("price-compare-lang") === "hi" ? "hi" : "en"));
  const [theme, setTheme] = useState<Theme>(() => {
    const s = saved("price-compare-theme");
    if (s === "dark" || s === "light") return s;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try { return JSON.parse(saved("price-compare-history") ?? "[]") as HistoryItem[]; } catch { return []; }
  });
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiChat, setAiChat] = useState<{ q: string; reply: AiReply }[]>([]);
  const resultRef = useRef<HTMLDivElement>(null);
  const t = STR[lang];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    store("price-compare-theme", theme);
  }, [theme]);
  useEffect(() => {
    document.documentElement.lang = lang;
    store("price-compare-lang", lang);
  }, [lang]);

  function pushHistory(item: Omit<HistoryItem, "id" | "at">) {
    setHistory((old) => {
      const next = [{ ...item, id: Date.now(), at: Date.now() }, ...old.filter((h) => h.title !== item.title)].slice(0, 3);
      store("price-compare-history", JSON.stringify(next));
      return next;
    });
  }

  function showResult(r: Result, kind: "compare" | "top5", q: string, uc: UseCase) {
    setResult(r);
    setResultUseCase(uc);
    setShowAnalysis(false);
    const bestLine = r.offers[0]
      ? `#1: ${inr(r.offers[0].priceInr)} · ${r.offers[0].store}`
      : r.phones[0] ? `#1: ${r.phones[0].name} · ${inr(r.phones[0].priceInr)}` : "";
    pushHistory({ title: r.title, kind, query: q, budgetInr: r.budgetInr, useCase: uc, bestLine });
    window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function parseBudgetInput(): number | null | undefined {
    const raw = productBudget.trim();
    if (!raw) { setBudgetError(""); return null; }
    const value = Number(raw);
    if (!Number.isInteger(value) || value < 50 || value > 1000000) { setBudgetError(t.budgetError); return undefined; }
    setBudgetError("");
    return value;
  }

  function runCompare(q: string, budgetInr: number | null) {
    showResult(looksLikeLink(q) ? judgeLink(q, budgetInr, lang) : searchProducts(q, budgetInr, lang), "compare", q, useCase);
  }

  function submitCompare(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (q.length < 2) { setQueryError(t.queryError); return; }
    const b = parseBudgetInput();
    if (b === undefined) return;
    setQueryError("");
    runCompare(q, b);
  }

  function runTop5(budgetInr: number, uc: UseCase) {
    showResult(top5Phones(budgetInr, uc, lang), "top5", "", uc);
  }

  function submitTop5() {
    const hasCustom = customBudget.length > 0;
    const custom = Number(customBudget);
    if (hasCustom && (!Number.isInteger(custom) || custom < 5000 || custom > 200000)) {
      setTop5Error(t.budgetError);
      return;
    }
    setTop5Error("");
    runTop5(hasCustom ? custom : budget, useCase);
  }

  function submitAi(e: FormEvent) {
    e.preventDefault();
    const q = aiQuestion.trim();
    if (q.length < 2) return;
    setAiChat((chat) => [...chat, { q, reply: askAssistant(q, lang) }]);
    setAiQuestion("");
  }

  const offers = result?.offers ?? [];
  const minPrice = offers.length ? Math.min(...offers.map((o) => o.priceInr)) : 0;
  const maxPrice = offers.length ? Math.max(...offers.map((o) => o.priceInr)) : 0;
  const maxRating = offers.length ? Math.max(...offers.map((o) => o.rating)) : 0;
  const bestPick = offers[0] ?? null;

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <main className="mx-auto w-full max-w-3xl px-4 pb-12 sm:px-6">
        <header className="sticky top-0 z-20 -mx-4 mb-8 flex flex-wrap items-center gap-3 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6">
          <span aria-hidden="true" className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-base font-extrabold text-[var(--on-accent)]">RV</span>
          <div className="min-w-0">
            <p className="font-display truncate text-base font-bold text-[var(--text)]">Rinku Vishwakarma</p>
            <p className="text-xs text-[var(--dim)]">{t.studentLine}</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="flex shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[var(--shadow-soft)]" role="group" aria-label="Language">
              {(["hi", "en"] as Lang[]).map((l) => (
                <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${lang === l ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)] hover:text-[var(--text)]"}`}>
                  {l === "hi" ? "Hindi" : "English"}
                </button>
              ))}
            </div>
            <button type="button" aria-pressed={theme === "dark"} aria-label="Theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:border-[var(--accent)]">
              {theme === "dark" ? (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              ) : (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              )}
            </button>
          </div>
        </header>

        <p className="animate-rise rise-1 mb-3 w-fit rounded-full border border-[var(--accent)] px-3 py-1 text-xs font-extrabold text-[var(--accent)]">
          Mera Project · Price Comparison Website
        </p>
        <h1 className="animate-rise rise-1 font-display text-[42px] font-extrabold leading-[1.05] tracking-tight text-[var(--text)] sm:text-6xl">
          {t.hero1}
          <br />
          <span className="hero-underline text-[var(--accent)]">{t.hero2}</span>
        </h1>
        <p className="animate-rise rise-2 mt-3 max-w-xl text-base leading-relaxed text-[var(--dim)]">{t.intro}</p>

        <div className="animate-rise rise-2 mt-5 flex flex-wrap gap-2" aria-hidden="true">
          {STORES.map((s) => (
            <span key={s} className="rounded-full bg-[var(--surface2)] px-3 py-1 text-xs font-bold text-[var(--dim)]">{s}</span>
          ))}
        </div>

        <div className="animate-rise rise-3 mt-7 grid grid-cols-3 gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow-soft)]" role="tablist">
          {([["compare", t.compareTab], ["top5", t.top5Tab], ["ai", `✦ ${t.aiTab}`]] as [Mode, string][]).map(([m, label]) => (
            <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => setMode(m)}
              className={`whitespace-nowrap rounded-full px-1 py-2.5 text-xs font-bold sm:px-2 sm:text-sm ${mode === m ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"}`}>
              {label}
            </button>
          ))}
        </div>

        {mode === "compare" ? (
          <form onSubmit={submitCompare} className="animate-rise rise-3 mt-5">
            <p className="text-sm leading-relaxed text-[var(--dim)]">{t.compareSubtitle}</p>
            <div className="mt-3 flex gap-2">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.productPlaceholder}
                className="search-input min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-base text-[var(--text)] outline-none focus:border-[var(--accent)]" />
              <button type="submit" className="btn-primary font-display shrink-0 rounded-full bg-[var(--accent)] px-7 py-4 text-base font-extrabold text-[var(--on-accent)]">
                {t.compareBtn}
              </button>
            </div>
            {queryError && <p className="mt-2 text-sm font-medium text-[var(--amber)]">{queryError}</p>}
            {!queryError && looksLikeLink(query) && <p className="mt-2 text-sm font-bold text-[var(--accent)]">🔗 {t.linkDetected}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              <label htmlFor="product-budget" className="text-sm font-bold text-[var(--text)]">{t.budgetLabel}</label>
              <input id="product-budget" value={productBudget} inputMode="numeric" placeholder={t.budgetPlaceholder}
                onChange={(e) => { setProductBudget(e.target.value.replace(/[^0-9]/g, "")); setBudgetError(""); }}
                className="w-36 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--text)] outline-none focus:border-[var(--accent)]" />
              <span className="text-xs text-[var(--dim)]">{t.budgetHint}</span>
            </div>
            {budgetError && <p className="mt-2 text-sm font-medium text-[var(--amber)]">{budgetError}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              {EXAMPLES.map((ex) => (
                <button key={ex} type="button"
                  onClick={() => { const b = parseBudgetInput(); if (b === undefined) return; setQuery(ex); setQueryError(""); runCompare(ex, b); }}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--dim)] hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--text)]">
                  {ex}
                </button>
              ))}
            </div>
          </form>
        ) : mode === "top5" ? (
          <div className="animate-rise rise-3 mt-5">
            <p className="text-sm leading-relaxed text-[var(--dim)]">{t.top5Subtitle}</p>
            <p className="mt-4 text-sm font-bold text-[var(--text)]">{t.budgetQ}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {BUDGETS.map((b) => (
                <button key={b} type="button" aria-pressed={budget === b && !customBudget}
                  onClick={() => { setBudget(b); setCustomBudget(""); }}
                  className={`rounded-full px-4 py-2 text-sm font-bold hover:-translate-y-0.5 ${budget === b && !customBudget ? "bg-[var(--accent)] text-[var(--on-accent)] shadow-[var(--shadow-soft)]" : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"}`}>
                  {lang === "en" ? `${t.upTo} ${inr(b)}` : `${inr(b)} ${t.upTo}`}
                </button>
              ))}
              <input inputMode="numeric" value={customBudget} placeholder={t.customBudgetPlaceholder}
                onChange={(e) => { setCustomBudget(e.target.value.replace(/[^0-9]/g, "")); setTop5Error(""); }}
                className="w-36 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]" />
            </div>
            {top5Error && <p className="mt-2 text-sm font-medium text-[var(--amber)]">{top5Error}</p>}
            <p className="mt-4 text-sm font-bold text-[var(--text)]">{t.useCaseQ}</p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {USE_CASES.map((u) => (
                <button key={u.key} type="button" aria-pressed={useCase === u.key} onClick={() => setUseCase(u.key)}
                  className={`rounded-[var(--radius)] p-3.5 text-left hover:-translate-y-0.5 ${useCase === u.key ? "bg-[var(--accent)] text-[var(--on-accent)] shadow-[var(--shadow-soft)]" : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"}`}>
                  <span className="font-display block text-base font-bold">{u.label}</span>
                  <span className={`mt-0.5 block text-xs ${useCase === u.key ? "" : "text-[var(--dim)]"}`}>{t.hints[u.key]}</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={submitTop5}
              className="btn-primary font-display mt-5 w-full rounded-[var(--radius)] bg-[var(--accent)] px-5 py-4 text-base font-extrabold text-[var(--on-accent)]">
              {t.showTop5}
            </button>
          </div>
        ) : (
          <div className="animate-rise rise-3 mt-5">
            <p className="text-sm leading-relaxed text-[var(--dim)]">{t.aiSubtitle}</p>
            {aiChat.length > 0 && (
              <div className="mt-4 space-y-3">
                {aiChat.map((msg, i) => (
                  <div key={i} className="space-y-2">
                    <p className="ml-auto w-fit max-w-[90%] rounded-[var(--radius)] bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--on-accent)]">{msg.q}</p>
                    <div className="w-fit max-w-[95%] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-soft)]">
                      <p className="text-sm leading-relaxed text-[var(--text)]">{msg.reply.answer}</p>
                      {msg.reply.compareQuery && (
                        <button type="button"
                          onClick={() => { setMode("compare"); setQuery(msg.reply.compareQuery ?? ""); runCompare(msg.reply.compareQuery ?? "", msg.reply.compareBudgetInr); }}
                          className="btn-primary font-display mt-3 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-extrabold text-[var(--on-accent)]">
                          {t.aiCompareThis}: {msg.reply.compareQuery}
                        </button>
                      )}
                      {msg.reply.top5 && (
                        <button type="button"
                          onClick={() => { if (msg.reply.top5) runTop5(msg.reply.top5.budgetInr, msg.reply.top5.useCase); }}
                          className="btn-primary font-display mt-3 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-extrabold text-[var(--on-accent)]">
                          {t.aiShowTop5}: {inr(msg.reply.top5.budgetInr)} · {msg.reply.top5.useCase}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <form onSubmit={submitAi} className="mt-4">
              <div className="flex gap-2">
                <input value={aiQuestion} onChange={(e) => setAiQuestion(e.target.value)} placeholder={t.aiPlaceholder}
                  className="search-input min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-base text-[var(--text)] outline-none focus:border-[var(--accent)]" />
                <button type="submit" className="btn-primary font-display shrink-0 rounded-full bg-[var(--accent)] px-6 py-4 text-base font-extrabold text-[var(--on-accent)]">
                  {t.aiAsk}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.aiSuggestions.map((sug) => (
                  <button key={sug} type="button"
                    onClick={() => setAiChat((chat) => [...chat, { q: sug, reply: askAssistant(sug, lang) }])}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--dim)] hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--text)]">
                    {sug}
                  </button>
                ))}
              </div>
            </form>
          </div>
        )}

        <div ref={resultRef} className="scroll-mt-4">
          {result && (
            <section className="mt-6">
              <h2 className="font-display mb-3 text-xl font-bold text-[var(--text)]">{result.title}</h2>
              <div className="space-y-3">
                {result.summary && (
                  <p className="rounded-[var(--radius)] bg-[var(--surface2)] p-4 text-sm font-medium text-[var(--text)]">{result.summary}</p>
                )}
                {offers.length > 0 && (
                  <p className="px-1 text-xs font-extrabold uppercase tracking-wider text-[var(--dim)]">
                    {result.category ? t.rankedCategory : t.rankedSpecific}
                  </p>
                )}
                {offers.map((offer, i) => (
                  <OfferCard key={`${offer.store}-${offer.productName}`} offer={offer} rank={i + 1} t={t}
                    budgetInr={result.budgetInr}
                    isCheapest={offers.length > 1 && offer.priceInr === minPrice}
                    isHighestRated={offers.length > 1 && offer.rating === maxRating}
                    topLabel={result.category ? t.bestRated : t.bestDeal}
                    savings={offers.length > 1 ? maxPrice - minPrice : 0} />
                ))}
                {result.phones.map((phone) => (
                  <PhoneCard key={phone.name} phone={phone} useCase={resultUseCase} t={t} />
                ))}
                {result.storeLinks.length > 0 && (
                  <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
                    <p className="text-sm text-[var(--dim)]">{t.noMatch}</p>
                    <p className="font-display mt-3 text-sm font-bold text-[var(--text)]">{t.storeSearch}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {result.storeLinks.map((s) => (
                        <a key={s.store} href={s.url} target="_blank" rel="noopener"
                          className="rounded-full border border-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--accent)] no-underline hover:-translate-y-0.5">
                          {s.store} →
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                {(offers.length > 0 || result.phones.length > 0) && (
                  showAnalysis ? (
                    <div className="rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4 shadow-[var(--shadow-soft)]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-extrabold text-[var(--on-accent)]">✦ {t.aiVerdict}</span>
                        <span className="text-sm font-bold text-[var(--text)]">
                          {t.aiBestPick}: {bestPick ? `${bestPick.productName} (${bestPick.store})` : result.phones[0]?.name}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
                        {bestPick
                          ? lang === "hi"
                            ? `#1 wali deal price aur rating dono me sabse balanced hai — ${inr(bestPick.priceInr)} me ★ ${bestPick.rating} rating (${bestPick.ratingCount.toLocaleString("en-IN")} reviews). ${offers.length > 1 && maxPrice > minPrice ? `Sabse mehngi deal se ${inr(maxPrice - bestPick.priceInr)} tak ki bachat hai.` : ""}`
                            : `The #1 deal has the best balance of price and rating — ${inr(bestPick.priceInr)} with a ★ ${bestPick.rating} rating (${bestPick.ratingCount.toLocaleString("en-IN")} reviews). ${offers.length > 1 && maxPrice > minPrice ? `You save up to ${inr(maxPrice - bestPick.priceInr)} versus the priciest deal.` : ""}`
                          : result.phones[0]?.why[resultUseCase]}
                      </p>
                      <p className="mt-2 text-xs font-medium text-[var(--amber)]">{t.aiCaution}: {t.priceNote}</p>
                    </div>
                  ) : (
                    <button type="button" onClick={() => setShowAnalysis(true)}
                      className="font-display w-full rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] px-5 py-3 text-sm font-extrabold text-[var(--accent)]">
                      ✦ {t.aiAnalyze}
                    </button>
                  )
                )}
                <p className="px-1 text-xs text-[var(--dim)]">{t.priceNote}</p>
              </div>
            </section>
          )}
        </div>

        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-[var(--text)]">{t.history}</h2>
          {history.length === 0 && <p className="mt-2 text-sm text-[var(--dim)]">{t.historyEmpty}</p>}
          <div className="mt-3 space-y-2">
            {history.slice(0, 3).map((h) => (
              <div key={h.id} className="flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]">
                <button type="button" className="min-w-0 flex-1 text-left"
                  onClick={() => {
                    if (h.kind === "top5" && h.budgetInr) runTop5(h.budgetInr, h.useCase);
                    else runCompare(h.query, h.budgetInr);
                  }}>
                  <span className="block truncate text-sm font-bold text-[var(--text)]">{h.title}</span>
                  <span className="mt-0.5 block text-xs text-[var(--dim)]">
                    {h.bestLine} · {new Date(h.at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                  </span>
                </button>
                <button type="button" aria-label="Delete"
                  onClick={() => setHistory((old) => {
                    const next = old.filter((x) => x.id !== h.id);
                    store("price-compare-history", JSON.stringify(next));
                    return next;
                  })}
                  className="shrink-0 rounded-full px-3 py-2 text-sm font-bold text-[var(--dim)]">
                  ✕
                </button>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-12 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
          <span aria-hidden="true" className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-extrabold text-[var(--on-accent)]">RV</span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-[var(--text)]">{t.madeBy} Rinku Vishwakarma</p>
            <p className="text-xs text-[var(--dim)]">B.Tech · Data Science + AI · SRMU, Barabanki</p>
          </div>
          <p className="ml-auto text-xs text-[var(--dim)]">© 2026 · Price Comparison Website</p>
        </footer>
      </main>
    </div>
  );
}
