/* AURÃ‰LIA JEWELS - Storefront JS (static demo, Supabase-ready) */
const STORE = {
  name: "AURÃ‰LIA",
  currency: "PKR",
  shipping: 2500,
  freeShipping: 50000,
  whatsapp: "+92 300 1234567",
  email: "hello@aureliajewels.pk",
  address: "MM Alam Road, Gulberg III, Lahore, Pakistan"
};

const CATEGORIES = [
  { slug: "gold-jewellery", name: "Gold Jewellery" },
  { slug: "diamond-jewellery", name: "Diamond Jewellery" },
  { slug: "rings", name: "Rings" },
  { slug: "necklaces", name: "Necklaces" },
  { slug: "earrings", name: "Earrings" },
  { slug: "bracelets-bangles", name: "Bracelets & Bangles" },
  { slug: "bridal-collection", name: "Bridal Collection" }
];

const IMG = (id, w=700, q=60) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}&fm=webp`;
const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1125"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f3ede4"/><stop offset="100%" stop-color="#e6d8c2"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><circle cx="450" cy="520" r="92" fill="none" stroke="#c8a96a" stroke-width="2"/><circle cx="450" cy="520" r="58" fill="none" stroke="#c8a96a" stroke-width="1.5"/><path d="M450 430 L492 500 L450 590 L408 500 Z" fill="none" stroke="#c8a96a" stroke-width="1.5"/><text x="450" y="700" font-family="Georgia,serif" font-size="28" fill="#8a7657" text-anchor="middle" letter-spacing="10">AURELIA</text></svg>');

const DEFAULT_PRODUCTS = [
  {id:"AJ-001",name:"Seraphine Diamond Solitaire Ring",category:"Rings",collection:["diamond-jewellery","rings"],price:185000,originalPrice:210000,material:"18K White Gold, 0.75ct Diamond",sizes:["5","6","7","8"],stock:8,rating:4.9,reviews:32,badge:"Bestseller",description:"A timeless solitaire crafted in luminous 18K white gold, centered with a brilliant-cut diamond. Designed for proposals, milestones, and moments that deserve forever.",images:["photo-1605100804763-247f67b3557e","photo-1603561591411-07134e71a2a9","photo-1603974372039-adc49044b6bd"],created:"2026-04-01"},
  {id:"AJ-002",name:"Aurora Gold Pendant Necklace",category:"Necklaces",collection:["gold-jewellery","necklaces"],price:68500,originalPrice:78000,material:"22K Gold",sizes:["16 inch","18 inch"],stock:12,rating:4.8,reviews:24,badge:"New",description:"A delicate 22K gold pendant with a soft, luminous finish. An effortless signature piece that elevates everyday elegance.",images:["photo-1602173574767-37ac01994b2a","photo-1611652022419-a9419f74343d","photo-1599643478518-a784e5dc4c8f"],created:"2026-04-10"},
  {id:"AJ-003",name:"Celeste Diamond Drop Earrings",category:"Earrings",collection:["diamond-jewellery","earrings"],price:145000,originalPrice:145000,material:"18K White Gold, Diamonds",sizes:["One Size"],stock:6,rating:4.9,reviews:18,badge:"New",description:"Graceful drop earrings that catch the light with every movement. Hand-set diamonds in a refined silhouette for evening glamour.",images:["photo-1635767798638-3e25273a8236","photo-1535632066927-ab7c9ab60908","photo-1617038260627-4577e5d4e6e8"],created:"2026-04-12"},
  {id:"AJ-004",name:"Noor Bridal Kundan Set",category:"Bridal Collection",collection:["gold-jewellery","bridal-collection","necklaces"],price:425000,originalPrice:475000,material:"22K Gold, Kundan, Pearls",sizes:["Custom"],stock:4,rating:5.0,reviews:11,badge:"Bridal",description:"A regal bridal set crafted for the modern bride. Intricate kundan work with pearl accents, made to be treasured across generations.",images:["photo-1610694955371-d4a3e0ce4b52","photo-1601121141461-9d6647bca1ed","photo-1599643478518-a784e5dc4c8f"],created:"2026-03-20"},
  {id:"AJ-005",name:"Luna Gold Hoop Earrings",category:"Earrings",collection:["gold-jewellery","earrings"],price:42000,originalPrice:42000,material:"21K Gold",sizes:["Small","Medium"],stock:15,rating:4.7,reviews:41,badge:"Bestseller",description:"Polished gold hoops with a perfect weight and shine. The everyday essential that never goes out of style.",images:["photo-1630019852942-f89202989a59","photo-1535632066927-ab7c9ab60908","photo-1635767798638-3e25273a8236"],created:"2026-02-15"},
  {id:"AJ-006",name:"Ã‰toile Diamond Tennis Bracelet",category:"Bracelets & Bangles",collection:["diamond-jewellery","bracelets-bangles"],price:265000,originalPrice:295000,material:"18K White Gold, Diamonds",sizes:["S","M","L"],stock:5,rating:4.9,reviews:15,badge:"Luxury",description:"A river of light for your wrist. Precision-set diamonds in a classic tennis silhouette with a secure clasp.",images:["photo-1611591437281-460bfbe1220a","photo-1573408301185-9146fe634ad0","photo-1515562141207-7a88fb7ce338"],created:"2026-03-05"},
  {id:"AJ-007",name:"Mira Gold Chain Necklace",category:"Necklaces",collection:["gold-jewellery","necklaces"],price:98500,originalPrice:98500,material:"22K Gold",sizes:["18 inch","20 inch","22 inch"],stock:10,rating:4.8,reviews:29,badge:"",description:"A beautifully weighted 22K gold chain with a rich, warm glow. Perfect alone or layered with your favourite pendant.",images:["photo-1611652022419-a9419f74343d","photo-1602173574767-37ac01994b2a","photo-1599643478518-a784e5dc4c8f"],created:"2026-01-28"},
  {id:"AJ-008",name:"Valentina Diamond Engagement Ring",category:"Rings",collection:["diamond-jewellery","rings"],price:320000,originalPrice:350000,material:"Platinum, 1.0ct Diamond",sizes:["5","6","7","8"],stock:3,rating:5.0,reviews:9,badge:"Bestseller",description:"A breathtaking engagement ring featuring a 1.0ct centre diamond in a refined platinum setting. Made for the yes that changes everything.",images:["photo-1603561591411-07134e71a2a9","photo-1605100804763-247f67b3557e","photo-1603974372039-adc49044b6bd"],created:"2026-04-05"},
  {id:"AJ-009",name:"Zara Pearl Drop Earrings",category:"Earrings",collection:["gold-jewellery","earrings"],price:38500,originalPrice:45000,material:"21K Gold, Freshwater Pearls",sizes:["One Size"],stock:18,rating:4.6,reviews:36,badge:"Sale",description:"Lustrous freshwater pearls suspended from warm gold. Soft, feminine, and beautifully versatile.",images:["photo-1535632066927-ab7c9ab60908","photo-1635767798638-3e25273a8236","photo-1630019852942-f89202989a59"],created:"2026-02-10"},
  {id:"AJ-010",name:"Imperial Gold Bangle Set",category:"Bracelets & Bangles",collection:["gold-jewellery","bracelets-bangles","bridal-collection"],price:175000,originalPrice:175000,material:"22K Gold",sizes:["2.4","2.6","2.8"],stock:7,rating:4.8,reviews:22,badge:"",description:"A set of finely crafted 22K gold bangles with a rich traditional finish. A cherished addition to any jewellery collection.",images:["photo-1611591437281-460bfbe1220a","photo-1573408301185-9146fe634ad0","photo-1515562141207-7a88fb7ce338"],created:"2026-01-12"},
  {id:"AJ-011",name:"Lyra Diamond Stud Earrings",category:"Earrings",collection:["diamond-jewellery","earrings"],price:89000,originalPrice:99000,material:"18K White Gold, Diamonds",sizes:["One Size"],stock:14,rating:4.8,reviews:47,badge:"Bestseller",description:"Classic diamond studs that bring effortless sparkle to every day. Secure, comfortable, and endlessly wearable.",images:["photo-1635767798638-3e25273a8236","photo-1535632066927-ab7c9ab60908","photo-1515562141207-7a88fb7ce338"],created:"2026-03-15"},
  {id:"AJ-012",name:"Rania Emerald Gold Ring",category:"Rings",collection:["gold-jewellery","rings"],price:125000,originalPrice:125000,material:"22K Gold, Emerald",sizes:["5","6","7","8"],stock:6,rating:4.7,reviews:13,badge:"New",description:"A vivid emerald set in rich 22K gold. A statement of colour, character, and fine craftsmanship.",images:["photo-1603974372039-adc49044b6bd","photo-1605100804763-247f67b3557e","photo-1603561591411-07134e71a2a9"],created:"2026-04-08"},
  {id:"AJ-013",name:"Ayesha Bridal Choker Necklace",category:"Bridal Collection",collection:["gold-jewellery","bridal-collection","necklaces"],price:385000,originalPrice:420000,material:"22K Gold, Polki, Stones",sizes:["Custom"],stock:3,rating:5.0,reviews:7,badge:"Bridal",description:"A magnificent bridal choker with traditional polki craftsmanship. Designed to frame the bride in radiant splendour.",images:["photo-1599643478518-a784e5dc4c8f","photo-1611652022419-a9419f74343d","photo-1610694955371-d4a3e0ce4b52"],created:"2026-03-25"},
  {id:"AJ-014",name:"Sofia Diamond Pendant",category:"Necklaces",collection:["diamond-jewellery","necklaces"],price:112000,originalPrice:112000,material:"18K White Gold, Diamond",sizes:["16 inch","18 inch"],stock:11,rating:4.8,reviews:20,badge:"",description:"A single radiant diamond on a fine white gold chain. Understated luxury for every occasion.",images:["photo-1599643478518-a784e5dc4c8f","photo-1602173574767-37ac01994b2a","photo-1515562141207-7a88fb7ce338"],created:"2026-02-22"},
  {id:"AJ-015",name:"Meher Gold Jhumka Earrings",category:"Earrings",collection:["gold-jewellery","earrings","bridal-collection"],price:76000,originalPrice:85000,material:"22K Gold",sizes:["One Size"],stock:9,rating:4.9,reviews:34,badge:"Bestseller",description:"Traditional jhumkas with intricate detailing and a beautiful golden chime. A festive favourite with timeless appeal.",images:["photo-1630019852942-f89202989a59","photo-1535632066927-ab7c9ab60908","photo-1635767798638-3e25273a8236"],created:"2026-01-30"},
  {id:"AJ-016",name:"Elara Minimal Gold Ring",category:"Rings",collection:["gold-jewellery","rings"],price:34500,originalPrice:34500,material:"18K Gold",sizes:["5","6","7","8","9"],stock:20,rating:4.6,reviews:52,badge:"",description:"A sleek, minimal band in polished 18K gold. Perfect for stacking or wearing as a refined everyday signature.",images:["photo-1603974372039-adc49044b6bd","photo-1603561591411-07134e71a2a9","photo-1605100804763-247f67b3557e"],created:"2026-02-05"},
  {id:"AJ-017",name:"Isabella Diamond Bangle",category:"Bracelets & Bangles",collection:["diamond-jewellery","bracelets-bangles"],price:198000,originalPrice:225000,material:"18K White Gold, Diamonds",sizes:["2.4","2.6","2.8"],stock:5,rating:4.9,reviews:10,badge:"Sale",description:"A sleek diamond-studded bangle that brings refined brilliance to your wrist. Elegant worn alone or stacked.",images:["photo-1611591437281-460bfbe1220a","photo-1515562141207-7a88fb7ce338","photo-1573408301185-9146fe634ad0"],created:"2026-03-10"},
  {id:"AJ-018",name:"Sitara Layered Gold Necklace",category:"Necklaces",collection:["gold-jewellery","necklaces","bridal-collection"],price:235000,originalPrice:235000,material:"22K Gold",sizes:["18 inch"],stock:4,rating:4.8,reviews:16,badge:"New",description:"A layered gold necklace that drapes beautifully with a rich, celebratory glow. Made for weddings and grand occasions.",images:["photo-1611652022419-a9419f74343d","photo-1599643478518-a784e5dc4c8f","photo-1602173574767-37ac01994b2a"],created:"2026-04-11"},
  {id:"AJ-019",name:"Amara Rose Gold Bracelet",category:"Bracelets & Bangles",collection:["gold-jewellery","bracelets-bangles"],price:58500,originalPrice:58500,material:"18K Rose Gold",sizes:["S","M","L"],stock:13,rating:4.7,reviews:28,badge:"",description:"A warm rose gold bracelet with a delicate, modern profile. A soft touch of luxury for every day.",images:["photo-1573408301185-9146fe634ad0","photo-1611591437281-460bfbe1220a","photo-1515562141207-7a88fb7ce338"],created:"2026-02-28"},
  {id:"AJ-020",name:"Noorain Bridal Matha Patti Set",category:"Bridal Collection",collection:["gold-jewellery","bridal-collection"],price:295000,originalPrice:330000,material:"22K Gold, Kundan, Pearls",sizes:["Custom"],stock:3,rating:5.0,reviews:6,badge:"Bridal",description:"An exquisite matha patti and earring set for the bride who wants a complete, heirloom-worthy look.",images:["photo-1601121141461-9d6647bca1ed","photo-1610694955371-d4a3e0ce4b52","photo-1599643478518-a784e5dc4c8f"],created:"2026-03-28"}
];
/* ---------- Storage ---------- */
const DB = {
  get(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
    catch { return fallback; }
  },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
};

function getProducts() {
  const custom = DB.get("aj_products", null);
  if (!custom) { DB.set("aj_products", DEFAULT_PRODUCTS); return [...DEFAULT_PRODUCTS]; }
  return custom;
}
function saveProducts(list) { DB.set("aj_products", list); }
function getCart() { return DB.get("aj_cart", []); }
function saveCart(c) { DB.set("aj_cart", c); updateCartCount(); }
function getWishlist() { return DB.get("aj_wishlist", []); }
function saveWishlist(w) { DB.set("aj_wishlist", w); updateWishCount(); }
function getOrders() { return DB.get("aj_orders", []); }
function saveOrders(o) { DB.set("aj_orders", o); }
function getCoupons() {
  return DB.get("aj_coupons", [
    {code:"AURELIA10", type:"percent", value:10, active:true},
    {code:"BRIDAL5", type:"percent", value:5, active:true},
    {code:"GOLD2500", type:"flat", value:2500, active:true}
  ]);
}
function saveCoupons(c){ DB.set("aj_coupons", c); }
function getReviews() {
  return DB.get("aj_reviews", [
    {name:"Ayesha Khan", city:"Lahore", text:"The bridal set was even more beautiful in person. The craftsmanship and packaging felt truly luxurious.", rating:5},
    {name:"Mariam Raza", city:"Karachi", text:"I ordered the diamond studs for my sister's wedding. Delivery was smooth and the quality is exceptional.", rating:5},
    {name:"Sana Malik", city:"Islamabad", text:"Elegant designs and very responsive customer service. AurÃ©lia is now my go-to for gifts.", rating:5}
  ]);
}
function saveReviews(r){ DB.set("aj_reviews", r); }
function getBanners() {
  return DB.get("aj_banners", [
    {id:"b1", title:"The Bridal Edit", subtitle:"Heirloom pieces for your most cherished day", image:"https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=1200&q=62&fm=webp", link:"bridal-collection.html", active:true}
  ]);
}
function saveBanners(b){ DB.set("aj_banners", b); }

/* ---------- Helpers ---------- */
const fmt = (n) => "PKR " + Number(n).toLocaleString("en-PK");
const byId = (id) => getProducts().find(p => p.id === id);
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const esc = (s="") => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function toast(msg){
  let t = document.querySelector(".toast");
  if(!t){ t=document.createElement("div"); t.className="toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._timer); t._timer = setTimeout(()=>t.classList.remove("show"), 2600);
}
function getParam(name){ return new URLSearchParams(location.search).get(name); }
function productUrl(p){ return `product.html?id=${encodeURIComponent(p.id)}`; }
function productImage(p, i=0, size="main"){
  const src = p.images && p.images[i] ? p.images[i] : (p.images && p.images[0]);
  if(!src) return FALLBACK_IMG;
  if(/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  const dims = size === "thumb" ? [220, 55] : size === "card" ? [600, 58] : [900, 62];
  return IMG(src, dims[0], dims[1]);
}
function imgTag(src, alt, extra="", cls="product-img"){
  return `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" fetchpriority="low" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" ${extra}>`;
}
function stars(r){
  const full = Math.round(r || 5);
  return "â˜…".repeat(full) + "â˜†".repeat(5-full);
}

/* ---------- Cart / Wishlist ---------- */
function updateCartCount(){
  const count = getCart().reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll("[data-cart-count]").forEach(el=>{ el.textContent=count; el.dataset.count=count; });
}
function updateWishCount(){
  const count = getWishlist().length;
  document.querySelectorAll("[data-wish-count]").forEach(el=>{ el.textContent=count; el.dataset.count=count; });
}
function addToCart(id, qty=1, size=null){
  const p = byId(id);
  if(!p){ toast("Product not found."); return; }
  if(p.stock <= 0){ toast("This item is currently out of stock."); return; }
  const cart = getCart();
  const key = id + "|" + (size||"");
  const existing = cart.find(i => (i.id+"|"+(i.size||"")) === key);
  if(existing){
    if(existing.qty + qty > p.stock){ toast("Only "+p.stock+" available in stock."); return; }
    existing.qty += qty;
  } else {
    cart.push({id:p.id, name:p.name, price:p.price, image:productImage(p,0), qty:Math.min(qty,p.stock), size:size||"", category:p.category});
  }
  saveCart(cart);
  toast("Added to your bag.");
}
function removeFromCart(key){
  saveCart(getCart().filter(i => (i.id+"|"+(i.size||"")) !== key));
  renderCartPage();
}
function setCartQty(key, qty){
  const cart = getCart();
  const item = cart.find(i => (i.id+"|"+(i.size||"")) === key);
  if(!item) return;
  const p = byId(item.id);
  const max = p ? p.stock : 99;
  item.qty = Math.max(1, Math.min(qty, max));
  saveCart(cart);
  renderCartPage();
}
function toggleWishlist(id){
  const w = getWishlist();
  const idx = w.indexOf(id);
  if(idx>-1) w.splice(idx,1); else w.push(id);
  saveWishlist(w);
  document.querySelectorAll(`[data-wish-id="${CSS.escape(id)}"]`).forEach(btn=>{
    btn.classList.toggle("active", w.includes(id));
    btn.setAttribute("aria-pressed", w.includes(id));
  });
  if(document.body.dataset.page === "wishlist") renderWishlistPage();
  toast(idx>-1 ? "Removed from wishlist." : "Saved to wishlist.");
}
function isWished(id){ return getWishlist().includes(id); }

/* ---------- Header / Footer ---------- */
function buildHeader(active=""){
  const links = [
    ["index.html","Home"],
    ["shop.html","Shop All"],
    ["gold-jewellery.html","Gold Jewellery"],
    ["diamond-jewellery.html","Diamond Jewellery"],
    ["rings.html","Rings"],
    ["necklaces.html","Necklaces"],
    ["earrings.html","Earrings"],
    ["bracelets-bangles.html","Bracelets & Bangles"],
    ["bridal-collection.html","Bridal Collection"],
    ["wishlist.html","Wishlist"],
    ["cart.html","Shopping Bag"],
    ["about.html","About Us"],
    ["contact.html","Contact Us"],
    ["faq.html","FAQ"],
    ["order-tracking.html","Order Tracking"]
  ];
  const nav = links.map(([href,label])=>`<a href="${href}" class="${active===href?'active':''}">${label}</a>`).join("");
  return `
  <div class="announce">Best Prices Since 2009! &nbsp;|&nbsp; <span>Free Delivery on Orders Over PKR 50,000</span> &nbsp;|&nbsp; Note: Prices are inclusive of craftsmanship.</div>
  <header class="site-header">
    <div class="container nav-wrap">
      <div class="nav-left">
        <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav">
          <span></span><span></span><span></span>
        </button>
      </div>
      <a class="brand" href="index.html" aria-label="AurÃ©lia Jewels home">
        <span class="brand-mark">AURÃ‰LIA</span>
        <span class="brand-sub">Jewellery</span>
      </a>
      <div class="nav-icons">
        <button class="icon-btn" id="searchToggle" aria-label="Open search" aria-expanded="false">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.65" y2="16.65"/></svg>
        </button>
        <a class="icon-btn" href="wishlist.html" aria-label="Wishlist">
          <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9.33-8.36C.5 9.1 2.1 5.8 5.4 4.6 7.5 3.85 9.8 4.35 12 6.3c2.2-1.95 4.5-2.45 6.6-1.7 3.3 1.2 4.9 4.5 2.73 8.04C19 16.65 12 21 12 21z"/></svg>
          <span class="badge" data-wish-count data-count="0">0</span>
        </a>
        <a class="icon-btn" href="cart.html" aria-label="Shopping bag">
          <svg viewBox="0 0 24 24"><path d="M6 8V6a6 6 0 1 1 12 0v2"/><path d="M3 8h18l-1 13H4L3 8z"/></svg>
          <span class="badge" data-cart-count data-count="0">0</span>
        </a>
      </div>
    </div>
    <nav class="main-nav" id="mainNav" aria-label="Primary navigation">
      ${nav}
    </nav>
    <div class="search-overlay" id="searchOverlay">
      <div class="container">
        <form class="search-bar" id="globalSearchForm" role="search">
          <input type="search" id="globalSearchInput" placeholder="Search for jewellery, collections, or gifts..." aria-label="Search products">
          <button type="submit" class="btn btn-primary btn-sm">Search</button>
          <button type="button" class="search-close" id="searchClose" aria-label="Close search">&times;</button>
        </form>
      </div>
    </div>
  </header>
  <div class="nav-overlay" id="navOverlay"></div>`;
}

function buildFooter(){
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <span class="brand-mark">AURÃ‰LIA</span>
          <p>Fine jewellery crafted to celebrate life's most luminous moments. Designed with devotion, made to be treasured.</p>
          <div class="socials" aria-label="Social links">
            <a href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 3h-3a5 5 0 0 0-5 5v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z"/></svg></a>
            <a href="https://wa.me/923001234567" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-5.4A8.5 8.5 0 1 1 21 11.5z"/><path d="M9 9c.2-.5.4-.5.7-.5h.6c.2 0 .4 0 .6.5l.8 1.8c.1.2.1.4 0 .6l-.3.5c-.1.2-.2.3 0 .6.3.5.8 1.1 1.5 1.6.7.5 1.3.7 1.8.5.2-.1.4-.4.5-.6l.2-.4c.1-.2.3-.3.5-.2l2 .9c.2.1.4.2.4.4v.5c0 .4-.2.9-.6 1.2-.5.4-1.2.6-2 .5-1.8-.2-3.5-1.1-4.8-2.4-1.3-1.3-2.2-3-2.4-4.8-.1-.8.1-1.5.5-2z"/></svg></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Collections</h4>
          <ul>
            <li><a href="gold-jewellery.html">Gold Jewellery</a></li>
            <li><a href="diamond-jewellery.html">Diamond Jewellery</a></li>
            <li><a href="bridal-collection.html">Bridal Collection</a></li>
            <li><a href="rings.html">Rings</a></li>
            <li><a href="necklaces.html">Necklaces</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Customer Care</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="faq.html">FAQ</a></li>
            <li><a href="order-tracking.html">Order Tracking</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Visit Us</h4>
          <ul class="footer-contact">
            <li>${STORE.address}</li>
            <li><a href="tel:+923001234567">${STORE.whatsapp}</a></li>
            <li><a href="mailto:${STORE.email}">${STORE.email}</a></li>
            <li>Mon â€“ Sat: 11:00 AM â€“ 8:00 PM</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${new Date().getFullYear()} AurÃ©lia Jewels. All rights reserved.</span>
        <div class="payments"><span>Cash on Delivery</span><span>Bank Transfer</span><span>Easypaisa</span><span>JazzCash</span></div>
      </div>
    </div>
  </footer>`;
}
function mountChrome(){
  const active = document.body.dataset.nav || "";
  const h = document.getElementById("siteHeader");
  const f = document.getElementById("siteFooter");
  if(h) h.innerHTML = buildHeader(active);
  if(f) f.innerHTML = buildFooter();
  // nav toggle
  const burger = document.getElementById("hamburger");
  const nav = document.getElementById("mainNav");
  const overlay = document.getElementById("navOverlay");
  function closeNav(){ if(nav) nav.classList.remove("open"); if(burger){burger.classList.remove("open"); burger.setAttribute("aria-expanded","false");} if(overlay) overlay.classList.remove("open"); }
  function openNav(){ if(nav) nav.classList.add("open"); if(burger){burger.classList.add("open"); burger.setAttribute("aria-expanded","true");} if(overlay) overlay.classList.add("open"); }
  if(burger && nav){
    burger.addEventListener("click", ()=>{ nav.classList.contains("open") ? closeNav() : openNav(); });
  }
  if(overlay) overlay.addEventListener("click", closeNav);
  if(nav) nav.querySelectorAll("a").forEach(a=>a.addEventListener("click", closeNav));
  document.addEventListener("keydown", (e)=>{ if(e.key==="Escape") closeNav(); });
  // search
  const st = document.getElementById("searchToggle");
  const so = document.getElementById("searchOverlay");
  const sc = document.getElementById("searchClose");
  const sf = document.getElementById("globalSearchForm");
  if(st && so){
    st.addEventListener("click", ()=>{ so.classList.toggle("open"); st.setAttribute("aria-expanded", so.classList.contains("open")); if(so.classList.contains("open")) document.getElementById("globalSearchInput").focus(); });
  }
  if(sc && so) sc.addEventListener("click", ()=>so.classList.remove("open"));
  if(sf){
    sf.addEventListener("submit", (e)=>{
      e.preventDefault();
      const q = document.getElementById("globalSearchInput").value.trim();
      if(q) location.href = `shop.html?q=${encodeURIComponent(q)}`;
    });
  }
  updateCartCount(); updateWishCount();
}

