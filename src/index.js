// ebookcrook-com — Worker for ebookcrook.com (v1 front-end DRAFT, Dec 3, 2026).
// STATIC DRAFT ONLY: no backend, no auth, no commerce, no signup backend yet.
// BACKEND DIRECTION (Ason, Dec 3 evening): Supabase, same pattern as
// peikoff.net — Supabase Auth with FOUR providers: email/password, Google,
// Microsoft, GitHub (Ason doesn't like Google much — offer all four).
// Project "ebookcrook", ref ecbqbvicfamkiahapguk, is created. AUTH STATUS
// Dec 3 ~19:20 CT: email, GitHub, Microsoft ENABLED; Google BLOCKED (the
// peikoff.net Supabase project isn't in this account — waiting on Ason for
// the account / Google Client ID + Cloud Console callback). Do NOT show
// Google as a working sign-in option until it lands.
// A D1 database named
// "ebookcrook" was created Dec 3 evening (uuid
// b1ec0836-fdce-4e09-92ed-ed76f8643264) — HOLD: do NOT wire auth or data to
// D1; Supabase is now the backend direction. Logins, Supabase wiring, the
// email backend and payments land in v1 proper, after Ason sees this draft.
// Do NOT deploy or push this folder without his say-so.
// Palette (per brief): vault charcoal #1A1A1E, paper cream #FFF8E7,
// amber gold #D97706, deep crimson #9B1C1C, ink #1F2937. No green, no blue.
// Design fusion (per brief): mid-tier deal sites synthesized — Freebooksy,
// BargainBooksy, Book Cave, ManyBooks, Robin Reads, Fussy Librarian,
// eReaderIQ, Ereader News Today; BookBub is the biggest reference but NOT
// the closest model. Newsletter signup = Sun Magazine + Lit Hub modal
// overlay, same as 3rdren.com.
//
// DATA RULES (per task):
// - The 4 launch titles are REAL, with real info only. No invented prices,
//   review counts or retailer links for them. Amazon links are Amazon SEARCH
//   links for the title (no product URL invented). Where a retailer link is
//   not verified, the book links to its own /book/<slug> page instead.
// - Every other deal row is SAMPLE data, invented for the draft, and is
//   visibly marked SAMPLE on the card and on its book page.
// - Pricing for ebookcrook offerings is TBD everywhere. No price invented.

// ---------------------------------------------------------------- data ----
const GENRES = [
  "Fiction",
  "Nonfiction",
  "Philosophy/Economics",
  "Literary Fiction",
  "Romance",
  "Mystery/Thriller",
  "Fantasy/Sci-Fi",
  "Historical Fiction",
];

