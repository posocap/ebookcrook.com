// ebookcrook-com — Worker for ebookcrook.com (coming-soon / v0).
// Self-contained: no D1, no assets, no signup backend yet.
// v0 shows the heist hero, the four launch books, and how it works.
// The daily "Heist" email and author signups land with v1 (D1 + auth).
// Palette (per brief, Dec 3): vault charcoal #1A1A1E, paper cream #FFF8E7,
// amber gold #D97706, deep crimson #9B1C1C, ink #1F2937. No green, no blue.

const BOOKS = [
  {
    title: "Post-socialist Capitalism",
    author: "Ason Peikoff",
    note: "The rise of enlightened individualism.",
    tag: "FIRST HEIST",
  },
  {
    title: "Ninety-Three",
    author: "Victor Hugo · Third Renaissance Books",
    note: "Free with email signup — the lead magnet.",
    tag: "FREE LOOT",
  },
  {
    title: "Calumet K",
    author: "Third Renaissance Books reprint",
    note: "A lost classic, back in print.",
    tag: "COMING SOON",
  },
  {
    title: "Monna Vanna",
    author: "Third Renaissance Books reprint",
    note: "A lost classic, back in print.",
    tag: "COMING SOON",
  },
];

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ebookcrook — Deals so good, it feels like stealing.</title>
<meta name="description" content="ebookcrook: steal-worthy ebook deals, 100% legal. Daily heists on great ebooks, free and $0.99 finds, from Third Renaissance Books.">
<style>
  :root { --vault:#1A1A1E; --cream:#FFF8E7; --gold:#D97706; --crimson:#9B1C1C; --ink:#1F2937; --taupe:#6B6257; }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:Georgia, 'Times New Roman', serif; background:var(--cream); color:var(--ink); line-height:1.55; }
  header { background:var(--vault); color:var(--cream); padding:3.5rem 1.25rem 3rem; text-align:center; }
  header .mark { font-size:.85rem; letter-spacing:.35em; text-transform:uppercase; color:var(--gold); }
  header h1 { font-size:clamp(2.2rem, 7vw, 4rem); line-height:1.05; margin:.75rem 0; }
  header h1 em { color:var(--gold); font-style:normal; }
  header p { max-width:34rem; margin:0 auto; font-size:1.15rem; color:#E8E0D0; }
  .badge { display:inline-block; background:var(--crimson); color:#fff; font-family:system-ui, sans-serif; font-size:.8rem; font-weight:700; letter-spacing:.12em; padding:.35rem .8rem; border-radius:999px; margin-top:1.25rem; }
  main { max-width:56rem; margin:0 auto; padding:2.5rem 1.25rem 3rem; }
  h2 { font-size:1.6rem; margin-bottom:.25rem; }
  .sub { color:var(--taupe); margin-bottom:1.5rem; }
  .grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(15rem, 1fr)); gap:1rem; }
  .book { background:#fff; border:1px solid #EADFC6; border-radius:.75rem; padding:1.25rem; }
  .book .tag { font-family:system-ui, sans-serif; font-size:.7rem; font-weight:700; letter-spacing:.12em; color:var(--crimson); }
  .book h3 { font-size:1.2rem; margin:.4rem 0 .15rem; }
  .book .author { font-family:system-ui, sans-serif; font-size:.85rem; color:var(--taupe); }
  .book p { margin-top:.5rem; font-size:.95rem; }
  .how { display:grid; grid-template-columns:repeat(auto-fit, minmax(12rem, 1fr)); gap:1rem; margin-top:2.5rem; }
  .how div { border-top:3px solid var(--gold); padding-top:.75rem; }
  .how b { font-family:system-ui, sans-serif; }
  .cta { text-align:center; margin-top:3rem; background:var(--vault); color:var(--cream); border-radius:1rem; padding:2rem 1.25rem; }
  .cta h2 { color:var(--cream); }
  .cta p { color:#E8E0D0; max-width:30rem; margin:.5rem auto 1.25rem; }
  .cta a { display:inline-block; background:var(--gold); color:#fff; font-family:system-ui, sans-serif; font-weight:700; text-decoration:none; padding:.8rem 1.6rem; border-radius:999px; }
  footer { text-align:center; color:var(--taupe); font-size:.85rem; padding:0 1.25rem 2.5rem; }
  footer a { color:var(--ink); }
</style>
</head>
<body>
<header>
  <div class="mark">ebookcrook.com</div>
  <h1>Deals so good,<br>it feels like <em>stealing.</em></h1>
  <p>Every day, a new heist: great ebooks at silly prices, free finds, and $0.99 steals. It&rsquo;s not stealing. The authors still get paid.</p>
  <span class="badge">THE DAILY HEIST OPENS SOON</span>
</header>
<main>
  <h2>First on the take</h2>
  <p class="sub">Four books launch the crew. More authors break in soon.</p>
  <div class="grid">
    ${BOOKS.map(
      (b) => `<article class="book"><span class="tag">${b.tag}</span><h3>${b.title}</h3><div class="author">${b.author}</div><p>${b.note}</p></article>`,
    ).join("")}
  </div>
  <div class="how">
    <div><b>1. Case the joint</b><br>Browse the day&rsquo;s heist by genre, price, and how much you save.</div>
    <div><b>2. Grab the loot</b><br>Buy from your favorite store — Amazon, Apple, Kobo, Barnes &amp; Noble.</div>
    <div><b>3. Join the crew</b><br>Get the daily heist in your inbox, matched to what you like to read.</div>
  </div>
  <div class="cta">
    <h2>While the crew gears up</h2>
    <p>Ninety-Three, Victor Hugo&rsquo;s novel of the French Revolution, is free right now at Third Renaissance Books.</p>
    <a href="https://www.3rdren.com/">Steal Ninety-Three free &rarr;</a>
  </div>
</main>
<footer>
  <p>No books were stolen. Every deal is a real, legal discount from the author or publisher.</p>
  <p>&copy; 2026 Ason Peikoff &middot; <a href="https://peikoff.net/">peikoff.net</a> &middot; <a href="https://postsocialist.com/">Post-socialist Press</a></p>
</footer>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    // www canonical: apex redirects to www.
    if (url.hostname === "ebookcrook.com") {
      url.hostname = "www.ebookcrook.com";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      return new Response("Nothing stashed here yet.", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }
    return new Response(PAGE, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "strict-transport-security": "max-age=31536000; includeSubDomains; preload",
      },
    });
  },
};