/* ---------- Product Card ---------- */
function productCard(p){
  const wished = isWished(p.id);
  const badge = p.badge ? `<span class="product-badge ${p.badge==='Sale'?'sale':(p.badge==='New'?'':'dark')}">${esc(p.badge)}</span>` : "";
  const old = p.originalPrice && p.originalPrice > p.price ? `<span class="price-old">${fmt(p.originalPrice)}</span>` : "";
  return `
  <article class="product-card">
    <div class="product-media">
      <a href="${productUrl(p)}" aria-label="View ${esc(p.name)}">
        ${imgTag(productImage(p,0,"card"), p.name)}
      </a>
      ${badge}
      <button class="wish-btn ${wished?'active':''}" data-wish-id="${esc(p.id)}" aria-label="Save to wishlist" aria-pressed="${wished}" onclick="toggleWishlist('${esc(p.id)}')">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9.33-8.36C.5 9.1 2.1 5.8 5.4 4.6 7.5 3.85 9.8 4.35 12 6.3c2.2-1.95 4.5-2.45 6.6-1.7 3.3 1.2 4.9 4.5 2.73 8.04C19 16.65 12 21 12 21z"/></svg>
      </button>
      <div class="card-actions">
        <button class="btn btn-sm" onclick="quickAdd('${esc(p.id)}')">Add to Bag</button>
      </div>
    </div>
    <div class="product-info">
      <span class="product-cat">${esc(p.category)}</span>
      <h3 class="product-name"><a href="${productUrl(p)}">${esc(p.name)}</a></h3>
      <div class="price"><span class="price-current">${fmt(p.price)}</span>${old}</div>
      <div class="rating"><span class="stars">${stars(p.rating)}</span><span>(${p.reviews||0})</span></div>
    </div>
  </article>`;
}
function quickAdd(id){
  const p = byId(id);
  if(!p) return;
  if(p.sizes && p.sizes.length > 1 && p.sizes[0] !== "One Size" && p.sizes[0] !== "Custom"){
    // send to product page for size selection
    location.href = productUrl(p) + "&select=size";
    return;
  }
  addToCart(id, 1, p.sizes ? p.sizes[0] : "");
}