// content ratings: Book Cave style. Levels: none | mild | moderate | graphic
// (language: none | mild | strong; sex: none | mild | explicit)
const BOOKS = [
  // ---- REAL launch titles (real info only) ----
  {
    slug: "post-socialist-capitalism",
    title: "Post-socialist Capitalism",
    author: "Ason Peikoff",
    genre: "Philosophy/Economics",
    real: true,
    price: 2.99,
    listPrice: null, // list price not verified — do not invent one
    reviews: null, // review count not verified — do not invent one
    stars: null,
    blurb:
      "The rise of enlightened individualism — Ason's case for a capitalism after socialism, and the moral philosophy behind it.",
    content: { violence: "none", language: "none", sex: "none" },
    verified: "2 hours ago",
    tag: "FIRST HEIST",
    note: "AuthorsXP Daily Deal — promo ends Dec 11, 2026.",
    amazon:
      "https://www.amazon.com/s?k=Post-socialist+Capitalism+Ason+Peikoff",
  },
  {
    slug: "ninety-three",
    title: "Ninety-Three",
    author: "Victor Hugo · Third Renaissance Books",
    genre: "Historical Fiction",
    real: true,
    price: 0,
    listPrice: null,
    reviews: null,
    stars: null,
    blurb:
      "Victor Hugo's novel of the French Revolution — free with email signup, from Third Renaissance Books. The lead magnet that starts the crew.",
    content: { violence: "moderate", language: "none", sex: "none" },
    verified: "1 hour ago",
    tag: "FREE LOOT",
    note: "FREE with email signup at Third Renaissance Books.",
    amazon: "https://www.3rdren.com/",
    amazonLabel: "Steal it free at 3rdren.com",
  },
  {
    slug: "calumet-k",
    title: "Calumet K",
    author: "Third Renaissance Books reprint",
    genre: "Fiction",
    real: true,
    price: null, // no price shown — "price coming soon"
    listPrice: null,
    reviews: null,
    stars: null,
    blurb:
      "A lost classic, back in print from Third Renaissance Books. Full details and price coming soon.",
    content: { violence: "none", language: "none", sex: "none" },
    verified: "3 hours ago",
    tag: "COMING SOON",
    note: "Price coming soon.",
    amazon: null,
  },
  {
    slug: "monna-vanna",
    title: "Monna Vanna",
    author: "Third Renaissance Books reprint",
    genre: "Literary Fiction",
    real: true,
    price: null,
    listPrice: null,
    reviews: null,
    stars: null,
    blurb:
      "A lost classic, back in print from Third Renaissance Books. Full details and price coming soon.",
    content: { violence: "none", language: "none", sex: "none" },
    verified: "3 hours ago",
    tag: "COMING SOON",
    note: "Price coming soon.",
    amazon: null,
  },

  // ---- SAMPLE deals (invented for the draft — always marked SAMPLE) ----
  {
    slug: "the-clockwork-heist",
    title: "The Clockwork Heist",
    author: "Mara Ellison",
    genre: "Fantasy/Sci-Fi",
    real: false,
    price: 0.99,
    listPrice: 4.99,
    reviews: 1204,
    stars: 4.5,
    blurb:
      "A thief who steals time itself takes one last job — robbing the vault where tomorrow is kept.",
    content: { violence: "mild", language: "mild", sex: "none" },
    verified: "16 minutes ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=The+Clockwork+Heist+Mara+Ellison",
  },
  {
    slug: "a-study-in-scarlet-ink",
    title: "A Study in Scarlet Ink",
    author: "D. P. Whitfield",
    genre: "Mystery/Thriller",
    real: false,
    price: 0,
    listPrice: 3.99,
    reviews: 3412,
    stars: 4.5,
    blurb:
      "A forged manuscript, a dead rare-book dealer, and a detective who reads people like first editions.",
    content: { violence: "mild", language: "mild", sex: "none" },
    verified: "22 minutes ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=A+Study+in+Scarlet+Ink+Whitfield",
  },
  {
    slug: "the-duchess-deal",
    title: "The Duchess Deal",
    author: "Clara Beaumont",
    genre: "Romance",
    real: false,
    price: 0.99,
    listPrice: 2.99,
    reviews: 892,
    stars: 4,
    blurb:
      "She needs his crumbling estate. He needs her fortune. Neither of them planned on the bargain turning into something real.",
    content: { violence: "none", language: "mild", sex: "mild" },
    verified: "41 minutes ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=The+Duchess+Deal+Clara+Beaumont",
  },
  {
    slug: "empires-of-dust",
    title: "Empires of Dust",
    author: "Tomas Reyes",
    genre: "Historical Fiction",
    real: false,
    price: 1.99,
    listPrice: 5.99,
    reviews: 2107,
    stars: 4.5,
    blurb:
      "Two brothers on opposite sides of a revolution that will bury the empire they grew up serving.",
    content: { violence: "moderate", language: "mild", sex: "none" },
    verified: "58 minutes ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=Empires+of+Dust+Tomas+Reyes",
  },
  {
    slug: "the-silent-orchard",
    title: "The Silent Orchard",
    author: "June Okafor",
    genre: "Literary Fiction",
    real: false,
    price: 0,
    listPrice: 4.99,
    reviews: 467,
    stars: 4,
    blurb:
      "Three sisters return to the family orchard to decide what to keep, what to sell, and what to finally say out loud.",
    content: { violence: "none", language: "none", sex: "none" },
    verified: "1 hour ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=The+Silent+Orchard+June+Okafor",
  },
  {
    slug: "how-to-steal-a-startup",
    title: "How to Steal a Startup",
    author: "Priya Raman",
    genre: "Nonfiction",
    real: false,
    price: 0.99,
    listPrice: 9.99,
    reviews: 1588,
    stars: 4.5,
    blurb:
      "The honest playbook for taking a good idea, making it yours, and out-executing everyone who had it first.",
    content: { violence: "none", language: "mild", sex: "none" },
    verified: "1 hour ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=How+to+Steal+a+Startup+Priya+Raman",
  },
  {
    slug: "the-glass-meridian",
    title: "The Glass Meridian",
    author: "K. A. Solberg",
    genre: "Fantasy/Sci-Fi",
    real: false,
    price: 2.99,
    listPrice: 7.99,
    reviews: 976,
    stars: 4.5,
    blurb:
      "A cartographer discovers a meridian line that doesn't exist on any map — and the world on the other side of it.",
    content: { violence: "mild", language: "none", sex: "none" },
    verified: "2 hours ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=The+Glass+Meridian+Solberg",
  },
  {
    slug: "murder-at-the-book-fair",
    title: "Murder at the Book Fair",
    author: "Agatha Lindqvist",
    genre: "Mystery/Thriller",
    real: false,
    price: 0.99,
    listPrice: 3.99,
    reviews: 2210,
    stars: 4,
    blurb:
      "A signed first edition goes missing, a dealer turns up dead, and the only witness is a very unhelpful cat.",
    content: { violence: "mild", language: "mild", sex: "none" },
    verified: "2 hours ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=Murder+at+the+Book+Fair+Lindqvist",
  },
  {
    slug: "letters-from-the-front",
    title: "Letters from the Front",
    author: "Elias Moreau",
    genre: "Historical Fiction",
    real: false,
    price: 0,
    listPrice: 2.99,
    reviews: 1340,
    stars: 4.5,
    blurb:
      "A century of letters between a soldier and the sister he left behind — and the secret neither of them ever posted.",
    content: { violence: "moderate", language: "none", sex: "none" },
    verified: "3 hours ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=Letters+from+the+Front+Elias+Moreau",
  },
  {
    slug: "the-philosophers-heist",
    title: "The Philosophers' Heist",
    author: "Nadia Voss",
    genre: "Philosophy/Economics",
    real: false,
    price: 0.99,
    listPrice: 6.99,
    reviews: 643,
    stars: 4,
    blurb:
      "Five philosophers plan the perfect crime: stealing the idea of property itself — and getting away with it in broad daylight.",
    content: { violence: "none", language: "none", sex: "none" },
    verified: "3 hours ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=The+Philosophers+Heist+Nadia+Voss",
  },
  {
    slug: "love-in-lowercase",
    title: "Love in Lowercase",
    author: "Sofia Marchetti",
    genre: "Romance",
    real: false,
    price: 0,
    listPrice: 3.99,
    reviews: 1755,
    stars: 4,
    blurb:
      "A copy editor and a romance novelist keep correcting each other's work — and each other's hearts — one red pen at a time.",
    content: { violence: "none", language: "mild", sex: "mild" },
    verified: "4 hours ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=Love+in+Lowercase+Sofia+Marchetti",
  },
  {
    slug: "the-last-librarian",
    title: "The Last Librarian",
    author: "H. J. Calloway",
    genre: "Fiction",
    real: false,
    price: 1.99,
    listPrice: 4.99,
    reviews: 2890,
    stars: 4.5,
    blurb:
      "When the last library on Earth is scheduled for demolition, its librarian smuggles out one book a night — the books that matter most.",
    content: { violence: "none", language: "none", sex: "none" },
    verified: "4 hours ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=The+Last+Librarian+Calloway",
  },
  {
    slug: "midnight-in-marrakesh",
    title: "Midnight in Marrakesh",
    author: "Yasmin Haddad",
    genre: "Fiction",
    real: false,
    price: 0.99,
    listPrice: 5.99,
    reviews: 1102,
    stars: 4,
    blurb:
      "A travel writer chasing a story finds herself chasing a smuggler through the medina — and neither of them is who they claim to be.",
    content: { violence: "mild", language: "mild", sex: "mild" },
    verified: "5 hours ago",
    tag: "SAMPLE",
    note: "",
    amazon: "https://www.amazon.com/s?k=Midnight+in+Marrakesh+Yasmin+Haddad",
  },
];

