// ebookcrook-com — Worker for ebookcrook.com (v2 "Skyline Heist", Dec 4, 2026).
// Ason approved this look Dec 4 ("I love it, love it, love it") — pushed live.
// Design: 1930s machine-age poster fused with the Differentia / Skyline
// standard Ason set Dec 3 — poster hero with gold sunburst + skyline,
// Big Shoulders Display headings, Libre Caslon Text body, deal cards as
// case files, gold ticker, arched genre vault, WANTED-poster signup,
// blueprint Break In for authors. Reader-first: Today's Heist / The Loot /
// Browse vault / Join the Crew dominate; authors section is there but not
// front-and-center (authors drive success, readers are what authors pay for).
// BACKEND (Ason, Dec 3 evening): Supabase project "ebookcrook", ref
// ecbqbvicfamkiahapguk — its OWN user pool, never merged with peikoff.net.
// AUTH (wired Dec 12, 2026): email magic link (primary), GitHub, Microsoft
// (azure) ENABLED; Google OFF (Ason, Dec 3 — keep off, do not show it).
// site_url https://ebookcrook.com; redirect allow-list ebookcrook.com/**
// and www.ebookcrook.com/**. Built-in mailer caps at 2 emails/hour until
// custom SMTP is set up — the login page says so plainly on rate-limit.
// A D1 database named "ebookcrook" exists (uuid
// b1ec0836-fdce-4e09-92ed-ed76f8643264) — HOLD: do NOT wire auth or data to
// D1; Supabase is now the backend direction. Logins, Supabase wiring, the
// daily email backend and author payments land after this design goes live.
// Palette (per brief + v2 tokens): vault charcoal #1A1A1E, soot #0E0E11,
// paper cream #FFF8E7, Differentia gold #C9A227, deep gold #7A600A,
// amber #D97706, deep crimson #9B1C1C, ink #1F2937. No green, no blue.
// Newsletter signup = Sun Magazine + Lit Hub modal overlay, same as
// 3rdren.com. Crew signup PAUSED Dec 4 (Ason) — Substack embed removed, notice shown instead.
// DATA RULES: the 4 launch titles are REAL, with real info only. No
// invented prices, review counts or retailer links for them. Amazon links
// are Amazon SEARCH links for the title (no product URL invented). Where a
// retailer link is not verified, the book links to its own /book/<slug>
// page instead. Every other deal row is SAMPLE data, invented for the
// draft, and is visibly marked SAMPLE on the card and on its book page.
// Pricing for ebookcrook offerings is TBD everywhere. No price invented.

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
  // Real top ebooks of the past 12 months (free advertising for them),
  // prices checked Dec 19-21, 2026 against Amazon listings; mixed with
  // Ason's own book per his Dec 21, 2026 instruction.
  {slug:"theo-of-golden",title:"Theo of Golden",author:"Allen Levi",genre:"Literary Fiction",real:true,price:12.99,listPrice:20.00,reviews:224500,stars:4.7,blurb:"A stranger arrives in Golden and trades pencil portraits for locals' stories, changing lives through generosity.",content:{violence:"none",language:"none",sex:"none"},verified:"Dec 21, 2026",tag:"#1 BESTSELLER",note:"",amazon:"https://www.amazon.com/dp/B0FTT3XSRZ"},
  {slug:"post-socialist-capitalism",title:"Post-socialist Capitalism",author:"Ason Peikoff",genre:"Philosophy/Economics",real:true,price:2.99,listPrice:38.95,reviews:null,stars:null,blurb:"Philosophy, politics and economics with a revolutionary tax-policy proof at the end.",content:{violence:"none",language:"none",sex:"none"},verified:"Dec 21, 2026",tag:"OUR PICK",note:"Ebook $2.99 through Dec 31, 2026.",amazon:"https://www.amazon.com/dp/B0HRHTS62T"},
  {slug:"dear-debbie",title:"Dear Debbie",author:"Freida McFadden",genre:"Mystery/Thriller",real:true,price:4.99,listPrice:26.99,reviews:null,stars:4.2,blurb:"An advice columnist who has compiled years of wisdom decides to take justice into her own hands.",content:{violence:"moderate",language:"mild",sex:"none"},verified:"Dec 21, 2026",tag:"TOP THRILLER",note:"",amazon:"https://www.amazon.com/dp/B0FJTF5MJB"},
  {slug:"onyx-storm",title:"Onyx Storm",author:"Rebecca Yarros",genre:"Fantasy/Sci-Fi",real:true,price:14.99,listPrice:null,reviews:347375,stars:4.6,blurb:"The Empyrean, Book 3 — dragons, war, and the fastest-selling adult novel launch in years.",content:{violence:"moderate",language:"mild",sex:"explicit"},verified:"Dec 20, 2026",tag:"ROMANTASY #1",note:"",amazon:"https://www.amazon.com/dp/B0CW1FKFB9"},
  {slug:"the-let-them-theory",title:"The Let Them Theory",author:"Mel Robbins",genre:"Nonfiction",real:true,price:14.99,listPrice:29.99,reviews:null,stars:null,blurb:"The top-selling nonfiction book of 2025: stop wasting energy on what you can't control.",content:{violence:"none",language:"mild",sex:"none"},verified:"Dec 21, 2026",tag:"#1 NONFICTION",note:"",amazon:"https://www.amazon.com/s?k=The+Let+Them+Theory+Mel+Robbins+Kindle"},
  {slug:"the-housemaid",title:"The Housemaid",author:"Freida McFadden",genre:"Mystery/Thriller",real:true,price:6.99,listPrice:null,reviews:1000000,stars:4.5,blurb:"The global psychological-thriller phenomenon — a housemaid, a locked attic room, and secrets.",content:{violence:"moderate",language:"mild",sex:"mild"},verified:"Dec 21, 2026",tag:"1M+ REVIEWS",note:"",amazon:"https://www.amazon.com/s?k=The+Housemaid+Freida+McFadden+Kindle"},
  {slug:"project-hail-mary",title:"Project Hail Mary",author:"Andy Weir",genre:"Fantasy/Sci-Fi",real:true,price:14.99,listPrice:null,reviews:null,stars:4.7,blurb:"A lone astronaut wakes up with no memory on a mission to save humanity.",content:{violence:"mild",language:"mild",sex:"none"},verified:"Dec 21, 2026",tag:"SCI-FI HIT",note:"",amazon:"https://www.amazon.com/s?k=Project+Hail+Mary+Andy+Weir+Kindle"},
  {slug:"wild-dark-shore",title:"Wild Dark Shore",author:"Charlotte McConaghy",genre:"Literary Fiction",real:true,price:13.99,listPrice:null,reviews:null,stars:null,blurb:"Family, grief, and climate change on a remote Antarctic island — Amazon editors' pick.",content:{violence:"mild",language:"mild",sex:"mild"},verified:"Dec 21, 2026",tag:"EDITORS' PICK",note:"",amazon:"https://www.amazon.com/s?k=Wild+Dark+Shore+Charlotte+McConaghy+Kindle"},
  {slug:"atomic-habits",title:"Atomic Habits",author:"James Clear",genre:"Nonfiction",real:true,price:null,listPrice:null,reviews:null,stars:null,blurb:"Tiny changes, remarkable results — the habit-formation bestseller that won't leave the charts.",content:{violence:"none",language:"none",sex:"none"},verified:"Dec 21, 2026",tag:"EVERGREEN",note:"Check Amazon for today's Kindle price.",amazon:"https://www.amazon.com/s?k=Atomic+Habits+James+Clear+Kindle"},
  {slug:"sunrise-on-the-reaping",title:"Sunrise on the Reaping",author:"Suzanne Collins",genre:"Fiction",real:true,price:null,listPrice:27.99,reviews:null,stars:null,blurb:"The Hunger Games prequel — Haymitch Abernathy's story, a 2025 chart-topper.",content:{violence:"moderate",language:"none",sex:"none"},verified:"Dec 21, 2026",tag:"2025 HIT",note:"Check Amazon for today's Kindle price.",amazon:"https://www.amazon.com/s?k=Sunrise+on+the+Reaping+Suzanne+Collins+Kindle"},
];