/* ---------- Home ---------- */
function initHome(){
  const featured = document.getElementById("featuredProducts");
  const newArrivals = document.getElementById("newArrivals");
  const bests = document.getElementById("bestSellers");
  const reviewsWrap = document.getElementById("homeReviews");
  const products = getProducts();
  if(featured){
    const picks = ["AJ-001","AJ-013","AJ-006","AJ-002","AJ-011","AJ-010","AJ-015","AJ-008"].map(byId).filter(Boolean);
    featured.innerHTML = picks.map(productCard).join("");
  }
  if(newArrivals){
    const picks = [...products].sort((a,b)=> (b.created||"").localeCompare(a.created||"")).slice(0,4);
    newArrivals.innerHTML = picks.map(productCard).join("");
  }
  if(bests){
    const picks = products.filter(p=>p.badge==="Bestseller").slice(0,4);
    bests.innerHTML = picks.map(productCard).join("");
  }
  if(reviewsWrap){
    reviewsWrap.innerHTML = getReviews().slice(0,3).map(r=>`
      <div class="review-card">
        <span class="stars">${stars(r.rating||5)}</span>
        <p>"${esc(r.text)}"</p>
        <div class="reviewer">${esc(r.name)}<span>${esc(r.city||"Pakistan")}</span></div>
      </div>`).join("");
  }
  // newsletter
  const nf = document.getElementById("newsletterForm");
  if(nf) nf.addEventListener("submit", (e)=>{
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value.trim();
    const note = document.getElementById("newsletterNote");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ note.textContent="Please enter a valid email address."; note.style.color="#A44A4A"; return; }
    const list = DB.get("aj_newsletter", []);
    if(!list.includes(email)) list.push(email);
    DB.set("aj_newsletter", list);
    nf.reset();
    note.textContent = "Thank you. You have been subscribed to our private list.";
    note.style.color = "#5E7A5A";
  });
}
/* ---------- Shop / Category ---------- */
function getFilteredProducts(opts={}){
  let list = getProducts();
  if(opts.collection){
    list = list.filter(p => (p.collection||[]).includes(opts.collection) || slugify(p.category) === opts.collection);
  }
  if(opts.q){
    const q = opts.q.toLowerCase();
    list = list.filter(p => [p.name,p.category,p.material,p.description,(p.collection||[]).join(" ")].join(" ").toLowerCase().includes(q));
  }
  if(opts.categories && opts.categories.length){
    list = list.filter(p => opts.categories.includes(slugify(p.category)) || opts.categories.some(c => (p.collection||[]).includes(c)));
  }
  if(opts.min != null) list = list.filter(p => p.price >= opts.min);
  if(opts.max != null) list = list.filter(p => p.price <= opts.max);
  if(opts.materials && opts.materials.length){
    list = list.filter(p => opts.materials.some(m => (p.material||"").toLowerCase().includes(m)));
  }
  if(opts.sort === "price-asc") list.sort((a,b)=>a.price-b.price);
  else if(opts.sort === "price-desc") list.sort((a,b)=>b.price-a.price);
  else if(opts.sort === "newest") list.sort((a,b)=>(b.created||"").localeCompare(a.created||""));
  else if(opts.sort === "bestselling") list.sort((a,b)=>(b.reviews||0)-(a.reviews||0) || (b.rating||0)-(a.rating||0)).reverse();
  else if(opts.sort === "rating") list.sort((a,b)=>(b.rating||0)-(a.rating||0));
  return list;
}