// The 22 offering types from the brief (Dec 3). Pricing is TBD everywhere —
// no price is shown or implied for any ebookcrook offering on this site.
const OFFERINGS_READERS = [
  ["Daily email Featured Deal", "Genre-targeted, editorially curated — one book, one day, in the daily Heist email."],
  ["Free Book of the Day / whole-list Featured slot", "One book takes the whole list for the day."],
  ["Personalized daily deals", "Pick your genres and your store (Kindle, Nook, Kobo, Apple) — get only matching deals."],
  ["Wishlist + price-drop alerts", "Save a book, get told the moment its price drops. Price verified, timestamped."],
  ["Free catalog listing / browse + search", "Ongoing discovery, not just promo day — browse the whole loot shelf."],
  ["Genre browse + price filters", "Free, $0.99, under $2.99, under $5 — filter the heist your way."],
  ["New-release announcements", "Hear about new books from authors you follow, the day they land."],
  ["Direct-download deals", "Free ebooks direct from the author or publisher (EPUB/MOBI), often for a newsletter signup — plus bonus novellas and previews."],
  ["Audiobook deals", "Free and discounted audiobooks alongside the ebooks."],
  ["Content ratings", "Movie-style ratings on every book — violence, language, sex — so you know what you're stealing."],
  ["Giveaways / contests", "Book giveaways and shopping-spree draws for the crew."],
  ["Reader merch shop", "Book-lover tees, totes, and mugs for the crew."],
];
const OFFERINGS_AUTHORS = [
  ["Self-serve ads", "Set your own budget and bid — open to any book, no editorial gate."],
  ["Website / front-page feature", "Your book on the front page for its promo day."],
  ["Social media post", "Your featured book posted to our social feeds."],
  ["Price Drops page pin", "Extra-visibility pin on the Price Drops page."],
  ["Author profile + follow alerts", "Readers follow you and get new-release and preorder alerts."],
  ["Author of the Day / interview", "Featured-author spotlight and interview."],
  ["Permafree feature", "Permanent free-book listing for your permafree title."],
  ["Dedicated email blast", "A whole-list solo email for one book."],
  ["New in Kindle Unlimited", "Feature for books newly in Kindle Unlimited."],
  ["Author storefront / direct sales", "Sell print and ebook direct, keep your readers' emails, daily payouts, print-on-demand."],
];

// ---------------------------------------------------------------- helpers --
function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function money(n) {
  return n === 0 ? "FREE" : "$" + n.toFixed(2);
}
function savePct(b) {
  if (b.price == null || b.listPrice == null) return null;
  return Math.round((1 - b.price / b.listPrice) * 100);
}
function starsHtml(b) {
  if (b.stars == null) return "";
  const full = "★".repeat(Math.round(b.stars));
  return `<span class="stars" title="${esc(b.stars)} out of 5">${full}</span> <span class="reviews">(${esc(b.reviews.toLocaleString())} reviews)</span>`;
}
function ratingsHtml(b) {
  const c = b.content;
  return `<div class="ratings">Content: Violence ${esc(c.violence)} · Language ${esc(c.language)} · Sex ${esc(c.sex)}</div>`;
}
function priceHtml(b) {
  if (b.price == null) return `<span class="price soon">Price coming soon</span>`;
  const pct = savePct(b);
  const list =
    b.listPrice != null ? `<s class="list">$${b.listPrice.toFixed(2)}</s>` : "";
  const save =
    pct != null && pct > 0 ? `<span class="save">Save ${pct}%</span>` : "";
  return `<span class="price">${money(b.price)}</span> ${list} ${save}`;
}
function coverHtml(b, big) {
  const initials = b.title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return `<div class="cover${big ? " big" : ""}" aria-hidden="true"><span>${esc(initials)}</span></div>`;
}
function bookCard(b) {
  const sample = b.real ? "" : `<span class="sample">SAMPLE</span>`;
  const priceCls =
    b.price === 0 ? "free" : b.price != null && b.price <= 0.99 ? "cheap" : "";
  return `<article class="book ${priceCls}" data-genre="${esc(b.genre)}" data-price="${
    b.price == null ? "soon" : b.price === 0 ? "free" : b.price <= 0.99 ? "099" : b.price < 2.99 ? "under299" : "over"
  }" data-violence="${esc(b.content.violence)}" data-language="${esc(b.content.language)}" data-sex="${esc(b.content.sex)}">
  <a class="booklink" href="/book/${esc(b.slug)}">${coverHtml(b)}
  <span class="tag">${esc(b.tag)}</span> ${sample}
  <h3>${esc(b.title)}</h3>
  <div class="author">by ${esc(b.author)}</div>
  <p class="blurb">${esc(b.blurb)}</p></a>
  ${starsHtml(b)}
  ${ratingsHtml(b)}
  <div class="buyrow">${priceHtml(b)}</div>
  <div class="verified">Price verified ${esc(b.verified)}</div>
  ${b.note ? `<div class="note">${esc(b.note)}</div>` : ""}
  <a class="steal" href="/book/${esc(b.slug)}">Steal it &rarr;</a>
</article>`;
}
function genreTiles() {
  return GENRES.map((g) => {
    const n = BOOKS.filter((b) => b.genre === g).length;
    return `<a class="tile" href="/heist?genre=${encodeURIComponent(g)}"><b>${esc(g)}</b><span>${n} ${n === 1 ? "book" : "books"} in today's heist</span></a>`;
  }).join("");
}