// The 21 offering types from the brief (Dec 3, Permafree dropped Dec 4). Pricing is TBD everywhere —
// no price is shown or implied for any ebookcrook offering on this site.
const OFFERINGS_READERS = [
  ["Daily email Featured Deal", "Genre-targeted, editorially curated — one book, one day, in the daily Heist email."],
  ["Book of the Day / whole-list Featured slot", "One book takes the whole list for the day."],
  ["Personalized daily deals", "Pick your genres and your store (Kindle, Nook, Kobo, Apple) — get only matching deals."],
  ["Wishlist + price-drop alerts", "Save a book, get told the moment its price drops. Price verified, timestamped."],
  ["Catalog listing / browse + search", "Ongoing discovery, not just promo day — browse the whole loot shelf."],
  ["Genre browse + price filters", "$0.99, under $2.99, under $5 — filter the heist your way."],
  ["New-release announcements", "Hear about new books from authors you follow, the day they land."],
  ["Direct-download deals", "Ebooks direct from the author or publisher (EPUB/MOBI), often for a newsletter signup — plus bonus novellas and previews."],
  ["Audiobook deals", "Discounted audiobooks alongside the ebooks."],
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
  return "$" + n.toFixed(2);
}
function savePct(b) {
  if (b.price == null || b.listPrice == null) return null;
  return Math.round((1 - b.price / b.listPrice) * 100);
}
function starsHtml(b) {
  if (b.stars == null) return "";
  const full = "★".repeat(Math.round(b.stars));
  return `<span class="stars" title="${esc(b.stars)} out of 5">${full}</span> <span class="reviews">(${esc((b.reviews||0).toLocaleString())} reviews)</span>`;
}
function ratingsHtml(b) {
  const c = b.content;
  return `<div class="ratings">Content: Violence ${esc(c.violence)} · Language ${esc(c.language)} · Sex ${esc(c.sex)}</div>`;
}
function priceHtml(b) {
  if (b.price == null) return `<span class="price soon">Price coming soon</span>`;
  const pct = savePct(b);
  const list =
    b.listPrice != null ? ` <s class="list">$${b.listPrice.toFixed(2)}</s>` : "";
  const save =
    pct != null && pct > 0 ? ` <span class="seal">Save ${pct}%</span>` : "";
  return `<span class="price">${money(b.price)}</span>${list}${save}`;
}
function coverHtml(b, big) {
  const initials = b.title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return `<div class="plate${big ? " big" : ""}" aria-hidden="true"><span class="init">${esc(initials)}</span><span class="plt">${esc(b.genre)}</span></div>`;
}
function bookCard(b, i) {
  const n = typeof i === "number" ? i + 1 : "";
  const stamp = b.real
    ? `<span class="stamp gold">${esc(b.tag)}</span>`
    : `<span class="stamp gold">${esc(b.tag)}</span>`;
  return `<article class="case book" data-genre="${esc(b.genre)}" data-price="${
    b.price == null ? "soon" : b.price <= 0.99 ? "099" : b.price < 2.99 ? "under299" : "over"
  }" data-violence="${esc(b.content.violence)}" data-language="${esc(b.content.language)}" data-sex="${esc(b.content.sex)}">
  <div class="fileno"><span>Case file ${n}</span>${stamp}</div>
  <a class="booklink" href="/book/${esc(b.slug)}">${coverHtml(b)}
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
  return GENRES.filter((g) => BOOKS.some((b) => b.genre === g))
    .map((g, i) => {
      const n = BOOKS.filter((b) => b.genre === g).length;
      return `<a class="vtile" href="/heist?genre=${encodeURIComponent(g)}"><span class="num">${("0" + (i + 1)).slice(-2)}</span><b>${esc(g)}</b><span>${n} ${n === 1 ? "book" : "books"} in today&rsquo;s heist</span></a>`;
    }).join("");
}

// ---------------------------------------------------------------- layout --
const CSS = `
:root{
  --vault:#1A1A1E; --vault2:#232329; --soot:#0E0E11;
  --cream:#FFF8E7; --paper:#FFFCF4; --gold:#C9A227; --golddeep:#7A600A;
  --amber:#D97706; --crimson:#9B1C1C; --ink:#1F2937; --taupe:#6B6257; --line:#EADFC6;
  --display:'Big Shoulders Display','Arial Narrow',sans-serif;
  --body:'Libre Caslon Text',Georgia,serif;
}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--body);background:var(--cream);color:var(--ink);line-height:1.55}
a{color:inherit}
/* ---------- nav ---------- */
nav{background:var(--soot);color:var(--cream);padding:.7rem 1.25rem;display:flex;flex-wrap:wrap;gap:.25rem 1.25rem;align-items:center;justify-content:space-between;border-bottom:3px double var(--gold)}
nav .mark{font-family:var(--display);font-weight:900;font-size:1.3rem;letter-spacing:.22em;text-transform:uppercase;color:var(--gold);text-decoration:none}
nav .mark small{color:var(--cream);letter-spacing:.3em;font-size:.7rem;display:block}
nav .links{display:flex;flex-wrap:wrap;gap:1.1rem;font-family:var(--display);font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:.95rem}
nav .links a{color:var(--cream);text-decoration:none}
nav .links a:hover{color:var(--gold)}
nav .links a.join{background:var(--crimson);color:#fff;padding:.35rem .9rem;border-radius:2px}
/* ---------- poster hero ---------- */
.hero{position:relative;background:var(--vault);color:var(--cream);overflow:hidden;text-align:center}
.hero .rays{position:absolute;inset:0;background:repeating-conic-gradient(from -90deg at 50% 112%, rgba(201,162,39,.30) 0deg 5deg, transparent 5deg 11deg);pointer-events:none}
.hero .inner{position:relative;padding:3rem 1.25rem 0}
.hero .issueline{font-family:var(--display);font-weight:700;letter-spacing:.4em;text-transform:uppercase;font-size:.85rem;color:var(--gold)}
.hero .issueline span{color:var(--cream)}
.hero h1{font-family:var(--display);font-weight:900;font-size:clamp(3.4rem,12vw,7.5rem);line-height:.9;letter-spacing:.02em;margin:.6rem 0 .2rem;text-transform:uppercase}
.hero h1 .steal{color:var(--gold)}
.hero .strapline{font-family:var(--display);font-weight:700;font-size:clamp(1.15rem,3.4vw,1.7rem);letter-spacing:.14em;text-transform:uppercase;color:var(--cream)}
.hero .strapline em{color:var(--amber);font-style:normal}
.hero p.sub{max-width:38rem;margin:.8rem auto 0;font-size:1.05rem;color:#E8E0D0}
.hero .badge{display:inline-block;background:var(--crimson);color:#fff;font-family:var(--display);font-weight:800;letter-spacing:.18em;text-transform:uppercase;font-size:.85rem;padding:.45rem 1rem;margin:1.4rem 0 1.6rem;border:1px solid #fff3}
.hero .skyline{display:block;width:100%;height:auto;margin-top:.5rem}
.hero .deco{border-top:1px solid var(--gold);border-bottom:1px solid var(--gold);height:5px;margin:0}
/* ---------- ticker ---------- */
.ticker{background:var(--gold);color:var(--soot);font-family:var(--display);font-weight:800;letter-spacing:.16em;text-transform:uppercase;font-size:.9rem;padding:.55rem 1rem;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* ---------- sections ---------- */
main{max-width:64rem;margin:0 auto;padding:2.5rem 1.25rem 3rem}
.secnum{font-family:var(--display);font-weight:900;font-size:.9rem;letter-spacing:.35em;color:var(--crimson);text-transform:uppercase}
h2{font-family:var(--display);font-weight:900;font-size:clamp(1.9rem,5vw,2.6rem);line-height:1;text-transform:uppercase;letter-spacing:.02em;margin:.2rem 0 .3rem}
h2 .gold{color:var(--golddeep)}
.sub{color:var(--taupe);margin-bottom:1.5rem;max-width:40rem}
.rule{height:3px;background:var(--gold);margin:0 0 1.5rem;position:relative}
.rule:after{content:"";position:absolute;left:0;right:0;top:5px;height:1px;background:var(--gold)}
/* ---------- case-file cards ---------- */
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(16rem,1fr));gap:1.1rem}
.case{background:var(--paper);border:1px solid var(--gold);outline:3px double var(--gold);outline-offset:3px;padding:1.15rem 1.25rem 1.25rem;display:flex;flex-direction:column;position:relative}
.case .fileno{font-family:var(--display);font-weight:700;font-size:.75rem;letter-spacing:.25em;color:var(--taupe);text-transform:uppercase;display:flex;justify-content:space-between}
.stamp{display:inline-block;border:2px solid var(--crimson);color:var(--crimson);font-family:var(--display);font-weight:900;letter-spacing:.18em;font-size:.72rem;padding:.15rem .5rem;transform:rotate(-4deg);text-transform:uppercase}
.stamp.gold{border-color:var(--golddeep);color:var(--golddeep)}
.plate{background:var(--vault);color:var(--gold);border:2px solid var(--gold);height:8.5rem;display:flex;flex-direction:column;align-items:center;justify-content:center;margin:.8rem 0 .9rem;position:relative}
.plate:before,.plate:after{content:"";position:absolute;width:14px;height:14px;border:2px solid var(--gold)}
.plate:before{top:6px;left:6px;border-right:0;border-bottom:0}
.plate:after{bottom:6px;right:6px;border-left:0;border-top:0}
.plate .init{font-family:var(--display);font-weight:900;font-size:2.6rem;letter-spacing:.06em;line-height:1}
.plate .plt{font-family:var(--display);font-weight:700;font-size:.7rem;letter-spacing:.3em;color:#E8E0D0;text-transform:uppercase;margin-top:.3rem}
.plate.big{height:16rem}
.plate.big .init{font-size:4.5rem}
.case h3{font-family:var(--display);font-weight:800;font-size:1.45rem;line-height:1.05;text-transform:uppercase}
.case .author{font-family:var(--display);font-weight:600;letter-spacing:.1em;font-size:.9rem;color:var(--taupe);text-transform:uppercase;margin:.15rem 0 .5rem}
.case .blurb{font-size:.95rem;flex:1}
.stars{color:var(--amber);letter-spacing:.05em;margin-top:.5rem}
.reviews{font-family:var(--display);font-weight:600;font-size:.85rem;color:var(--taupe);letter-spacing:.05em}
.ratings{font-family:var(--display);font-weight:600;font-size:.8rem;letter-spacing:.08em;color:var(--taupe);margin-top:.35rem;text-transform:uppercase}
.buyrow{display:flex;align-items:baseline;gap:.6rem;flex-wrap:wrap;margin-top:.7rem}
.price{font-family:var(--display);font-weight:900;font-size:1.9rem;color:var(--crimson);line-height:1}
.price.soon{font-size:1.1rem;color:var(--taupe)}
.list{color:var(--taupe);font-family:var(--display);font-weight:600}
.seal{display:inline-block;background:var(--crimson);color:#fff;font-family:var(--display);font-weight:800;font-size:.8rem;letter-spacing:.1em;padding:.25rem .6rem;border-radius:999px}
.verified{font-family:var(--display);font-weight:600;font-size:.8rem;letter-spacing:.1em;color:var(--taupe);margin-top:.3rem;text-transform:uppercase}
.note{font-size:.85rem;color:var(--taupe);margin-top:.4rem}
.steal{display:block;margin-top:.9rem;background:var(--amber);color:#fff;font-family:var(--display);font-weight:800;letter-spacing:.18em;text-transform:uppercase;text-decoration:none;text-align:center;padding:.65rem 1rem;font-size:1.05rem}
.steal:hover{background:#B45309}
.more{margin-top:1.4rem;text-align:center}
.booklink{text-decoration:none;color:inherit;display:block}
.booklink:hover h3{color:var(--crimson)}
/* ---------- vault (genres) ---------- */
.vault{background:var(--vault);color:var(--cream);margin:3rem -1.25rem 0;padding:2.5rem 1.25rem;border-top:3px double var(--gold);border-bottom:3px double var(--gold)}
.vault .secnum{color:var(--gold)}
.vault h2{color:var(--cream)}
.vault .sub{color:#CFC7B8}
.vaultgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(11rem,1fr));gap:1rem;margin-top:1.5rem}
.vtile{display:block;text-decoration:none;text-align:center;border:1px solid var(--gold);border-radius:8rem 8rem .5rem .5rem;padding:1.6rem .8rem 1.1rem;background:var(--vault2)}
.vtile:hover{border-color:var(--amber);background:#2A2A31}
.vtile .num{font-family:var(--display);font-weight:900;font-size:2rem;color:var(--gold);line-height:1}
.vtile b{display:block;font-family:var(--display);font-weight:800;font-size:1.1rem;letter-spacing:.06em;text-transform:uppercase;margin-top:.35rem}
.vtile span{font-family:var(--display);font-weight:600;font-size:.85rem;color:#CFC7B8;letter-spacing:.08em}
/* ---------- loot (dark shelf) ---------- */
.loot{margin-top:3rem}
.loot .shelf{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:1rem}
/* ---------- wanted poster signup ---------- */
.wanted{margin-top:3rem;background:var(--paper);border:3px double var(--ink);padding:2rem 1.5rem;text-align:center;position:relative}
.wanted:before{content:"";position:absolute;inset:8px;border:1px solid var(--ink);pointer-events:none}
.wanted .kicker{font-family:var(--display);font-weight:900;letter-spacing:.4em;color:var(--crimson);text-transform:uppercase;font-size:.9rem}
.wanted h2{font-size:clamp(2.2rem,6vw,3.2rem)}
.wanted p{max-width:32rem;margin:.5rem auto 1.25rem}
.wanted .crew-embed{max-width:30rem;margin:0 auto;text-align:left}
.wanted form{max-width:26rem;margin:0 auto;text-align:left}
.wanted label{font-family:var(--display);font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:.85rem}
.wanted input[type=email]{font:inherit;padding:.65rem .8rem;border:1px solid #C9BFA9;border-radius:2px;width:100%;background:#fff;margin:.3rem 0 .8rem}
.wanted .genres{display:flex;flex-wrap:wrap;gap:.35rem .9rem;margin:.4rem 0 .8rem;font-family:var(--display);font-weight:600;font-size:.9rem}
.wanted button{background:var(--crimson);color:#fff;font-family:var(--display);font-weight:800;letter-spacing:.18em;text-transform:uppercase;border:0;padding:.8rem 1.6rem;cursor:pointer;font-size:1.05rem;width:100%}
.wanted .fine{font-family:var(--display);font-weight:600;font-size:.8rem;color:var(--taupe);letter-spacing:.06em;margin-top:.7rem;text-align:center}
.fine{font-family:var(--display);font-weight:600;font-size:.8rem;color:var(--taupe);letter-spacing:.06em;margin-top:.7rem}
.soon-note{font-family:var(--display);font-weight:700;letter-spacing:.05em;text-align:center;border:2px solid var(--gold);background:var(--paper);color:var(--ink);padding:1rem 1.25rem;margin:0}
/* ---------- break-in (authors blueprint) ---------- */
.blueprint{margin:3rem -1.25rem 0;background:var(--soot);color:var(--cream);padding:2.5rem 1.25rem;border-top:3px double var(--gold);border-bottom:3px double var(--gold)}
.blueprint .secnum{color:var(--gold)}
.blueprint h2{color:var(--cream)}
.blueprint .sub{color:#CFC7B8}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:1rem;margin-top:1.5rem}
.step{border:1px dashed var(--gold);padding:1.2rem}
.step .n{font-family:var(--display);font-weight:900;font-size:2.2rem;color:var(--gold);line-height:1}
.step b{display:block;font-family:var(--display);font-weight:800;font-size:1.15rem;letter-spacing:.06em;text-transform:uppercase;margin:.4rem 0 .3rem}
.step p{color:#CFC7B8;font-size:.95rem}
.offers{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;margin-top:1.5rem}
.offer{border:1px solid #44424A;padding:1rem 1.1rem;background:var(--vault2)}
.offer b{font-family:var(--display);font-weight:800;letter-spacing:.05em;text-transform:uppercase;font-size:1.05rem}
.offer p{color:#CFC7B8;font-size:.92rem;margin-top:.25rem}
.tbd{display:inline-block;margin-top:.55rem;font-family:var(--display);font-weight:800;font-size:.75rem;letter-spacing:.12em;color:var(--gold);border:1px solid var(--gold);padding:.2rem .6rem;text-transform:uppercase}
/* ---------- footer ---------- */
footer{text-align:center;color:var(--taupe);font-size:.88rem;padding:2.5rem 1.25rem}
footer .legal{font-family:var(--display);font-weight:800;letter-spacing:.08em;color:var(--ink);text-transform:uppercase;margin-bottom:.5rem}
footer a{color:var(--ink)}
.draftnote{background:#FDE68A;border:1px solid var(--gold);padding:.6rem .9rem;font-family:var(--display);font-weight:600;letter-spacing:.04em;font-size:.9rem;margin-bottom:1.5rem}
/* ---------- heist filters (Fussy-Librarian style) ---------- */
.filters{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0 1.5rem;font-family:var(--display);font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.filters button,.filters select{font:inherit;padding:.5rem .9rem;border:1px solid var(--golddeep);border-radius:2px;background:var(--paper);cursor:pointer;text-transform:uppercase;letter-spacing:.06em}
.filters button.on{background:var(--vault);color:var(--cream);border-color:var(--vault)}
.hidebox{border:1px dashed var(--golddeep);padding:.9rem 1rem;margin-bottom:1.5rem;font-family:var(--display);font-weight:600;font-size:.9rem;background:var(--paper)}
.hidebox label{display:inline-flex;gap:.35rem;align-items:center;margin-right:1.25rem}
/* ---------- book detail ---------- */
.bookdetail{display:grid;grid-template-columns:minmax(10rem,16rem) 1fr;gap:2rem;align-items:start}
.bookdetail .detail-author{font-family:var(--display);font-weight:600;color:var(--taupe);letter-spacing:.08em;text-transform:uppercase}
table.retail{border-collapse:collapse;margin-top:1rem;font-family:var(--display);font-weight:600;font-size:.95rem;width:100%}
table.retail td{padding:.5rem 1rem .5rem 0;border-bottom:1px solid var(--line);vertical-align:top}
table.retail td:first-child{font-weight:800;text-transform:uppercase;letter-spacing:.06em}
/* ---------- author submit form ---------- */
.signup{background:var(--paper);border:1px solid var(--gold);outline:3px double var(--gold);outline-offset:3px;padding:1.75rem;margin-top:3rem}
.signup h2{margin-bottom:.25rem}
.signup label{font-family:var(--display);font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:.85rem}
.signup input[type=email],.signup input[type=text],.signup textarea,.signup select{font:inherit;padding:.6rem .8rem;border:1px solid #C9BFA9;border-radius:2px;width:100%;max-width:26rem;background:#fff;margin:.3rem 0 .8rem}
.signup button{background:var(--crimson);color:#fff;font-family:var(--display);font-weight:800;letter-spacing:.18em;text-transform:uppercase;border:0;padding:.8rem 1.6rem;cursor:pointer;font-size:1.05rem;margin-top:.75rem}
/* ---------- modals (crew) ---------- */
.modal-backdrop{position:fixed;inset:0;background:rgba(14,14,17,.78);display:none;align-items:center;justify-content:center;z-index:50;padding:1rem}
.modal-backdrop.open{display:flex}
.modal{background:var(--paper);border:3px double var(--gold);max-width:26rem;width:100%;padding:2rem 1.75rem;position:relative}
.modal h2{font-size:1.6rem}
.modal .x{position:absolute;top:.75rem;right:1rem;background:none;border:0;font-size:1.5rem;cursor:pointer;color:var(--taupe);margin:0;padding:.25rem .5rem;font-family:var(--display);font-weight:900}
.modal p{margin:.5rem 0}
.modal .fine{font-family:var(--display);font-weight:600;font-size:.8rem;color:var(--taupe);margin-top:.6rem}
.authbox{max-width:28rem;margin:0 auto;background:var(--paper);border:1px solid var(--gold);outline:3px double var(--gold);outline-offset:3px;padding:1.75rem}
.authbox label{font-family:var(--display);font-weight:700;letter-spacing:.1em;text-transform:uppercase;font-size:.85rem;display:block;margin:.8rem 0 .3rem}
.authbox input[type=email]{width:100%;padding:.7rem .8rem;border:1px solid var(--taupe);background:#fff;font-family:var(--body);font-size:1rem}
.authbox .steal{border:0;cursor:pointer;width:100%}
.authbox .steal[disabled]{opacity:.55;cursor:wait}
.auth-or{text-align:center;font-family:var(--display);font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--taupe);margin:1.1rem 0 .4rem}
.auth-oauth{display:block;width:100%;margin-top:.6rem;background:var(--vault);color:var(--cream);border:1px solid var(--gold);font-family:var(--display);font-weight:800;letter-spacing:.14em;text-transform:uppercase;text-align:center;padding:.65rem 1rem;font-size:1rem;cursor:pointer}
.auth-oauth:hover{background:#2A2A31;color:var(--gold)}
.auth-status{margin-top:1rem;padding:.7rem .8rem;border:1px solid var(--gold);background:var(--cream);display:none}
.auth-status.show{display:block}
.auth-status.err{border-color:var(--crimson);color:var(--crimson)}
.auth-fine{font-size:.85rem;color:var(--taupe);margin-top:.8rem}
@media (max-width:560px){.hero .inner{padding:2.2rem 1rem 0}main{padding:1.75rem 1rem 2.5rem}.vault,.blueprint{margin-left:-1rem;margin-right:-1rem}}
@media (max-width:640px){.bookdetail{grid-template-columns:1fr}}
`;

// Nav: "For Authors" -> #breakin exactly as in the v2 draft (the Break In
// section on the homepage). On other pages the same anchor is /#breakin so
// it still lands on the section.
const NAV = (page) => `<nav><a class="mark" href="/">ebookcrook<small>EST. 2026 &middot; NO BOOKS STOLEN</small></a><div class="links"><a href="/heist">Today's Heist</a><a href="/loot">The Loot</a><a href="/browse">Browse</a><a href="${page === "home" ? "#breakin" : "/#breakin"}">For Authors</a><a href="/login" id="nav-auth">Sign in</a><a class="join" href="#" data-open-crew>Join the crew</a></div></nav>`;

const FOOTER = `<footer><p class="legal">No books were stolen. Every deal is a real, legal discount from the author or publisher.</p><p>&copy; 2026 Ason Peikoff &middot; <a href="https://peikoff.net/">peikoff.net</a> &middot; <a href="https://postsocialist.com/">Post-socialist Press</a> &middot; <a href="https://www.3rdren.com/">Third Renaissance Books</a> &middot; For authors: <a href="https://authorpreflight.com/">Author Preflight</a> &middot; <a href="https://submit1x.com/">Submit1x</a> &middot; <a href="https://www.peikoffagency.com/">Peikoff Literary Agency</a> &middot; <a href="/privacy">Privacy</a> &middot; <a href="/contact">Contact</a></p><p>ebookcrook — Skyline Heist.</p></footer>`;

// Signup paused Dec 4, 2026 (Ason): the Substack embed clashed with the
// design (Substack's own blue styling + old icon). No form that submits
// nowhere, no fake signup — just this notice until signup returns prettied up.
const SIGNUP_FORM = (id) => `<div class="crew-embed" id="${id}">
  <p class="soon-note">Join free — create your account to get the daily Heist and price-drop alerts. <a href="/login"><b>Sign up / sign in &rarr;</b></a></p>
</div>`;
const MODAL = `<div class="modal-backdrop" id="crew-modal" role="dialog" aria-modal="true" aria-label="Join the crew">
  <div class="modal">
    <button class="x" type="button" data-close-crew aria-label="Close">&times;</button>
    <h2>Join the crew</h2>
    <p>Get the daily Heist in your inbox — $0.99 steals and deep discounts, matched to what you like to read.</p>
    ${SIGNUP_FORM("crew-modal-form")}
  </div>
</div>
<script>
(function () {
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
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); } });
  // Auto-open ~8 seconds after load, Home only (body[data-page="home"]).
  if (document.body && document.body.dataset.page === 'home') {
    setTimeout(openModal, 8000);
  }
  // Front-end only: the authors Break In form submits nowhere yet (no backend
  // in this static draft). Show the confirmation in place.
  document.querySelectorAll('.crew-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.outerHTML = '<p><strong>You\u2019re in the crew \u2014 the first Heist lands tomorrow morning.</strong></p><p class="fine">Daily email signup is not open yet. Write to <a href="mailto:contact@ebookcrook.com">contact@ebookcrook.com</a>.</p>';
      setTimeout(closeModal, 4000);
    });
  });
})();
</script>`;
const ADSENSE = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6732133231424160"
     crossorigin="anonymous"></script>`;

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800;900&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">`;


// ---------------------------------------------------------------- auth ---
// Supabase Auth, ebookcrook's own project/user pool. Publishable key is
// public by design (row-level security is the boundary). No Google (off).
const SUPABASE_URL = "https://ecbqbvicfamkiahapguk.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_UzITQxPrZOohONxP6P4Rgg_GsEhsQ2N";
const AUTH_SCRIPT = `<script>
(function () {
  var SB = "${SUPABASE_URL}";
  var KEY = "${SUPABASE_PUBLISHABLE_KEY}";
  var STORE = "ebookcrook-session";
  function status(msg, isErr) {
    var el = document.getElementById("auth-status");
    if (!el) return;
    el.textContent = msg;
    el.className = "auth-status show" + (isErr ? " err" : "");
  }
  function save(sess) { try { localStorage.setItem(STORE, JSON.stringify(sess)); } catch (e) {} }
  function load() { try { return JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) { return null; } }
  function clear() { try { localStorage.removeItem(STORE); } catch (e) {} }
  function headers(token) {
    var h = { "apikey": KEY, "Content-Type": "application/json" };
    h["Authorization"] = "Bearer " + (token || KEY);
    return h;
  }
  function friendly(err, fallback) {
    var m = (err && (err.msg || err.message || err.error_description || err.error)) || "";
    if (/rate limit|too many|429/i.test(m) || (err && err.code === 429)) {
      return "Too many sign-in emails right now — our mailer only allows a few per hour. Wait a bit and try again, or use GitHub or Microsoft below.";
    }
    if (/invalid.*email|unable to validate email/i.test(m)) return "That email address does not look valid — check it and try again.";
    if (/expired|otp_expired/i.test(m)) return "That sign-in link has expired or was already used. Request a fresh one below.";
    return m || fallback;
  }
  function paintNav(sess) {
    var a = document.getElementById("nav-auth");
    if (!a) return;
    if (sess && sess.user && sess.user.email) {
      a.textContent = sess.user.email;
      a.href = "/login";
      a.title = "Your account — sign out";
    } else {
      a.textContent = "Sign in";
      a.href = "/login";
    }
    var box = document.getElementById("signed-in-box");
    var formBox = document.getElementById("sign-in-box");
    if (box && formBox) {
      if (sess) {
        box.style.display = "block";
        formBox.style.display = "none";
        var who = document.getElementById("signed-in-who");
        if (who) who.textContent = (sess.user && sess.user.email) || "your account";
      } else {
        box.style.display = "none";
        formBox.style.display = "block";
      }
    }
  }
  function fetchUser(sess) {
    return fetch(SB + "/auth/v1/user", { headers: headers(sess.access_token) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (u) { if (u) { sess.user = u; save(sess); } paintNav(sess); return sess; })
      .catch(function () { paintNav(sess); return sess; });
  }
  function refresh(sess) {
    return fetch(SB + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST", headers: headers(),
      body: JSON.stringify({ refresh_token: sess.refresh_token })
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (x) {
        if (!x.ok || !x.d.access_token) { clear(); paintNav(null); return null; }
        var next = { access_token: x.d.access_token, refresh_token: x.d.refresh_token,
          expires_at: Date.now() + (x.d.expires_in || 3600) * 1000, user: x.d.user || sess.user };
        save(next); paintNav(next); return next;
      }).catch(function () { paintNav(sess); return sess; });
  }
  // 1) Tokens / errors arriving in the URL fragment (magic link, OAuth).
  var hash = new URLSearchParams(location.hash.replace(/^#/, ""));
  var query = new URLSearchParams(location.search);
  var errDesc = hash.get("error_description") || query.get("error_description") || hash.get("error") || query.get("error");
  if (hash.get("access_token")) {
    var sess = { access_token: hash.get("access_token"), refresh_token: hash.get("refresh_token"),
      expires_at: Date.now() + (parseInt(hash.get("expires_in") || "3600", 10)) * 1000, user: null };
    save(sess);
    history.replaceState(null, "", location.pathname);
    fetchUser(sess).then(function () { status("You are signed in. Happy stealing — legally, of course."); });
  } else if (errDesc) {
    history.replaceState(null, "", location.pathname);
    status(friendly({ message: errDesc.replace(/\+/g, " ") }, "Sign-in did not work. Try again below."), true);
    paintNav(load());
  } else {
    var cur = load();
    if (cur && cur.expires_at && cur.expires_at < Date.now() + 60000 && cur.refresh_token) refresh(cur);
    else paintNav(cur);
  }
  // 2) Magic link form.
  var form = document.getElementById("magic-form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("magic-email").value.trim();
    var btn = document.getElementById("magic-btn");
    if (!email) { status("Enter your email address first.", true); return; }
    btn.disabled = true; btn.textContent = "Sending…";
    var redirect = location.origin + "/auth/callback";
    fetch(SB + "/auth/v1/otp?redirect_to=" + encodeURIComponent(redirect), {
      method: "POST", headers: headers(),
      body: JSON.stringify({ email: email, create_user: true })
    }).then(function (r) {
      return r.text().then(function (t) { var d = {}; try { d = JSON.parse(t); } catch (e2) {} return { ok: r.ok, status: r.status, d: d }; });
    }).then(function (x) {
      btn.disabled = false; btn.textContent = "Email me a sign-in link";
      if (x.ok) status("Check your inbox — we sent a sign-in link to " + email + ". It expires shortly and works once. No password needed.");
      else status(friendly(x.d, "We could not send the sign-in email. Try GitHub or Microsoft below."), true);
    }).catch(function () {
      btn.disabled = false; btn.textContent = "Email me a sign-in link";
      status("Network hiccup — we could not reach the sign-in service. Try again, or use GitHub or Microsoft below.", true);
    });
  });
  // 3) OAuth buttons (GitHub / Microsoft only).
  document.querySelectorAll("[data-oauth]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var redirect = location.origin + "/auth/callback";
      location.href = SB + "/auth/v1/authorize?provider=" + btn.getAttribute("data-oauth") +
        "&redirect_to=" + encodeURIComponent(redirect);
    });
  });
  // 4) Sign out.
  document.querySelectorAll("[data-signout]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cur = load();
      var done = function () { clear(); paintNav(null); status("Signed out. See you at the next heist."); };
      if (!cur) { done(); return; }
      fetch(SB + "/auth/v1/logout", { method: "POST", headers: headers(cur.access_token) })
        .then(done).catch(done);
    });
  });
})();
</script>`;

function loginPage() {
  const body = `
<main>
  <div class="secnum">Readers first</div>
  <h2>Sign <span class="gold">in</span></h2>
  <p class="sub">One account for ebookcrook — readers and authors alike. No password to remember: we email you a sign-in link.</p>
  <div class="rule"></div>
  <div class="authbox">
    <div id="sign-in-box">
      <form id="magic-form">
        <label for="magic-email">Email address</label>
        <input type="email" id="magic-email" name="email" autocomplete="email" required placeholder="you@example.com">
        <button class="steal" id="magic-btn" type="submit">Email me a sign-in link</button>
      </form>
      <div class="auth-or">or</div>
      <button class="auth-oauth" type="button" data-oauth="github">Continue with GitHub</button>
      <button class="auth-oauth" type="button" data-oauth="azure">Continue with Microsoft</button>
      <p class="auth-fine">New here? The same link creates your account. Sign-in emails are limited to a few per hour, so if one does not arrive, wait a bit — or use GitHub or Microsoft.</p>
    </div>
    <div id="signed-in-box" style="display:none">
      <p><strong>You are signed in</strong> as <span id="signed-in-who">your account</span>.</p>
      <p class="auth-fine">Grab today&rsquo;s heist, then come back tomorrow for the next one.</p>
      <a class="steal" href="/heist">Today&rsquo;s Heist</a>
      <button class="auth-oauth" type="button" data-signout>Sign out</button>
    </div>
    <div class="auth-status" id="auth-status" role="status" aria-live="polite"></div>
  </div>
</main>`;
  return layout("Sign in", body, "login");
}


function layout(title, body, page, extraHead = ADSENSE) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — ebookcrook</title>
<meta name="description" content="ebookcrook: steal-worthy ebook deals, 100% legal. Daily heists on great ebooks at silly prices.">
<link rel="icon" type="image/png" href="/favicon.png">
${FONTS}
<style>${CSS}</style>${extraHead}
</head>
<body data-page="${esc(page)}">
${NAV(page)}
${body}
${FOOTER}
${MODAL}
${AUTH_SCRIPT}
</body>
</html>`;
}

// ---------------------------------------------------------------- pages ---
const SKYLINE = `<svg class="skyline" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="0" width="1200" height="120" fill="#1A1A1E"/>
    <g fill="#0E0E11">
      <rect x="20" y="55" width="70" height="65"/><rect x="110" y="30" width="60" height="90"/>
      <rect x="190" y="60" width="90" height="60"/><rect x="300" y="15" width="55" height="105"/>
      <rect x="375" y="50" width="80" height="70"/><rect x="475" y="35" width="60" height="85"/>
      <rect x="555" y="65" width="95" height="55"/><rect x="670" y="20" width="55" height="100"/>
      <rect x="745" y="55" width="85" height="65"/><rect x="850" y="40" width="60" height="80"/>
      <rect x="930" y="60" width="90" height="60"/><rect x="1040" y="25" width="60" height="95"/>
      <rect x="1120" y="55" width="70" height="65"/>
    </g>
    <g fill="#C9A227">
      <rect x="130" y="45" width="8" height="10"/><rect x="150" y="65" width="8" height="10"/>
      <rect x="320" y="30" width="8" height="10"/><rect x="320" y="55" width="8" height="10"/>
      <rect x="495" y="50" width="8" height="10"/><rect x="690" y="35" width="8" height="10"/>
      <rect x="690" y="60" width="8" height="10"/><rect x="870" y="55" width="8" height="10"/>
      <rect x="1060" y="40" width="8" height="10"/><rect x="1060" y="65" width="8" height="10"/>
      <rect x="40" y="70" width="8" height="10"/><rect x="770" y="70" width="8" height="10"/>
    </g>
    <rect x="0" y="116" width="1200" height="4" fill="#C9A227"/>
  </svg>`;

const TICKER = `<div class="ticker">Price verified 16 min ago &nbsp;&middot;&nbsp; $0.99 &nbsp;&middot;&nbsp; Save up to 90% &nbsp;&middot;&nbsp; 9 deals on the table today &nbsp;&middot;&nbsp; No books were stolen</div>`;

// The 8 Break In offers shown on the homepage, exactly as in the v2 draft.
// (The full 21 offerings live on /authors.)
const OFFERS_HOME = [
  ["Daily email Featured Deal", "Genre-targeted, editorially curated — one book, one day, in the daily Heist email."],
  ["Self-serve ads", "Set your own budget and bid — open to any book, no editorial gate."],
  ["Website / front-page feature", "Your book on the front page for its promo day."],
  ["Social media post", "Your featured book posted to our social feeds."],
  ["Author profile + follow alerts", "Readers follow you and get new-release and preorder alerts."],
  ["Dedicated email blast", "A whole-list solo email for one book."],
  ["Author storefront / direct sales", "Sell print and ebook direct, keep your readers' emails, daily payouts."],
  ["Price Drops page pin", "Extra-visibility pin on the Price Drops page."],
];

function breakInSection() {
  return `<section class="blueprint" id="breakin">
    <div class="secnum">04 &mdash; For authors</div>
    <h2>Break <span style="color:var(--gold)">in</span></h2>
    <p class="sub">Authors are practically breaking in to list here. The plan is simple, the prices aren&rsquo;t set yet — every offering is pricing TBD.</p>
    <div class="steps">
      <div class="step"><div class="n">1</div><b>Case the joint</b><p>Look at the 21 offerings. Pick the ones that fit your book — a Featured Deal, a self-serve ad, a front-page feature, a whole-list email.</p></div>
      <div class="step"><div class="n">2</div><b>Pick your lock</b><p>Submit your book with its price, its retailers, and its content ratings. No editorial gate on self-serve ads.</p></div>
      <div class="step"><div class="n">3</div><b>Break in</b><p>Your book goes out to the crew. Readers steal it at a silly price, you keep the sale — and the reader.</p></div>
    </div>
    <div class="offers">${OFFERS_HOME.map(([t, d]) => `<div class="offer"><b>${esc(t)}</b><p>${esc(d)}</p><span class="tbd">Pricing: TBD</span></div>`).join("")}</div>
    <p style="margin-top:1.5rem;text-align:center"><a class="steal" style="display:inline-block" href="/authors">See all 21 offerings &rarr;</a></p>
  </section>`;
}

function homePage() {
  const featured = BOOKS.slice(0, 8);
  const loot = BOOKS.filter((b) => b.price === 0.99).slice(0, 6);
  const body = `
<header class="hero">
  <div class="rays"></div>
  <div class="inner">
    <div class="issueline">Heist No. 001 <span>&middot; December 4, 2026 &middot; Daily</span></div>
    <h1>Ebook<span class="steal">crook</span></h1>
    <div class="strapline">Deals so good, it feels like <em>stealing.</em></div>
    <p class="sub">Every day, a new heist: great ebooks at silly prices, $0.99 steals and deep discounts. It&rsquo;s not stealing. The authors still get paid.</p>
    <span class="badge">Today&rsquo;s Heist is open</span>
  </div>
  ${SKYLINE}
</header>
${TICKER}
<main>
  <section id="heist">
    <div class="secnum">01 &mdash; Case files</div>
    <h2>Today&rsquo;s <span class="gold">Heist</span></h2>
    <p class="sub">The day&rsquo;s best steals, filed as case files. $0.99 deals and deep discounts, prices verified.</p>
    <div class="rule"></div>
    <div class="grid">${featured.map(bookCard).join("")}</div>
    <p class="more"><a class="steal" style="display:inline-block" href="/heist">See the full heist &rarr;</a></p>
  </section>

  <section class="loot" id="loot">
    <div class="secnum">02 &mdash; $0.99 steals</div>
    <h2>The <span class="gold">Loot</span></h2>
    <p class="sub">The $0.99 shelf. Take what you want — it&rsquo;s all legal, all above board, all practically stolen.</p>
    <div class="rule"></div>
    <div class="shelf">${loot.map(bookCard).join("")}</div>
  </section>

  <section class="vault" id="vault">
    <div class="secnum">03 &mdash; Case the joint</div>
    <h2>Browse the <span style="color:var(--gold)">vault</span></h2>
    <p class="sub">Seven vaults, seven kinds of loot. Pick a door.</p>
    <div class="vaultgrid">${genreTiles()}</div>
  </section>

  <section class="wanted" id="crew">
    <div class="kicker">Wanted &mdash; readers</div>
    <h2>Join the crew</h2>
    <p>Get the daily Heist in your inbox — $0.99 steals and deep discounts, matched to what you like to read. One email a day.</p>
    ${SIGNUP_FORM("crew-inline-form")}
    <p class="fine">Unsubscribe anytime. No books were stolen in the sending of this email.</p>
  </section>

  ${breakInSection()}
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
  <div class="draftnote">Real books, real prices checked Dec 2026 — the top ebooks of the past 12 months, free advertising for their authors. Prices change; Amazon shows the final price.</div>
  <div class="secnum">01 &mdash; Case files</div>
  <h2>Today&rsquo;s <span class="gold">Heist</span></h2>
  <p class="sub">Every deal on the table today — $0.99 and under $2.99. Prices verified, savings shown, no books stolen.</p>
  <div class="rule"></div>
  <div class="filters" id="filters">
    <button data-filter-price="all" class="${price === "" ? "on" : ""}">All deals</button>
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
        if (price === 'under299') { ok = ['099','under299'].indexOf(card.dataset.price) !== -1; }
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

function lootPage() {
  // Was /free: renamed to /loot Dec 4 — free is not a thing on ebookcrook.
  // The old /free address 301s to /loot (see router).
  const cheap = BOOKS.filter((b) => b.price === 0.99);
  const body = `
<main>
  <div class="secnum">02 &mdash; $0.99 steals</div>
  <h2>The <span class="gold">Loot</span></h2>
  <p class="sub">$0.99 steals. Less than a coffee. More than worth it.</p>
  <div class="rule"></div>
  <div class="grid">${cheap.map(bookCard).join("")}</div>
</main>`;
  return layout("The Loot — $0.99 ebooks", body, "loot");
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
  <div class="secnum">03 &mdash; Case the joint</div>
  <h2>Case the <span class="gold">joint</span></h2>
  <p class="sub">Browse the whole haul by genre. Pick a shelf, find your next steal.</p>
  <div class="rule"></div>
  <section class="vault" style="margin:0 0 1rem">
    <div class="vaultgrid" style="margin-top:0">${genreTiles()}</div>
  </section>
  ${sections}
</main>`;
  return layout("Browse by genre — ebookcrook", body, "browse");
}

function bookPage(b) {
  const sample = ``;
  const retailRows = [];
  if (b.amazon) {
    retailRows.push(`<tr><td>Amazon</td><td><a href="${esc(b.amazon)}">${esc(b.amazonLabel || "Find it on Amazon (search)")}</a></td><td>${b.price == null ? "Price coming soon" : money(b.price)}</td></tr>`);
  }
  retailRows.push(`<tr><td>Apple Books</td><td>Retailer link coming soon — not verified yet</td><td>${b.price == null ? "—" : money(b.price)}</td></tr>`);
  retailRows.push(`<tr><td>Kobo</td><td>Retailer link coming soon — not verified yet</td><td>${b.price == null ? "—" : money(b.price)}</td></tr>`);
  retailRows.push(`<tr><td>Barnes &amp; Noble</td><td>Retailer link coming soon — not verified yet</td><td>${b.price == null ? "—" : money(b.price)}</td></tr>`);
  const stealHref = b.amazon ? esc(b.amazon) : "#";
  const stealBtn = b.amazon
    ? `<a class="steal" href="${stealHref}">Steal it &rarr;</a>`
    : `<span class="steal" style="opacity:.6">Steal it — price coming soon</span>`;
  const body = `
<main>
  ${sample}
  <div class="bookdetail">
    ${coverHtml(b, true)}
    <div>
      <span class="stamp gold">${esc(b.tag)}</span>
      <h2 style="font-size:2rem; margin:.4rem 0 .15rem;">${esc(b.title)}</h2>
      <div class="detail-author">by ${esc(b.author)} · ${esc(b.genre)}</div>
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
      <p class="fine">Buy from your favorite store. The ebook is yours to own forever. No books were stolen — every deal is a real, legal discount from the author or publisher.</p>
      <p style="margin-top:1rem;"><a href="/heist">&larr; Back to today's heist</a></p>
    </div>
  </div>
</main>`;
  return layout(`${b.title} by ${b.author}`, body, "book");
}

function authorsPage() {
  const list = (items) =>
    `<div class="offers">${items.map(([t, d]) => `<div class="offer"><b>${esc(t)}</b><p>${esc(d)}</p><span class="tbd">PRICING: TBD</span></div>`).join("")}</div>`;
  const body = `
<main>
  <div class="secnum">04 &mdash; For authors</div>
  <h2>For Authors &mdash; steal the <span class="gold">spotlight</span></h2>
  <p class="sub">Authors are practically breaking in to list here. Every offering below is planned for ebookcrook — and every price is TBD. No price is set yet, and none is shown here.</p>
  <div class="rule"></div>
  <div class="steps" style="margin-top:0">
    <div class="step" style="border-color:var(--golddeep)"><div class="n">1</div><b>Case the joint</b><p>Look at the 21 offerings. Pick the ones that fit your book — a Featured Deal, a self-serve ad, a front-page feature, a whole-list email.</p></div>
    <div class="step" style="border-color:var(--golddeep)"><div class="n">2</div><b>Pick your lock</b><p>Submit your book with its price, its retailers, and its content ratings. No editorial gate on self-serve ads.</p></div>
    <div class="step" style="border-color:var(--golddeep)"><div class="n">3</div><b>Break in</b><p>Your book goes out to the crew. Readers steal it at a silly price, you keep the sale — and the reader.</p></div>
  </div>
  <h2 style="margin-top:2.5rem">For readers &mdash; what your book gets</h2>
  ${list(OFFERINGS_READERS)}
  <h2 style="margin-top:2.5rem">For authors &mdash; what you can buy</h2>
  ${list(OFFERINGS_AUTHORS)}
  <div class="signup">
    <h2>Break in — submit a book</h2>
    <p>Front-end only in this draft: this form posts nowhere yet. The author dashboard and submissions backend land next — for now, tell us about the book and we'll hold the thought.</p>
    <form class="crew-form" id="breakin-form" method="post" action="mailto:contact@ebookcrook.com" enctype="text/plain">
      <label for="bi-title">Book title</label><br>
      <input type="text" id="bi-title" name="title" required placeholder="Your book's title"><br>
      <label for="bi-author">Author name</label><br>
      <input type="text" id="bi-author" name="author" required placeholder="Your name"><br>
      <label for="bi-email">Email address</label><br>
      <input type="email" id="bi-email" name="email" required placeholder="you@example.com"><br>
      <label for="bi-genre">Genre</label><br>
      <select id="bi-genre" name="genre">${GENRES.map((g) => `<option>${esc(g)}</option>`).join("")}</select><br>
      <label for="bi-price">Deal price you'd like to run</label><br>
      <input type="text" id="bi-price" name="dealPrice" placeholder="e.g. $0.99"><br>
      <label for="bi-blurb">One-line pitch</label><br>
      <textarea id="bi-blurb" name="blurb" rows="3" placeholder="What makes a reader steal this one?"></textarea>
      <button type="submit">Break in</button>
      <p class="fine">Questions about listing a book? Email <a href="mailto:contact@ebookcrook.com">contact@ebookcrook.com</a>.</p>
    </form>
  </div>
</main>`;
  return layout("For Authors — ebookcrook", body, "authors");
}

function aboutPage() {
  const body = `
<main>
  <div class="secnum">How it works</div>
  <h2>How it <span class="gold">works</span></h2>
  <p class="sub">A heist you can do in daylight — and the authors still get paid.</p>
  <div class="rule"></div>
  <div class="steps" style="margin-top:0">
    <div class="step" style="border-color:var(--golddeep)"><div class="n">1</div><b>Case the joint</b><p>Browse today's heist by genre, price, and how much you save. Content ratings on every book, so you know what you're stealing.</p></div>
    <div class="step" style="border-color:var(--golddeep)"><div class="n">2</div><b>Grab the loot</b><p>Buy from your favorite store — Amazon, Apple, Kobo, Barnes &amp; Noble. $0.99 steals and deep discounts, every day.</p></div>
    <div class="step" style="border-color:var(--golddeep)"><div class="n">3</div><b>Join the crew</b><p>Get the daily heist in your inbox, matched to the genres you like.</p></div>
  </div>
  <h2 style="margin-top:3rem">For readers</h2>
  <p>ebookcrook is open to all readers. Pick your genres, get one email a day with the deals that match, save books to a wishlist and get told when their price drops. Every price is verified and timestamped, every list price struck through, so the saving is real.</p>
  <h2 style="margin-top:2rem">For authors</h2>
  <p>List your book in the daily Featured Deal, run self-serve ads, get a front-page feature, a social post, a dedicated email blast — or sell direct from your own storefront and keep your readers' emails. <a href="/authors">See all 21 offerings</a>. Pricing is TBD for now; nothing is set yet.</p>
  <h2 style="margin-top:2rem">Is this legal?</h2>
  <p>Yes. No books were stolen. Every deal is a real, legal discount from the author or publisher — price drops and limited-time promotions the author chose to run. The heist is a joke. The discounts are real.</p>
  <h2 style="margin-top:2rem">Who runs it?</h2>
  <p>ebookcrook is from <a href="https://www.3rdren.com/">Third Renaissance Books</a>, Ason Peikoff's publisher.</p>
  <p style="margin-top:1.5rem"><a class="steal" style="display:inline-block" href="#" data-open-crew>Join the crew &rarr;</a></p>
</main>`;
  return layout("How it works — ebookcrook", body, "about");
}

function notFoundPage(path) {
  const body = `
<main>
  <div class="secnum">404 &mdash; Empty vault</div>
  <h2>Nothing <span class="gold">stashed</span> here.</h2>
  <p class="sub">No loot at <code>${esc(path)}</code> — the crew already cleaned this spot out, or it was never ours.</p>
  <div class="rule"></div>
  <p><a class="steal" style="display:inline-block" href="/">Back to today's heist &rarr;</a></p>
</main>`;
  return layout("Nothing stashed here — ebookcrook", body, "404");
}

// ---------------------------------------------------------------- router --
function privacyPage() {
  const body = `<main><div style="max-width:760px;margin:0 auto;padding:2rem 1.2rem">
<h1>Privacy</h1><p>Last updated December 27, 2026. ebookcrook.com is run by Ason Peikoff.</p>
<h2>What we collect</h2><p>If you sign in, our authentication provider, Supabase, processes your email address and, with GitHub or Microsoft sign-in, the basic profile that provider shares. Your session is kept in your browser's local storage. If you email us, we keep the message to answer it.</p>
<h2>Advertising and cookies</h2><p>We use Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites. Google's advertising cookies enable it and its partners to do this. You can opt out of personalized advertising at <a href="https://adssettings.google.com/">Google Ads Settings</a> or <a href="https://www.aboutads.info/">aboutads.info</a>. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.</p>
<h2>Other services</h2><p>Cloudflare hosts the site and processes technical request data such as IP addresses. Linked booksellers have their own policies.</p>
<h2>Your choices</h2><p>To ask for your data or have it deleted, email <a href="mailto:contact@ebookcrook.com">contact@ebookcrook.com</a>.</p></div></main>`;
  return layout("Privacy", body, "privacy");
}

function contactPage() {
  const body = `<main><div style="max-width:760px;margin:0 auto;padding:2rem 1.2rem"><h1>Contact</h1><p>Readers, authors and publishers: email <a href="mailto:contact@ebookcrook.com">contact@ebookcrook.com</a>.</p></div></main>`;
  return layout("Contact", body, "contact");
}

const HTML_HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "strict-transport-security": "max-age=31536000; includeSubDomains; preload",
};

// Site icon: the burglar (v3, Dec 3) as a 256px PNG, embedded base64 so the
// Worker serves it with no assets binding. Served at /favicon.png.
const FAVICON_PNG_B64 = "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";
function faviconResponse() {
  const bin = atob(FAVICON_PNG_B64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes, { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    // www canonical: apex redirects to www (same as v0).
    if (url.hostname === "ebookcrook.com") {
      url.hostname = "www.ebookcrook.com";
      return Response.redirect(url.toString(), 301);
    }
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (path === "/favicon.png" || path === "/favicon.ico") {
      return faviconResponse();
    }
    if (path === "/sitemap.xml") {
      const urls = ["/", "/heist", "/loot", "/browse", "/authors", "/about", "/privacy", "/contact", ...BOOKS.map((b) => "/book/" + b.slug)];
      const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map((u) => "  <url><loc>https://www.ebookcrook.com" + u + "</loc></url>").join("\n") + "\n</urlset>\n";
      return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }
    if (path === "/robots.txt") {
      return new Response("User-agent: *\nAllow: /\nDisallow: /auth/\n\nSitemap: https://www.ebookcrook.com/sitemap.xml\n", { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }
    if (path === "/638b0ac5f2dd83a33ad7b0a27335cd84.txt") {
      return new Response("638b0ac5f2dd83a33ad7b0a27335cd84", { headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    // AdSense ads.txt: authorizes our publisher ID so AdSense can show ads.
    if (path === "/rss.xml" || path === "/feed.xml" || path === "/feed") {
      try {
        const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
        const real = (typeof BOOKS !== "undefined" && Array.isArray(BOOKS) ? BOOKS : []).filter((b) => b && b.real);
        let items;
        if (real.length) {
          items = real.map((b) => {
            const link = "https://www.ebookcrook.com/book/" + b.slug;
            const price = b.price != null ? " $" + Number(b.price).toFixed(2) + (b.listPrice != null ? " (list $" + Number(b.listPrice).toFixed(2) + ")" : "") + "." : "";
            const desc = (b.author ? "by " + b.author + ". " : "") + (b.blurb || "") + price + (b.note ? " " + b.note : "");
            return "    <item><title>" + esc(b.title) + "</title><link>" + esc(link) + "</link><guid isPermaLink=\"true\">" + esc(link) + "</guid><description>" + esc(desc.trim()) + "</description>" + (b.genre ? "<category>" + esc(b.genre) + "</category>" : "") + "</item>";
          });
        } else {
          const pages = [
            ["Today's Heist", "https://www.ebookcrook.com/", "Daily ebook deals, readers first. Steal-worthy ebook deals, 100% legal."],
            ["Today's Heist - all deals", "https://www.ebookcrook.com/heist", "The day's ebook deals, filed as case files."],
            ["The Loot", "https://www.ebookcrook.com/loot", "Discount ebook deals on ebookcrook.com."],
            ["Browse the vault", "https://www.ebookcrook.com/browse", "Browse ebook deals by genre."],
            ["For Authors", "https://www.ebookcrook.com/authors", "Author offerings on ebookcrook.com. Pricing is TBD."],
            ["About ebookcrook", "https://www.ebookcrook.com/about", "About ebookcrook.com and its daily ebook deals."]
          ];
          items = pages.map((p) => "    <item><title>" + esc(p[0]) + "</title><link>" + esc(p[1]) + "</link><guid isPermaLink=\"true\">" + esc(p[1]) + "</guid><description>" + esc(p[2]) + "</description></item>");
        }
        const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>ebookcrook.com</title>\n    <link>https://www.ebookcrook.com/</link>\n    <atom:link href="https://www.ebookcrook.com/rss.xml" rel="self" type="application/rss+xml" />\n    <description>Daily ebook deals, readers first: steal-worthy ebook deals, 100% legal.</description>\n    <language>en-us</language>\n    <lastBuildDate>' + new Date().toUTCString() + '</lastBuildDate>\n' + items.join("\n") + '\n  </channel>\n</rss>\n';
        return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
      } catch (e) {
        return new Response("RSS feed temporarily unavailable.\n", { status: 500, headers: { "content-type": "text/plain; charset=utf-8" } });
      }
    }
    if (path === "/ads.txt") {
      return new Response("google.com, pub-6732133231424160, DIRECT, f08c47fec0942fa0\n", { headers: { "content-type": "text/plain", "cache-control": "public, max-age=3600" } });
    }
    // /free renamed to /loot Dec 4 (free is not a thing on ebookcrook) — keep the old address working.
    if (path === "/free") {
      url.pathname = "/loot";
      return Response.redirect(url.toString(), 301);
    }
    // Books retired in the Dec 24 2026 relaunch: send their old URLs to /browse.
    if (/^\/book\/(the-clockwork-heist|the-duchess-deal|empires-of-dust|how-to-steal-a-startup|the-glass-meridian|murder-at-the-book-fair|the-philosophers-heist|the-last-librarian|midnight-in-marrakesh)$/.test(path)) {
      return Response.redirect("https://www.ebookcrook.com/browse", 301);
    }
    if (path === "/index.html") {
      return Response.redirect("https://www.ebookcrook.com/", 301);
    }
    let html;
    let status = 200;
    if (path === "/") {
      html = homePage();
    } else if (path === "/heist") {
      html = heistPage(url);
    } else if (path === "/loot") {
      html = lootPage();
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
    } else if (path === "/privacy") {
      html = privacyPage();
    } else if (path === "/contact") {
      html = contactPage();
    } else if (path === "/about") {
      html = aboutPage();
    } else if (path === "/login" || path === "/auth/callback" || path === "/account") {
      html = loginPage();
    } else {
      html = notFoundPage(path);
      status = 404;
    }
    // Sign-in screens share one page: keep them out of the index.
    if (path === "/login" || path === "/auth/callback" || path === "/account") {
      html = html.replace("</head>", '<meta name="robots" content="noindex,follow">\n<link rel="canonical" href="https://www.ebookcrook.com/login">\n</head>');
    }
    if (status === 200 && !html.includes('rel="canonical"')) {
      html = html.replace("</head>", '<link rel="canonical" href="https://www.ebookcrook.com' + esc(path) + '">\n</head>');
    }
    return new Response(html, { status, headers: HTML_HEADERS });
  },
};