function initShopPage(){
  const grid = document.getElementById("shopGrid");
  if(!grid) return;
  const collection = document.body.dataset.collection || "";
  const qParam = getParam("q") || "";
  const searchInput = document.getElementById("shopSearch");
  const sortSel = document.getElementById("sortSelect");
  const minEl = document.getElementById("minPrice");
  const maxEl = document.getElementById("maxPrice");
  const countEl = document.getElementById("resultCount");
  const clearBtn = document.getElementById("clearFilters");
  const mobileToggle = document.getElementById("mobileFilterToggle");
  const filters = document.getElementById("filtersPanel");
  if(searchInput && qParam) searchInput.value = qParam;
  if(mobileToggle && filters) mobileToggle.addEventListener("click", ()=>filters.classList.toggle("open"));

  function render(){
    const cats = [...document.querySelectorAll(".filter-cat:checked")].map(i=>i.value);
    const mats = [...document.querySelectorAll(".filter-mat:checked")].map(i=>i.value.toLowerCase());
    const min = minEl && minEl.value ? Number(minEl.value) : null;
    const max = maxEl && maxEl.value ? Number(maxEl.value) : null;
    const q = searchInput ? searchInput.value.trim() : qParam;
    const sort = sortSel ? sortSel.value : "featured";
    const list = getFilteredProducts({collection: collection||null, q, categories: cats, materials: mats, min, max, sort});
    countEl && (countEl.textContent = `${list.length} ${list.length===1?"piece":"pieces"}`);
    grid.innerHTML = list.length ? list.map(productCard).join("") : `<div class="empty-state" style="grid-column:1/-1"><h2>No pieces found</h2><p>Try adjusting your filters or search terms to discover more of our collection.</p><button class="btn btn-outline" id="emptyClear">Clear Filters</button></div>`;
    const ec = document.getElementById("emptyClear");
    if(ec) ec.addEventListener("click", resetFilters);
  }
  function resetFilters(){
    document.querySelectorAll(".filter-cat,.filter-mat").forEach(i=>i.checked=false);
    if(minEl) minEl.value=""; if(maxEl) maxEl.value="";
    if(searchInput) searchInput.value="";
    if(sortSel) sortSel.value="featured";
    render();
  }
  document.querySelectorAll(".filter-cat,.filter-mat").forEach(i=>i.addEventListener("change", render));
  [minEl,maxEl].forEach(i=>i && i.addEventListener("input", debounce(render, 350)));
  if(searchInput) searchInput.addEventListener("input", debounce(render, 300));
  if(sortSel) sortSel.addEventListener("change", render);
  if(clearBtn) clearBtn.addEventListener("click", resetFilters);
  render();
}
function debounce(fn, ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a),ms); }; }
/* ---------- Product Detail ---------- */
function initProductPage(){
  const wrap = document.getElementById("productDetail");
  if(!wrap) return;
  const id = getParam("id");
  const p = byId(id);
  if(!p){
    wrap.innerHTML = `<div class="empty-state"><h2>Piece not found</h2><p>The jewellery piece you are looking for may have been moved or is no longer available.</p><a class="btn btn-primary" href="shop.html">Explore Collection</a></div>`;
    return;
  }
  document.title = `${p.name} | AurÃ©lia Jewels`;
  const bc = document.getElementById("productBreadcrumb");
  if(bc) bc.textContent = p.name;
  const wished = isWished(p.id);
  const old = p.originalPrice && p.originalPrice > p.price ? `<span class="price-old">${fmt(p.originalPrice)}</span>` : "";
  const sizes = (p.sizes && p.sizes.length) ? p.sizes : ["One Size"];
  const sizeOptions = sizes.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join("");
  const stockLabel = p.stock > 5 ? `<span style="color:#5E7A5A">In stock</span>` : (p.stock > 0 ? `<span style="color:#A87A4A">Only ${p.stock} left</span>` : `<span style="color:#A44A4A">Out of stock</span>`);
  const thumbs = (p.images||[]).slice(0,4).map((im,i)=>`
    <button class="thumb ${i===0?'active':''}" data-thumb="${i}" aria-label="View image ${i+1}">
      ${imgTag(productImage(p,i,"thumb"), p.name + ' view ' + (i+1))}
    </button>`).join("");
  wrap.innerHTML = `
    <div class="product-detail">
      <div>
        <div class="gallery-main" id="galleryMain">${imgTag(productImage(p,0,"main"), p.name, 'id="mainProductImage" fetchpriority="high"')}</div>
        <div class="gallery-thumbs">${thumbs}</div>
      </div>
    <div class="pd-info">
      <span class="pd-cat">${esc(p.category)}</span>
      <h1 class="pd-title">${esc(p.name)}</h1>
      <div class="rating" style="justify-content:flex-start;margin-top:6px"><span class="stars">${stars(p.rating)}</span><span>${p.rating} (${p.reviews||0} reviews)</span></div>
      <div class="pd-price"><span class="price-current">${fmt(p.price)}</span>${old}</div>
      <p class="pd-desc">${esc(p.description)}</p>
      <div class="pd-option">
        <label for="sizeSelect">Size / Length</label>
        <select id="sizeSelect">${sizeOptions}</select>
      </div>
      <div class="pd-actions">
        <div class="qty" aria-label="Quantity selector">
          <button type="button" id="qtyMinus" aria-label="Decrease quantity">âˆ’</button>
          <input type="number" id="qtyInput" value="1" min="1" max="${Math.max(1,p.stock)}" aria-label="Quantity">
          <button type="button" id="qtyPlus" aria-label="Increase quantity">+</button>
        </div>
        <button class="btn btn-primary" id="addToCartBtn" ${p.stock<=0?'disabled':''}>${p.stock>0?'Add to Bag':'Out of Stock'}</button>
      </div>
      <button class="pd-wish ${wished?'active':''}" id="pdWishBtn" data-wish-id="${esc(p.id)}" onclick="toggleWishlist('${esc(p.id)}')">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="${wished?'currentColor':'none'}" stroke="currentColor" stroke-width="1.4"><path d="M12 21s-7-4.35-9.33-8.36C.5 9.1 2.1 5.8 5.4 4.6 7.5 3.85 9.8 4.35 12 6.3c2.2-1.95 4.5-2.45 6.6-1.7 3.3 1.2 4.9 4.5 2.73 8.04C19 16.65 12 21 12 21z"/></svg>
        <span>${wished?'Saved to wishlist':'Save to wishlist'}</span>
      </button>
      <ul class="pd-meta">
        <li><b>Material</b> <span>${esc(p.material)}</span></li>
        <li><b>Availability</b> ${stockLabel}</li>
        <li><b>SKU</b> <span>${esc(p.id)}</span></li>
        <li><b>Category</b> <span>${esc(p.category)}</span></li>
      </ul>
      <div class="pd-perks">
        <span>Complimentary luxury gift packaging</span>
        <span>Insured delivery across Pakistan</span>
        <span>Cash on Delivery available</span>
        <span>Authenticity & quality assured</span>
      </div>
    </div>`;

  // gallery
  wrap.querySelectorAll(".thumb").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      wrap.querySelectorAll(".thumb").forEach(t=>t.classList.remove("active"));
      btn.classList.add("active");
      const idx = Number(btn.dataset.thumb);
      const img = document.getElementById("mainProductImage");
      img.style.opacity = "0";
      setTimeout(()=>{ img.src = productImage(p, idx, "main"); img.style.opacity="1"; }, 150);
    });
  });
  // qty
  const qtyInput = document.getElementById("qtyInput");
  document.getElementById("qtyMinus").addEventListener("click", ()=>{ qtyInput.value = Math.max(1, Number(qtyInput.value)-1); });
  document.getElementById("qtyPlus").addEventListener("click", ()=>{ qtyInput.value = Math.min(p.stock||99, Number(qtyInput.value)+1); });
  document.getElementById("addToCartBtn").addEventListener("click", ()=>{
    const size = document.getElementById("sizeSelect").value;
    addToCart(p.id, Math.max(1, Number(qtyInput.value)||1), size);
  });

  // recently viewed
  const rv = DB.get("aj_recent", []);
  const filtered = rv.filter(x=>x!==p.id);
  filtered.unshift(p.id);
  DB.set("aj_recent", filtered.slice(0,8));

  // related
  const related = getProducts().filter(x=>x.id!==p.id && (x.category===p.category || (x.collection||[]).some(c=>(p.collection||[]).includes(c)))).slice(0,4);
  const relWrap = document.getElementById("relatedProducts");
  if(relWrap) relWrap.innerHTML = related.map(productCard).join("");

  // recently viewed section
  const recentWrap = document.getElementById("recentlyViewed");
  if(recentWrap){
    const items = DB.get("aj_recent", []).filter(x=>x!==p.id).map(byId).filter(Boolean).slice(0,4);
    if(items.length){ recentWrap.innerHTML = items.map(productCard).join(""); }
    else { document.getElementById("recentSection")?.classList.add("hidden"); }
  }

  // update wish button text on toggle
  const origToggle = window.toggleWishlist;
  // handled by global toggleWishlist + re-render of button state via DOM update
  const wishBtn = document.getElementById("pdWishBtn");
  if(wishBtn){
    wishBtn.addEventListener("click", ()=>{
      setTimeout(()=>{
        const w = isWished(p.id);
        wishBtn.classList.toggle("active", w);
        wishBtn.querySelector("svg").setAttribute("fill", w ? "currentColor" : "none");
        wishBtn.querySelector("span").textContent = w ? "Saved to wishlist" : "Save to wishlist";
      }, 0);
    });
  }
}
/* ---------- Cart Page ---------- */
function cartTotals(){
  const cart = getCart();
  const subtotal = cart.reduce((s,i)=>s + i.price*i.qty, 0);
  const shipping = subtotal === 0 ? 0 : (subtotal >= STORE.freeShipping ? 0 : STORE.shipping);
  const coupon = DB.get("aj_applied_coupon", null);
  let discount = 0;
  if(coupon && subtotal > 0){
    if(coupon.type === "percent") discount = Math.round(subtotal * (coupon.value/100));
    else discount = Math.min(coupon.value, subtotal);
  }
  const total = Math.max(0, subtotal + shipping - discount);
  return {subtotal, shipping, discount, total, coupon, count: cart.reduce((s,i)=>s+i.qty,0)};
}
function renderCartPage(){
  const wrap = document.getElementById("cartContent");
  if(!wrap) return;
  const cart = getCart();
  if(cart.length === 0){
    wrap.innerHTML = `
      <div class="empty-state">
        <h2>Your bag is empty</h2>
        <p>Discover timeless pieces crafted to be treasured for a lifetime.</p>
        <a class="btn btn-primary" href="shop.html">Begin Shopping</a>
      </div>`;
    return;
  }
  const t = cartTotals();
  const rows = cart.map(item=>{
    const key = item.id+"|"+(item.size||"");
    const p = byId(item.id);
    const max = p ? p.stock : 99;
    return `
      <tr>
        <td class="cart-cell-item" data-label="Product">
          <div class="cart-item">
            <a href="product.html?id=${encodeURIComponent(item.id)}">${imgTag(item.image, item.name)}</a>
            <div>
              <a class="cart-item-name" href="product.html?id=${encodeURIComponent(item.id)}">${esc(item.name)}</a>
              <div class="cart-item-meta">${esc(item.category)}${item.size?` / Size: ${esc(item.size)}`:""}</div>
              <button class="remove-btn" onclick="removeFromCart('${esc(key)}')">Remove</button>
            </div>
          </div>
        </td>
        <td data-label="Price">${fmt(item.price)}</td>
        <td data-label="Quantity">
          <div class="qty" style="width:max-content">
            <button type="button" aria-label="Decrease" onclick="setCartQty('${esc(key)}', ${item.qty-1})">âˆ’</button>
            <input type="number" value="${item.qty}" min="1" max="${max}" aria-label="Quantity" onchange="setCartQty('${esc(key)}', Number(this.value))">
            <button type="button" aria-label="Increase" onclick="setCartQty('${esc(key)}', ${item.qty+1})">+</button>
          </div>
        </td>
        <td data-label="Total">${fmt(item.price * item.qty)}</td>
      </tr>`;
  }).join("");

  wrap.innerHTML = `
    <div class="cart-layout">
      <div>
        <table class="cart-table">
          <thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Total</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <div style="margin-top:22px"><a class="link-arrow" href="shop.html">Continue Shopping</a></div>
      </div>
      <div class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${t.shipping===0?'<span style="color:#5E7A5A">Complimentary</span>':fmt(t.shipping)}</span></div>
        ${t.discount>0?`<div class="summary-row"><span>Discount (${esc(t.coupon.code)})</span><span>- ${fmt(t.discount)}</span></div>`:""}
        <div class="summary-row total"><span>Total</span><span>${fmt(t.total)}</span></div>
        ${t.shipping>0?`<p class="free-ship">Add ${fmt(STORE.freeShipping - t.subtotal)} more for complimentary delivery.</p>`:`<p class="free-ship">Your order qualifies for complimentary insured delivery.</p>`}
        <div class="coupon-row">
          <input type="text" id="couponInput" placeholder="Coupon code" value="${t.coupon?esc(t.coupon.code):''}" aria-label="Coupon code">
          <button class="btn btn-outline btn-sm" id="applyCouponBtn" type="button">Apply</button>
        </div>
        <div class="summary-note" id="couponNote">${t.coupon?`Coupon <b>${esc(t.coupon.code)}</b> applied.`:""}</div>
        <a class="btn btn-primary" href="checkout.html">Proceed to Checkout</a>
        <p class="small-muted">Secure checkout. Cash on Delivery available across Pakistan.</p>
      </div>
    </div>`;

  document.getElementById("applyCouponBtn").addEventListener("click", applyCoupon);
}