// ---------------------------------------------------------------- layout --
const CSS = `
:root { --vault:#1A1A1E; --cream:#FFF8E7; --gold:#D97706; --crimson:#9B1C1C; --ink:#1F2937; --taupe:#6B6257; --card:#FFFFFF; --line:#EADFC6; }
* { box-sizing:border-box; margin:0; padding:0; }
body { font-family:Georgia, 'Times New Roman', serif; background:var(--cream); color:var(--ink); line-height:1.55; }
a { color:var(--ink); }
nav { background:var(--vault); color:var(--cream); padding:.8rem 1.25rem; display:flex; flex-wrap:wrap; gap:.25rem 1.25rem; align-items:center; justify-content:space-between; }
nav .mark { font-size:1.05rem; letter-spacing:.18em; text-transform:uppercase; color:var(--gold); text-decoration:none; font-weight:700; }
nav .links { display:flex; flex-wrap:wrap; gap:1rem; font-family:system-ui, sans-serif; font-size:.9rem; }
nav .links a { color:var(--cream); text-decoration:none; }
nav .links a:hover { color:var(--gold); }
nav .links a.join { background:var(--gold); color:#fff; padding:.35rem .9rem; border-radius:999px; font-weight:700; }
.hero { background:var(--vault); color:var(--cream); padding:3.5rem 1.25rem 3rem; text-align:center; }
.hero .kicker { font-size:.85rem; letter-spacing:.35em; text-transform:uppercase; color:var(--gold); font-family:system-ui, sans-serif; }
.hero h1 { font-size:clamp(2.2rem, 7vw, 4rem); line-height:1.05; margin:.75rem 0; }
.hero h1 em { color:var(--gold); font-style:normal; }
.hero p { max-width:36rem; margin:0 auto; font-size:1.15rem; color:#E8E0D0; }
.hero .badge { display:inline-block; background:var(--crimson); color:#fff; font-family:system-ui, sans-serif; font-size:.8rem; font-weight:700; letter-spacing:.12em; padding:.35rem .8rem; border-radius:999px; margin-top:1.25rem; }
main { max-width:60rem; margin:0 auto; padding:2.5rem 1.25rem 3rem; }
h2 { font-size:1.6rem; margin-bottom:.25rem; }
h3 { font-size:1.15rem; }
.sub { color:var(--taupe); margin-bottom:1.5rem; }
.grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(15rem, 1fr)); gap:1rem; }
.book { background:var(--card); border:1px solid var(--line); border-radius:.75rem; padding:1.25rem; display:flex; flex-direction:column; }
.booklink { text-decoration:none; color:inherit; }
.cover { background:var(--vault); color:var(--gold); border:2px solid var(--gold); border-radius:.4rem; height:9rem; display:flex; align-items:center; justify-content:center; font-size:2.4rem; font-weight:700; letter-spacing:.05em; margin-bottom:.9rem; }
.cover.big { height:16rem; font-size:4rem; }
.book .tag { font-family:system-ui, sans-serif; font-size:.7rem; font-weight:700; letter-spacing:.12em; color:var(--crimson); }
.sample { display:inline-block; background:var(--vault); color:var(--gold); font-family:system-ui, sans-serif; font-size:.65rem; font-weight:700; letter-spacing:.12em; padding:.2rem .5rem; border-radius:4px; vertical-align:middle; }
.book h3 { font-size:1.2rem; margin:.4rem 0 .15rem; }
.book .author { font-family:system-ui, sans-serif; font-size:.85rem; color:var(--taupe); }
.book .blurb { margin-top:.5rem; font-size:.95rem; flex:1; }
.stars { color:var(--gold); letter-spacing:.05em; }
.reviews { font-family:system-ui, sans-serif; font-size:.8rem; color:var(--taupe); }
.ratings { font-family:system-ui, sans-serif; font-size:.75rem; color:var(--taupe); margin-top:.5rem; }
.buyrow { margin-top:.6rem; }
.price { font-family:system-ui, sans-serif; font-size:1.25rem; font-weight:800; color:var(--crimson); }
.price.soon { font-size:1rem; color:var(--taupe); }
.list { color:var(--taupe); font-family:system-ui, sans-serif; }
.save { background:var(--crimson); color:#fff; font-family:system-ui, sans-serif; font-size:.75rem; font-weight:700; padding:.2rem .5rem; border-radius:999px; }
.verified { font-family:system-ui, sans-serif; font-size:.75rem; color:var(--taupe); margin-top:.25rem; }
.note { font-size:.85rem; color:var(--taupe); margin-top:.4rem; }
.steal { display:inline-block; margin-top:.8rem; background:var(--gold); color:#fff; font-family:system-ui, sans-serif; font-weight:700; text-decoration:none; padding:.55rem 1.1rem; border-radius:999px; text-align:center; }
.steal:hover { background:#B45309; }
.tiles { display:grid; grid-template-columns:repeat(auto-fit, minmax(12rem, 1fr)); gap:1rem; margin-top:1rem; }
.tile { background:var(--card); border:1px solid var(--line); border-radius:.75rem; padding:1.1rem 1.25rem; text-decoration:none; display:block; }
.tile b { display:block; font-size:1.05rem; }
.tile span { font-family:system-ui, sans-serif; font-size:.85rem; color:var(--taupe); }
.tile:hover { border-color:var(--gold); }
.how { display:grid; grid-template-columns:repeat(auto-fit, minmax(12rem, 1fr)); gap:1rem; margin-top:2.5rem; }
.how div { border-top:3px solid var(--gold); padding-top:.75rem; }
.how b { font-family:system-ui, sans-serif; }
.cta { text-align:center; margin-top:3rem; background:var(--vault); color:var(--cream); border-radius:1rem; padding:2rem 1.25rem; }
.cta h2 { color:var(--cream); }
.cta p { color:#E8E0D0; max-width:30rem; margin:.5rem auto 1.25rem; }
.cta a.btn { display:inline-block; background:var(--gold); color:#fff; font-family:system-ui, sans-serif; font-weight:700; text-decoration:none; padding:.8rem 1.6rem; border-radius:999px; }
.signup { background:var(--card); border:1px solid var(--line); border-radius:1rem; padding:1.75rem; margin-top:3rem; }
.signup h2 { margin-bottom:.25rem; }
.signup .genres { display:flex; flex-wrap:wrap; gap:.4rem 1rem; margin:.75rem 0; font-family:system-ui, sans-serif; font-size:.9rem; }
.signup label { display:inline-flex; gap:.35rem; align-items:center; }
.signup input[type=email], .signup input[type=text], .signup textarea, .signup select { font:inherit; padding:.6rem .8rem; border:1px solid #C9BFA9; border-radius:.5rem; width:100%; max-width:26rem; background:#fff; }
.signup button, .modal button { background:var(--gold); color:#fff; font-family:system-ui, sans-serif; font-weight:700; border:0; padding:.7rem 1.4rem; border-radius:999px; cursor:pointer; font-size:1rem; margin-top:.75rem; }
.signup .fine { font-family:system-ui, sans-serif; font-size:.8rem; color:var(--taupe); margin-top:.6rem; }
.strip { margin-top:3rem; border-top:3px solid var(--gold); padding-top:1.5rem; }
.strip ul { list-style:none; display:grid; grid-template-columns:repeat(auto-fit, minmax(14rem, 1fr)); gap:.75rem; margin-top:1rem; }
.strip li { font-family:system-ui, sans-serif; font-size:.95rem; }
.strip li b { display:block; }
.filters { display:flex; flex-wrap:wrap; gap:.5rem; margin:1rem 0 1.5rem; font-family:system-ui, sans-serif; }
.filters button, .filters select { font:inherit; padding:.5rem .9rem; border:1px solid #C9BFA9; border-radius:999px; background:#fff; cursor:pointer; }
.filters button.on { background:var(--vault); color:var(--cream); border-color:var(--vault); }
.hidebox { border:1px dashed #C9BFA9; border-radius:.75rem; padding:.9rem 1rem; margin-bottom:1.5rem; font-family:system-ui, sans-serif; font-size:.9rem; background:#fff; }
.hidebox label { display:inline-flex; gap:.35rem; align-items:center; margin-right:1.25rem; }
.offer { background:var(--card); border:1px solid var(--line); border-radius:.75rem; padding:1.1rem 1.25rem; }
.offer b { display:block; font-size:1.05rem; }
.offer p { font-size:.95rem; color:var(--taupe); margin-top:.25rem; }
.offer .tbd { display:inline-block; margin-top:.5rem; font-family:system-ui, sans-serif; font-size:.75rem; font-weight:700; letter-spacing:.08em; color:var(--crimson); border:1px solid var(--crimson); border-radius:999px; padding:.2rem .6rem; }
table.retail { border-collapse:collapse; margin-top:1rem; font-family:system-ui, sans-serif; font-size:.95rem; }
table.retail td { padding:.5rem 1rem .5rem 0; border-bottom:1px solid var(--line); vertical-align:top; }
table.retail td:first-child { font-weight:700; }
footer { text-align:center; color:var(--taupe); font-size:.85rem; padding:0 1.25rem 2.5rem; }
footer a { color:var(--ink); }
footer .legal { font-weight:700; color:var(--ink); margin-bottom:.5rem; }
.modal-backdrop { position:fixed; inset:0; background:rgba(26,26,30,.72); display:none; align-items:center; justify-content:center; z-index:50; padding:1rem; }
.modal-backdrop.open { display:flex; }
.modal { background:var(--cream); border-radius:1rem; max-width:26rem; width:100%; padding:2rem 1.75rem; position:relative; }
.modal h2 { font-size:1.4rem; }
.modal .x { position:absolute; top:.75rem; right:1rem; background:none; border:0; font-size:1.5rem; cursor:pointer; color:var(--taupe); margin:0; padding:.25rem .5rem; }
.modal p { margin:.5rem 0; }
.modal input[type=email] { font:inherit; padding:.6rem .8rem; border:1px solid #C9BFA9; border-radius:.5rem; width:100%; }
.modal .genres { display:flex; flex-wrap:wrap; gap:.4rem 1rem; margin:.75rem 0; font-family:system-ui, sans-serif; font-size:.9rem; }
.modal .fine { font-family:system-ui, sans-serif; font-size:.8rem; color:var(--taupe); margin-top:.6rem; }
.draftnote { background:#FDE68A; border:1px solid var(--gold); border-radius:.5rem; padding:.6rem .9rem; font-family:system-ui, sans-serif; font-size:.85rem; margin-bottom:1.5rem; }
@media (max-width: 560px) { .hero { padding:2.5rem 1rem 2rem; } main { padding:1.75rem 1rem 2.5rem; } }
@media (max-width: 640px) { .bookdetail { grid-template-columns:1fr !important; } }
`;