function applyCoupon(){
  const code = (document.getElementById("couponInput").value||"").trim().toUpperCase();
  const note = document.getElementById("couponNote");
  if(!code){ DB.set("aj_applied_coupon", null); renderCartPage(); return; }
  const coupon = getCoupons().find(c=>c.code.toUpperCase()===code && c.active);
  if(!coupon){ note.textContent="Invalid or inactive coupon code."; note.style.color="#A44A4A"; return; }
  DB.set("aj_applied_coupon", coupon);
  renderCartPage();
}
/* ---------- Wishlist ---------- */
function renderWishlistPage(){
  const wrap = document.getElementById("wishlistContent");
  if(!wrap) return;
  const items = getWishlist().map(byId).filter(Boolean);
  if(items.length === 0){
    wrap.innerHTML = `<div class="empty-state"><h2>Your wishlist is empty</h2><p>Save the pieces you love and return when the moment is right.</p><a class="btn btn-primary" href="shop.html">Discover Jewellery</a></div>`;
    return;
  }
  wrap.innerHTML = `<div class="products-grid">${items.map(productCard).join("")}</div>`;
}

/* ---------- Checkout ---------- */
function renderCheckoutPage(){
  const wrap = document.getElementById("checkoutContent");
  if(!wrap) return;
  const cart = getCart();
  if(cart.length === 0 && !getParam("order")){
    wrap.innerHTML = `<div class="empty-state"><h2>Your bag is empty</h2><p>Add some beautiful pieces to your bag before checking out.</p><a class="btn btn-primary" href="shop.html">Shop Now</a></div>`;
    return;
  }
  const t = cartTotals();
  const itemsHtml = cart.map(item=>`
    <div class="order-item">
      ${imgTag(item.image, item.name)}
      <div class="order-item-info">
        <h4>${esc(item.name)}</h4>
        <p>Qty: ${item.qty}${item.size?` Â· ${esc(item.size)}`:""}</p>
      </div>
      <div class="order-item-price">${fmt(item.price*item.qty)}</div>
    </div>`).join("");

  wrap.innerHTML = `
  <div class="checkout-layout">
    <div>
      <form id="checkoutForm" novalidate>
        <div class="form-card">
          <h3>Contact & Delivery</h3>
          <div class="form-grid">
            <div class="field"><label for="fullName">Full Name *</label><input id="fullName" required autocomplete="name" placeholder="Your full name"><div class="field-error" data-err="fullName"></div></div>
            <div class="field"><label for="phone">Phone Number *</label><input id="phone" required autocomplete="tel" placeholder="03XX XXXXXXX"><div class="field-error" data-err="phone"></div></div>
            <div class="field full"><label for="email">Email Address *</label><input id="email" type="email" required autocomplete="email" placeholder="you@example.com"><div class="field-error" data-err="email"></div></div>
            <div class="field full"><label for="address">Complete Delivery Address *</label><textarea id="address" required placeholder="House / street, area"></textarea><div class="field-error" data-err="address"></div></div>
            <div class="field"><label for="city">City *</label><input id="city" required placeholder="e.g. Lahore"><div class="field-error" data-err="city"></div></div>
            <div class="field"><label for="postalCode">Postal Code *</label><input id="postalCode" required placeholder="e.g. 54000"><div class="field-error" data-err="postalCode"></div></div>
            <div class="field full"><label for="notes">Order Notes (optional)</label><textarea id="notes" placeholder="Any special instructions for your order"></textarea></div>
          </div>
        </div>
        <div class="form-card">
          <h3>Payment Method</h3>
          <div class="pay-options">
            <label class="pay-option"><input type="radio" name="payment" value="Cash on Delivery" checked><div><b>Cash on Delivery</b><span>Pay securely when your jewellery arrives. Available nationwide.</span></div></label>
            <label class="pay-option"><input type="radio" name="payment" value="Bank Transfer"><div><b>Bank Transfer</b><span>Transfer to our bank account. Order is confirmed after payment verification (details shared after order placement).</span></div></label>
            <label class="pay-option"><input type="radio" name="payment" value="Easypaisa"><div><b>Easypaisa</b><span>Pay via Easypaisa. Payment confirmation instructions will be shared after order placement.</span></div></label>
            <label class="pay-option"><input type="radio" name="payment" value="JazzCash"><div><b>JazzCash</b><span>Pay via JazzCash. Payment confirmation instructions will be shared after order placement.</span></div></label>
          </div>
          <p class="small-muted mt-16">Note: Cash on Delivery is fully processed at checkout. Bank Transfer, Easypaisa, and JazzCash require manual payment confirmation; no online gateway is connected in this demo.</p>
        </div>
        <button type="submit" class="btn btn-primary" id="placeOrderBtn">Place Order</button>
        <div id="checkoutError" class="field-error mt-8"></div>
      </form>
    </div>
    <div class="cart-summary">
      <h3>Your Order</h3>
      <div class="order-items">${itemsHtml}</div>
      <div class="summary-row"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${t.shipping===0?'Complimentary':fmt(t.shipping)}</span></div>
      ${t.discount>0?`<div class="summary-row"><span>Discount</span><span>- ${fmt(t.discount)}</span></div>`:""}
      <div class="summary-row total"><span>Total</span><span>${fmt(t.total)}</span></div>
      <p class="small-muted mt-16">By placing your order you agree to our store policies. Your personal details are used only to fulfill your order.</p>
    </div>
  </div>`;

  document.getElementById("checkoutForm").addEventListener("submit", placeOrder);
}