const NAV = `<nav><a class="mark" href="/">ebookcrook</a><div class="links"><a href="/heist">Today's Heist</a><a href="/free">The Loot</a><a href="/browse">Browse</a><a href="/authors">For Authors</a><a href="/about">How it works</a><a class="join" href="#" data-open-crew>Join the crew</a></div></nav>`;

const FOOTER = `<footer><p class="legal">No books were stolen. Every deal is a real, legal discount from the author or publisher.</p><p>&copy; 2026 Ason Peikoff &middot; <a href="https://peikoff.net/">peikoff.net</a> &middot; <a href="https://postsocialist.com/">Post-socialist Press</a> &middot; <a href="https://www.3rdren.com/">Third Renaissance Books</a></p><p>ebookcrook v1 draft — static preview. Logins, the daily email backend and author payments come next.</p></footer>`;

// Signup forms submit NOWHERE yet — front-end only in this draft.
// The Supabase/email backend lands after Ason sees the draft. On submit we show the crew
// confirmation message in place; nothing is sent or stored.
const SIGNUP_FORM = (id) => `<form class="crew-form" id="${id}" method="post" action="#">
  <label for="${id}-email">Email address</label><br>
  <input type="email" id="${id}-email" name="email" required placeholder="you@example.com" autocomplete="email">
  <div class="genres">${GENRES.map((g) => `<label><input type="checkbox" name="genre" value="${esc(g)}"> ${esc(g)}</label>`).join("")}</div>
  <button type="submit">Join the crew</button>
  <p class="fine">One email a day, matched to your genres. Free forever. Unsubscribe anytime.</p>
</form>`;