function placeOrder(e){
  e.preventDefault();
  const cart = getCart();
  if(!cart.length){ toast("Your bag is empty."); return; }
  const f = {
    fullName: document.getElementById("fullName").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    address: document.getElementById("address").value.trim(),
    city: document.getElementById("city").value.trim(),
    postalCode: document.getElementById("postalCode").value.trim(),
    notes: document.getElementById("notes").value.trim(),
    payment: (document.querySelector('input[name="payment"]:checked')||{}).value || "Cash on Delivery"
  };
  // validate
  const errs = {};
  if(f.fullName.length < 3) errs.fullName = "Please enter your full name.";
  if(!/^(\+92|0)?3\d{9}$/.test(f.phone.replace(/[\s-]/g,""))) errs.phone = "Enter a valid Pakistani phone number (e.g. 03001234567).";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errs.email = "Please enter a valid email address.";
  if(f.address.length < 10) errs.address = "Please enter your complete delivery address.";
  if(f.city.length < 2) errs.city = "Please enter your city.";
  if(!/^\d{4,6}$/.test(f.postalCode)) errs.postalCode = "Enter a valid postal code.";
  document.querySelectorAll(".field-error[data-err]").forEach(el=>el.textContent = errs[el.dataset.err] || "");
  if(Object.keys(errs).length){ document.getElementById("checkoutError").textContent = "Please correct the highlighted fields."; return; }
  document.getElementById("checkoutError").textContent = "";

  const t = cartTotals();
  const orderId = "AJ-" + Date.now().toString().slice(-8) + "-" + Math.floor(100 + Math.random()*900);
  const order = {
    id: orderId,
    date: new Date().toISOString(),
    customer: f,
    items: cart.map(i=>({id:i.id,name:i.name,price:i.price,qty:i.qty,size:i.size,image:i.image})),
    subtotal: t.subtotal,
    shipping: t.shipping,
    discount: t.discount,
    coupon: t.coupon ? t.coupon.code : null,
    total: t.total,
    status: "Placed",
    payment: f.payment,
    paymentStatus: f.payment === "Cash on Delivery" ? "Pay on Delivery" : "Awaiting Payment Confirmation"
  };
  // stock update
  const products = getProducts();
  order.items.forEach(it=>{
    const p = products.find(x=>x.id===it.id);
    if(p) p.stock = Math.max(0, p.stock - it.qty);
  });
  saveProducts(products);
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
  saveCart([]);
  DB.set("aj_applied_coupon", null);
  DB.set("aj_last_order", order.id);
  // also keep customer record
  const customers = DB.get("aj_customers", []);
  if(!customers.find(c=>c.email===f.email)) { customers.push({name:f.fullName,email:f.email,phone:f.phone,city:f.city}); DB.set("aj_customers", customers); }
  location.href = `checkout.html?order=${encodeURIComponent(orderId)}`;
}

function renderOrderConfirmation(){
  const wrap = document.getElementById("orderConfirmation");
  if(!wrap) return;
  const orderId = getParam("order");
  const order = getOrders().find(o=>o.id===orderId);
  if(!order){
    wrap.innerHTML = `<div class="empty-state"><h2>Order not found</h2><p>We couldn't locate this order. Please check your order ID.</p><a class="btn btn-primary" href="order-tracking.html">Track Order</a></div>`;
    return;
  }
  const date = new Date(order.date).toLocaleDateString("en-PK",{year:"numeric",month:"long",day:"numeric"});
  wrap.innerHTML = `
    <div class="confirmation">
      <div class="check">&#10003;</div>
      <p class="eyebrow" style="justify-content:center">Order Confirmed</p>
      <h1 style="font-size:2.8rem">Thank you, ${esc(order.customer.fullName.split(" ")[0])}</h1>
      <p style="color:var(--muted);margin-top:14px">Your order has been placed successfully. A confirmation summary is shown below.</p>
      <div class="order-id">Order ID: ${esc(order.id)}</div>
      <div class="detail-grid">
        <div><span>Date</span><b>${date}</b></div>
        <div><span>Payment</span><b>${esc(order.payment)}</b></div>
        <div><span>Delivery To</span><b>${esc(order.customer.address)}, ${esc(order.customer.city)}</b></div>
        <div><span>Total</span><b>${fmt(order.total)}</b></div>
      </div>
      <div style="text-align:left;margin-bottom:24px">
        <p style="font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:12px">Items</p>
        ${order.items.map(i=>`<div style="display:flex;justify-content:space-between;gap:16px;padding:8px 0;border-bottom:1px solid #f0eae1;font-size:.88rem"><span>${esc(i.name)} Ã— ${i.qty}</span><span>${fmt(i.price*i.qty)}</span></div>`).join("")}
      </div>
      ${order.payment !== 'Cash on Delivery' ? `<div class="notice" style="text-align:left">For <b>${esc(order.payment)}</b>, please contact us on WhatsApp at ${STORE.whatsapp} with your Order ID to receive payment details and confirm your order.</div>` : `<div class="notice success" style="text-align:left">Your Cash on Delivery order has been received. Our team will contact you to confirm delivery.</div>`}
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:10px">
        <a class="btn btn-primary" href="order-tracking.html?id=${encodeURIComponent(order.id)}">Track Order</a>
        <a class="btn btn-outline" href="shop.html">Continue Shopping</a>
      </div>
    </div>`;
}
/* ---------- Order Tracking ---------- */
function initTrackingPage(){
  const form = document.getElementById("trackForm");
  const input = document.getElementById("trackInput");
  const result = document.getElementById("trackResult");
  if(!form) return;
  function show(orderId){
    const order = getOrders().find(o=>o.id.toLowerCase() === orderId.toLowerCase());
    if(!order){
      result.classList.add("show");
      result.innerHTML = `<div class="notice error">No order found for ID <b>${esc(orderId)}</b>. Please check the ID and try again.</div>`;
      return;
    }
    const date = new Date(order.date).toLocaleDateString("en-PK",{year:"numeric",month:"long",day:"numeric"});
    const steps = ["Placed","Processing","Shipped","Delivered"];
    const current = steps.indexOf(order.status);
    const stepsHtml = steps.map((s,i)=>`<div style="flex:1;text-align:center"><div style="height:3px;background:${i<=current?'var(--gold)':'#e6ddd0'};margin-bottom:10px"></div><div style="font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;color:${i<=current?'var(--ink)':'#a8a29a'}">${s}</div></div>`).join("");
    result.classList.add("show");
    result.innerHTML = `
      <span class="track-status">${esc(order.status)}</span>
      <h3 style="margin-bottom:6px">Order ${esc(order.id)}</h3>
      <p style="color:var(--muted);font-size:.86rem">Placed on ${date}</p>
      <div style="display:flex;gap:6px;margin:22px 0 10px">${stepsHtml}</div>
      <div class="track-meta">
        <div><span>Customer</span><b>${esc(order.customer.fullName)}</b></div>
        <div><span>Payment</span><b>${esc(order.payment)} (${esc(order.paymentStatus||"")})</b></div>
        <div><span>Delivery City</span><b>${esc(order.customer.city)}</b></div>
        <div><span>Total</span><b>${fmt(order.total)}</b></div>
      </div>
      <div class="track-items">
        <p style="font-size:.66rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:18px 0 10px">Items</p>
        <ul style="padding-left:18px;margin:0">${order.items.map(i=>`<li>${esc(i.name)} Ã— ${i.qty}</li>`).join("")}</ul>
      </div>`;
  }
  form.addEventListener("submit", (e)=>{ e.preventDefault(); const v=input.value.trim(); if(v) show(v); });
  const pre = getParam("id") || DB.get("aj_last_order","");
  if(pre){ input.value = pre; show(pre); }
}