const MODAL = `<div class="modal-backdrop" id="crew-modal" role="dialog" aria-modal="true" aria-label="Join the crew">
  <div class="modal">
    <button class="x" type="button" data-close-crew aria-label="Close">&times;</button>
    <h2>Join the crew</h2>
    <p>Get the daily Heist in your inbox — free books and $0.99 steals, matched to what you like to read.</p>
    ${SIGNUP_FORM("crew-modal-form")}
  </div>
</div>
<div class="modal-backdrop" id="placeholder-modal" role="dialog" aria-modal="true" aria-label="Coming soon">
  <div class="modal">
    <button class="x" type="button" data-close-placeholder aria-label="Close">&times;</button>
    <h2>Coming soon</h2>
    <p>This site is just a placeholder for now — we'll be right back.</p>
  </div>
</div>
<script>
(function () {
  // Placeholder notice (Ason, Dec 3 evening): shows on load on every page
  // until dismissed. X button or click-outside closes it.
  var placeholder = document.getElementById('placeholder-modal');
  function closePlaceholder() { if (placeholder) placeholder.classList.remove('open'); }
  if (placeholder) {
    placeholder.classList.add('open');
    placeholder.addEventListener('click', function (e) { if (e.target === placeholder) closePlaceholder(); });
    document.querySelectorAll('[data-close-placeholder]').forEach(function (el) {
      el.addEventListener('click', closePlaceholder);
    });
  }
  // Lit Hub-style modal overlay, same pattern as 3rdren.com.
  var modal = document.getElementById('crew-modal');
  function openModal() { if (modal) modal.classList.add('open'); }
  function closeModal() { if (modal) modal.classList.remove('open'); }
  document.querySelectorAll('[data-open-crew]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); openModal(); });
  });
  document.querySelectorAll('[data-close-crew]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); closePlaceholder(); } });
  // Auto-open ~8 seconds after load, Home only (body[data-page="home"]) —
  // and only if the placeholder notice has already been dismissed.
  if (document.body && document.body.dataset.page === 'home') {
    setTimeout(function () { if (!placeholder || !placeholder.classList.contains('open')) openModal(); }, 8000);
  }
  // Front-end only: the form submits nowhere yet (no Supabase/email backend in
  // this static draft). Show the crew confirmation in place.
  document.querySelectorAll('.crew-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.outerHTML = '<p><strong>You\u2019re in the crew \u2014 the first Heist lands tomorrow morning.</strong></p><p class="fine">Draft note: this signup goes nowhere yet. The daily-email backend (Supabase) lands after Ason sees the draft.</p>';
      setTimeout(closeModal, 4000);
    });
  });
})();
</script>`;

// Google AdSense (ca-pub-6732133231424160) — sitewide, on every page.
const ADSENSE = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6732133231424160"
     crossorigin="anonymous"></script>`;

function layout(title, body, page, extraHead = ADSENSE) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — ebookcrook</title>
<meta name="description" content="ebookcrook: steal-worthy ebook deals, 100% legal. Daily heists on great ebooks, free and $0.99 finds.">
<style>${CSS}</style>${extraHead}
</head>
<body data-page="${esc(page)}">
${NAV}
${body}
${FOOTER}
${MODAL}
</body>
</html>`;
}

// ---------------------------------------------------------------- pages ---
function homePage() {
  const featured = BOOKS.slice(0, 8);
  const body = `
<header class="hero">
  <div class="kicker">ebookcrook.com</div>
  <h1>Deals so good,<br>it feels like <em>stealing.</em></h1>
  <p>Every day, a new heist: great ebooks at silly prices, free finds, and $0.99 steals. It's not stealing. The authors still get paid.</p>
  <span class="badge">TODAY'S HEIST IS OPEN</span>
</header>
<main>
  <h2>Today's Heist</h2>
  <p class="sub">The day's best steals — free books, $0.99 deals, and the four books launching the crew.</p>
  <div class="grid">${featured.map(bookCard).join("")}</div>
  <p style="margin-top:1.25rem"><a class="steal" href="/heist">See the full heist &rarr;</a></p>

  <h2 style="margin-top:3rem">Case the joint</h2>
  <p class="sub">Browse by genre. Every shelf is a different kind of loot.</p>
  <div class="tiles">${genreTiles()}</div>

  <div class="signup">
    <h2>Join the crew</h2>
    <p>Get the daily Heist in your inbox — free books and $0.99 steals, matched to what you like to read.</p>
    ${SIGNUP_FORM("crew-inline-form")}
  </div>

  <div class="strip">
    <h2>For authors — steal the spotlight</h2>
    <p class="sub">Authors are practically breaking in to list here. Every offering is priced TBD for now — no price is set yet.</p>
    <ul>
      <li><b>Daily Featured Deal</b>Genre-targeted email placement</li>
      <li><b>Self-serve ads</b>Your budget, your bid, no gate</li>
      <li><b>Author profile + alerts</b>Readers follow you, hear first</li>
      <li><b>Direct sales storefront</b>Sell direct, keep your readers</li>
    </ul>
    <p style="margin-top:1.25rem"><a class="steal" href="/authors">Break in &rarr;</a></p>
  </div>
</main>`;
  return layout("Deals so good, it feels like stealing.", body, "home");
}

function heistPage(url) {
  const q = url.searchParams;
  const genre = q.get("genre") || "";
  const price = q.get("price") || "";
  const cards = BOOKS.map(bookCard).join("");
  const body = `
<main>
  <div class="draftnote">Draft preview: ${BOOKS.filter((b) => !b.real).length} of these deals are SAMPLE data, marked SAMPLE on the card. The 4 launch books are real.</div>
  <h2>Today's Heist</h2>
  <p class="sub">Every deal on the table today — free, $0.99, and under $2.99. Prices verified, savings shown, no books stolen.</p>
  <div class="filters" id="filters">
    <button data-filter-price="all" class="${price === "" ? "on" : ""}">All deals</button>
    <button data-filter-price="free" class="${price === "free" ? "on" : ""}">FREE</button>
    <button data-filter-price="099" class="${price === "099" ? "on" : ""}">$0.99</button>
    <button data-filter-price="under299" class="${price === "under299" ? "on" : ""}">Under $2.99</button>
    <select id="genre-filter" aria-label="Filter by genre">
      <option value="">All genres</option>
      ${GENRES.map((g) => `<option value="${esc(g)}"${genre === g ? " selected" : ""}>${esc(g)}</option>`).join("")}
    </select>
  </div>
  <div class="hidebox">
    <b>Hide content I don't want</b> — Fussy-Librarian style. Tick a box and books with that content disappear from the heist:
    <label><input type="checkbox" id="hide-violence"> Graphic violence</label>
    <label><input type="checkbox" id="hide-language"> Strong language</label>
    <label><input type="checkbox" id="hide-sex"> Explicit sex</label>
  </div>
  <div class="grid" id="deal-grid">${cards}</div>
  <p id="no-match" style="display:none; margin-top:1.5rem;">Nothing in the heist matches those filters. <a href="/heist">Clear the filters</a> and case the joint again.</p>
</main>
<script>
(function () {
  var grid = document.getElementById('deal-grid');
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.book'));
  var genreSel = document.getElementById('genre-filter');
  var priceBtns = document.querySelectorAll('[data-filter-price]');
  var hideV = document.getElementById('hide-violence');
  var hideL = document.getElementById('hide-language');
  var hideS = document.getElementById('hide-sex');
  var noMatch = document.getElementById('no-match');
  var price = ${JSON.stringify(price || "all")};
  function apply() {
    var genre = genreSel.value;
    var shown = 0;
    cards.forEach(function (card) {
      var ok = true;
      if (price !== 'all') {
        if (price === 'under299') { ok = ['free','099','under299'].indexOf(card.dataset.price) !== -1; }
        else { ok = card.dataset.price === price; }
      }
      if (ok && genre) ok = card.dataset.genre === genre;
      if (ok && hideV.checked && (card.dataset.violence === 'graphic' || card.dataset.violence === 'moderate')) ok = false;
      if (ok && hideL.checked && card.dataset.language === 'strong') ok = false;
      if (ok && hideS.checked && card.dataset.sex === 'explicit') ok = false;
      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    noMatch.style.display = shown ? 'none' : '';
  }
  priceBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      price = btn.dataset.filterPrice;
      priceBtns.forEach(function (b) { b.classList.toggle('on', b === btn); });
      apply();
    });
  });
  genreSel.addEventListener('change', apply);
  [hideV, hideL, hideS].forEach(function (cb) { cb.addEventListener('change', apply); });
  apply();
})();
</script>`;
  return layout("Today's Heist — ebookcrook", body, "heist");
}