/* ---------- Contact ---------- */
function initContactPage(){
  const form = document.getElementById("contactForm");
  if(!form) return;
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const phone = document.getElementById("cPhone").value.trim();
    const message = document.getElementById("cMessage").value.trim();
    const note = document.getElementById("contactNote");
    if(name.length<2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length<10){
      note.className="notice error"; note.textContent="Please complete all required fields with valid details."; return;
    }
    const msgs = DB.get("aj_messages", []);
    msgs.unshift({id:"MSG-"+Date.now(), name,email,phone,message,date:new Date().toISOString()});
    DB.set("aj_messages", msgs);
    form.reset();
    note.className="notice success"; note.textContent="Thank you. Your message has been received. Our team will respond shortly.";
  });
}

/* ---------- FAQ ---------- */
function initFaq(){
  document.querySelectorAll(".faq-q").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const item = btn.closest(".faq-item");
      const open = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(i=>i.classList.remove("open"));
      if(!open) item.classList.add("open");
    });
  });
}
/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", ()=>{
  mountChrome();
  const page = document.body.dataset.page;
  if(page==="home") initHome();
  if(page==="shop") initShopPage();
  if(page==="product") initProductPage();
  if(page==="cart") renderCartPage();
  if(page==="wishlist") renderWishlistPage();
  if(page==="checkout") {
    if(getParam("order")) renderOrderConfirmation();
    else renderCheckoutPage();
  }
  if(page==="tracking") initTrackingPage();
  if(page==="contact") initContactPage();
  if(page==="faq") initFaq();
});