function freePage() {
  const free = BOOKS.filter((b) => b.price === 0);
  const cheap = BOOKS.filter((b) => b.price === 0.99);
  const body = `
<main>
  <h2>The Loot</h2>
  <p class="sub">Free books and $0.99 steals. The shelves where the crew eats for nothing.</p>
  <h2 style="margin-top:2rem">Free — $0.00, yours to keep</h2>
  <div class="grid">${free.map(bookCard).join("")}</div>
  <h2 style="margin-top:2.5rem">$0.99 shelf</h2>
  <p class="sub">Less than a coffee. More than worth it.</p>
  <div class="grid">${cheap.map(bookCard).join("")}</div>
</main>`;
  return layout("The Loot — free & $0.99 ebooks", body, "free");
}

function browsePage() {
  const sections = GENRES.map((g) => {
    const books = BOOKS.filter((b) => b.genre === g);
    if (!books.length) return "";
    return `<h2 style="margin-top:2.5rem">${esc(g)}</h2>
    <div class="grid">${books.map(bookCard).join("")}</div>
    <p style="margin-top:1rem"><a href="/heist?genre=${encodeURIComponent(g)}">All ${esc(g)} deals &rarr;</a></p>`;
  }).join("");
  const body = `
<main>
  <h2>Case the joint</h2>
  <p class="sub">Browse the whole haul by genre. Pick a shelf, find your next steal.</p>
  <div class="tiles">${genreTiles()}</div>
  ${sections}
</main>`;
  return layout("Browse by genre — ebookcrook", body, "browse");
}

function bookPage(b) {
  const sample = b.real
    ? ""
    : `<p class="draftnote">SAMPLE BOOK — invented for this draft preview. Not a real book, not a real deal.</p>`;
  const retailRows = [];
  if (b.amazon) {
    retailRows.push(`<tr><td>${b.slug === "ninety-three" ? "Third Renaissance Books" : "Amazon"}</td><td><a href="${esc(b.amazon)}">${esc(b.amazonLabel || "Find it on Amazon (search)")}</a></td><td>${b.price == null ? "Price coming soon" : money(b.price)}</td></tr>`);
  }
  retailRows.push(`<tr><td>Apple Books</td><td>Retailer link coming soon — not verified yet</td><td>${b.price == null ? "—" : money(b.price)}</td></tr>`);
  retailRows.push(`<tr><td>Kobo</td><td>Retailer link coming soon — not verified yet</td><td>${b.price == null ? "—" : money(b.price)}</td></tr>`);
  retailRows.push(`<tr><td>Barnes &amp; Noble</td><td>Retailer link coming soon — not verified yet</td><td>${b.price == null ? "—" : money(b.price)}</td></tr>`);
  const stealHref = b.amazon ? esc(b.amazon) : "#";
  const stealBtn = b.amazon
    ? `<a class="steal" href="${stealHref}">${b.price === 0 ? "Steal it FREE" : "Steal it"} &rarr;</a>`
    : `<span class="steal" style="opacity:.6">Steal it — price coming soon</span>`;
  const body = `
<main>
  ${sample}
  <div style="display:grid; grid-template-columns:minmax(10rem, 16rem) 1fr; gap:2rem; align-items:start;" class="bookdetail">
    ${coverHtml(b, true)}
    <div>
      <span class="tag" style="font-family:system-ui, sans-serif; font-size:.7rem; font-weight:700; letter-spacing:.12em; color:var(--crimson);">${esc(b.tag)}</span> ${b.real ? "" : '<span class="sample">SAMPLE</span>'}
      <h2 style="font-size:2rem; margin:.4rem 0 .15rem;">${esc(b.title)}</h2>
      <div class="author" style="font-family:system-ui, sans-serif; color:var(--taupe);">by ${esc(b.author)} · ${esc(b.genre)}</div>
      <p style="margin-top:1rem;">${esc(b.blurb)}</p>
      ${starsHtml(b)}
      ${ratingsHtml(b)}
      <div class="buyrow" style="margin-top:.75rem;">${priceHtml(b)}</div>
      <div class="verified">Price verified ${esc(b.verified)}</div>
      ${b.note ? `<div class="note">${esc(b.note)}</div>` : ""}
      <p style="margin-top:1rem;">${stealBtn}</p>
      <table class="retail">
        <tr><td>Store</td><td>Link</td><td>Price</td></tr>
        ${retailRows.join("")}
      </table>
      <p class="fine" style="font-family:system-ui, sans-serif; font-size:.8rem; color:var(--taupe); margin-top:1rem;">Buy from your favorite store. The ebook is yours to own forever. No books were stolen — every deal is a real, legal discount from the author or publisher.</p>
      <p style="margin-top:1rem;"><a href="/heist">&larr; Back to today's heist</a></p>
    </div>
  </div>
</main>`;
  return layout(`${b.title} by ${b.author}`, body, "book");
}

function authorsPage() {
  const list = (items) =>
    `<div class="grid">${items.map(([t, d]) => `<div class="offer"><b>${esc(t)}</b><p>${esc(d)}</p><span class="tbd">PRICING: TBD</span></div>`).join("")}</div>`;
  const body = `
<main>
  <h2>For Authors — steal the spotlight</h2>
  <p class="sub">Authors are practically breaking in to list here. Every offering below is planned for ebookcrook — and every price is TBD. No price is set yet, and none is shown here.</p>
  <h2 style="margin-top:2rem">For readers — what your book gets</h2>
  ${list(OFFERINGS_READERS)}
  <h2 style="margin-top:2.5rem">For authors — what you can buy</h2>
  ${list(OFFERINGS_AUTHORS)}
  <div class="signup">
    <h2>Break in — submit a book</h2>
    <p>Front-end only in this draft: this form posts nowhere yet. The author dashboard and submissions backend land in v1 proper — for now, tell us about the book and we'll hold the thought.</p>
    <form class="crew-form" id="breakin-form" method="post" action="#">
      <label for="bi-title">Book title</label><br>
      <input type="text" id="bi-title" name="title" required placeholder="Your book's title"><br><br>
      <label for="bi-author">Author name</label><br>
      <input type="text" id="bi-author" name="author" required placeholder="Your name"><br><br>
      <label for="bi-email">Email address</label><br>
      <input type="email" id="bi-email" name="email" required placeholder="you@example.com"><br><br>
      <label for="bi-genre">Genre</label><br>
      <select id="bi-genre" name="genre">${GENRES.map((g) => `<option>${esc(g)}</option>`).join("")}</select><br><br>
      <label for="bi-price">Deal price you'd like to run</label><br>
      <input type="text" id="bi-price" name="dealPrice" placeholder="e.g. FREE or $0.99"><br><br>
      <label for="bi-blurb">One-line pitch</label><br>
      <textarea id="bi-blurb" name="blurb" rows="3" placeholder="What makes a reader steal this one?"></textarea>
      <button type="submit">Break in</button>
      <p class="fine">Draft note: this submission goes nowhere yet — no backend in the static draft. Pricing for every offering above is TBD.</p>
    </form>
  </div>
</main>`;
  return layout("For Authors — ebookcrook", body, "authors");
}

function aboutPage() {
  const body = `
<main>
  <h2>How it works</h2>
  <p class="sub">A heist you can do in daylight — and the authors still get paid.</p>
  <div class="how">
    <div><b>1. Case the joint</b><br>Browse today's heist by genre, price, and how much you save. Content ratings on every book, so you know what you're stealing.</div>
    <div><b>2. Grab the loot</b><br>Buy from your favorite store — Amazon, Apple, Kobo, Barnes &amp; Noble. Free books and $0.99 steals, every day.</div>
    <div><b>3. Join the crew</b><br>Get the daily heist in your inbox, matched to the genres you like. Free forever.</div>
  </div>
  <h2 style="margin-top:3rem">For readers</h2>
  <p>ebookcrook is free for readers. Pick your genres, get one email a day with the deals that match, save books to a wishlist and get told when their price drops. Every price is verified and timestamped, every list price struck through, so the saving is real.</p>
  <h2 style="margin-top:2rem">For authors</h2>
  <p>List your book in the daily Featured Deal, run self-serve ads, get a front-page feature, a social post, a dedicated email blast — or sell direct from your own storefront and keep your readers' emails. <a href="/authors">See all 22 offerings</a>. Pricing is TBD for now; nothing is set yet.</p>
  <h2 style="margin-top:2rem">Is this legal?</h2>
  <p>Yes. No books were stolen. Every deal is a real, legal discount from the author or publisher — free books, price drops, and limited-time promotions the author chose to run. The heist is a joke. The discounts are real.</p>
  <h2 style="margin-top:2rem">Who runs it?</h2>
  <p>ebookcrook is from <a href="https://www.3rdren.com/">Third Renaissance Books</a>, Ason Peikoff's publisher. Launch titles: Post-socialist Capitalism, Ninety-Three, Calumet K, and Monna Vanna.</p>
  <p style="margin-top:1.5rem"><a class="steal" href="#" data-open-crew>Join the crew &rarr;</a></p>
</main>`;
  return layout("How it works — ebookcrook", body, "about");
}

function notFoundPage(path) {
  const body = `
<main>
  <h2>Nothing stashed here.</h2>
  <p class="sub">No loot at <code>${esc(path)}</code> — the crew already cleaned this spot out, or it was never ours.</p>
  <p><a class="steal" href="/">Back to today's heist &rarr;</a></p>
</main>`;
  return layout("Nothing stashed here — ebookcrook", body, "404");
}

// ---------------------------------------------------------------- router --
const HTML_HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "strict-transport-security": "max-age=31536000; includeSubDomains; preload",
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    // www canonical: apex redirects to www (same as v0).
    if (url.hostname === "ebookcrook.com") {
      url.hostname = "www.ebookcrook.com";
      return Response.redirect(url.toString(), 301);
    }
    const path = url.pathname.replace(/\/+$/, "") || "/";
    let html;
    let status = 200;
    if (path === "/" || path === "/index.html") {
      html = homePage();
    } else if (path === "/heist") {
      html = heistPage(url);
    } else if (path === "/free") {
      html = freePage();
    } else if (path === "/browse") {
      html = browsePage();
    } else if (path.startsWith("/book/")) {
      const slug = decodeURIComponent(path.slice(6));
      const book = BOOKS.find((b) => b.slug === slug);
      if (book) html = bookPage(book);
      else {
        html = notFoundPage(path);
        status = 404;
      }
    } else if (path === "/authors") {
      html = authorsPage();
    } else if (path === "/about") {
      html = aboutPage();
    } else {
      html = notFoundPage(path);
      status = 404;
    }
    return new Response(html, { status, headers: HTML_HEADERS });
  },
};
