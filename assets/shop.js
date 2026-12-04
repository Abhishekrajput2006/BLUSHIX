(function(){
  const B = window.BLUSHIX, C = B.config;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const page = document.body.dataset.page || "";

  /* ---------- storage (safe) ---------- */
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : (k in mem ? mem[k] : d); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* ---------- helpers ---------- */
  const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const prod = id => B.products.find(p => p.id === id);
  const img = f => "assets/img/" + f;
  const cat = id => B.categories.find(c => c.id === id);
  const minPrice = p => Math.min(...p.variants.map(v => v.price));
  const save = v => v.mrp > v.price ? Math.round((1 - v.price / v.mrp) * 100) : 0;

  /* ---------- cart ---------- */
  const Cart = {
    items() { return store.get("blushix_cart", []).filter(i => prod(i.pid)); },
    write(a) { store.set("blushix_cart", a); badge(); },
    add(pid, vid, qty) {
      const a = this.items(), k = a.find(i => i.pid === pid && i.vid === vid);
      if (k) k.qty = Math.min(20, k.qty + qty); else a.push({ pid, vid, qty });
      this.write(a);
    },
    setQty(pid, vid, qty) {
      let a = this.items(); const k = a.find(i => i.pid === pid && i.vid === vid);
      if (k) k.qty = qty; a = a.filter(i => i.qty > 0); this.write(a);
    },
    remove(pid, vid) { this.write(this.items().filter(i => !(i.pid === pid && i.vid === vid))); },
    clear() { this.write([]); store.del("blushix_coupon"); },
    count() { return this.items().reduce((s, i) => s + i.qty, 0); },
    lines() {
      return this.items().map(i => {
        const p = prod(i.pid), v = p.variants.find(x => x.id === i.vid) || p.variants[0];
        return { p, v, qty: i.qty, total: v.price * i.qty, mrpTotal: v.mrp * i.qty };
      });
    },
    totals(method) {
      const ls = this.lines(), sub = ls.reduce((s, l) => s + l.total, 0), mrp = ls.reduce((s, l) => s + l.mrpTotal, 0);
      const code = store.get("blushix_coupon", ""), cp = C.coupons[code];
      let disc = 0;
      if (cp) disc = cp.type === "percent" ? Math.round(sub * cp.value / 100) : Math.min(sub, cp.value);
      const after = sub - disc;
      const ship = ls.length === 0 ? 0 : (after >= C.freeShipAbove ? 0 : C.shippingFee);
      const cod = method === "cod" && ls.length ? C.codFee : 0;
      return { lines: ls, sub, mrp, offerSave: mrp - sub, disc, code: cp ? code : "", ship, cod, total: after + ship + cod, after };
    }
  };

  /* ---------- badge + toast ---------- */
  function badge() {
    const n = Cart.count();
    $$("[data-cart-count]").forEach(el => { el.textContent = n; el.hidden = n === 0; });
  }
  let toastT;
  function toast(msg, link) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = "<span>" + esc(msg) + "</span>" + (link ? '<a href="' + link.href + '">' + esc(link.text) + "</a>" : "");
    t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 3800);
  }
  badge();

  /* ---------- reviews ---------- */
  const Reviews = {
    all(pid) {
      const mine = store.get("blushix_reviews", []);
      return B.reviews.concat(mine).filter(r => r.product === pid).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    },
    add(r) { const a = store.get("blushix_reviews", []); a.push(r); store.set("blushix_reviews", a); },
    stat(pid) { const l = this.all(pid); return { n: l.length, avg: l.length ? l.reduce((s, r) => s + r.rating, 0) / l.length : 0 }; }
  };
  const STAR = '<svg viewBox="0 0 24 24" class="f"><path d="m12 2.8 2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.7 6.2 20.8l1.1-6.5L2.6 9.7l6.5-.9z"/></svg>';
  const stars = (v, cls = "") => {
    let h = '<span class="stars ' + cls + '" aria-label="' + v.toFixed(1) + ' out of 5">';
    for (let i = 1; i <= 5; i++) h += '<svg viewBox="0 0 24 24" class="' + (v >= i - .25 ? "f" : v >= i - .75 ? "h" : "") + '"><path d="m12 2.8 2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.7 6.2 20.8l1.1-6.5L2.6 9.7l6.5-.9z"/></svg>';
    return h + "</span>";
  };

  /* ---------- product card ---------- */
  function card(p) {
    const v0 = p.variants[0], s = Reviews.stat(p.id), multi = p.variants.length > 1;
    return '<article class="pc"><a class="pc-img frame" style="--img:url(img/' + p.img + ')" href="product.html#' + p.id + '" aria-label="' + esc(p.name) + '">' +
      '<img src="' + img(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' + (p.badge ? '<span class="pc-badge">' + esc(p.badge) + "</span>" : "") + "</a>" +
      '<div class="pc-body"><span class="pc-cat">' + esc(cat(p.cat).name) + "</span>" +
      '<h3><a href="product.html#' + p.id + '">' + esc(p.name) + "</a></h3>" +
      (s.n ? '<div class="pc-rate">' + stars(s.avg) + "<small>(" + s.n + ")</small></div>" : "") +
      '<p class="pc-tag">' + esc(p.tagline) + "</p>" +
      '<div class="pc-price"><b>' + (multi ? "from " : "") + inr(minPrice(p)) + "</b>" + (v0.mrp > v0.price ? "<s>" + inr(v0.mrp) + "</s>" : "") + "</div>" +
      '<div class="pc-act"><a class="btn btn-ghost" href="product.html#' + p.id + '">View details</a>' +
      '<button class="btn btn-primary" data-add="' + p.id + '" type="button">Add to cart</button></div></div></article>';
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-add]"); if (!b) return;
    const p = prod(b.dataset.add);
    if (p.variants.length > 1) { location.href = "product.html#" + p.id; return; }
    Cart.add(p.id, p.variants[0].id, 1); toast(p.name + " added to cart", { href: "cart.html", text: "View cart" });
  });

  /* ---------- summary html ---------- */
  function summary(t, opts = {}) {
    let h = '<div class="sum-lines">' + t.lines.map(l =>
      '<div class="sum-line"><div class="sum-th"><img src="' + img(l.p.img) + '" alt=""><i>' + l.qty + "</i></div><div><b>" + esc(l.p.name) + "</b><small>" + esc(l.v.label) + "</small></div><span>" + inr(l.total) + "</span></div>").join("") + "</div>";
    h += '<dl class="sum-tot"><div><dt>Subtotal</dt><dd>' + inr(t.sub) + "</dd></div>";
    if (t.disc) h += '<div class="ok"><dt>Coupon ' + esc(t.code) + "</dt><dd>-" + inr(t.disc) + "</dd></div>";
    h += "<div><dt>Shipping</dt><dd>" + (t.ship ? inr(t.ship) : "Free") + "</dd></div>";
    if (t.cod) h += "<div><dt>COD charge</dt><dd>" + inr(t.cod) + "</dd></div>";
    h += '<div class="grand"><dt>Total</dt><dd>' + inr(t.total) + "</dd></div></dl>";
    if (t.offerSave + t.disc > 0) h += '<p class="sum-save">You save ' + inr(t.offerSave + t.disc) + " on this order</p>";
    return h;
  }

  /* =========================================================
     SHOP
  ========================================================= */
  function initShop() {
    const chips = $("#chips"), grid = $("#grid"), sort = $("#sort"), count = $("#count");
    const valid = ["all"].concat(B.categories.map(c => c.id));
    const get = () => valid.includes(location.hash.slice(1)) ? location.hash.slice(1) : "all";
    chips.innerHTML = [{ id: "all", name: "All products" }].concat(B.categories).map(c => '<button type="button" class="chip" data-c="' + c.id + '">' + esc(c.name) + "</button>").join("");
    function render() {
      const c = get(); let l = B.products.filter(p => c === "all" || p.cat === c);
      if (sort.value === "low") l.sort((a, b) => minPrice(a) - minPrice(b));
      if (sort.value === "high") l.sort((a, b) => minPrice(b) - minPrice(a));
      $$(".chip", chips).forEach(x => x.classList.toggle("on", x.dataset.c === c));
      count.textContent = l.length + (l.length === 1 ? " product" : " products");
      grid.innerHTML = l.map(card).join("");
    }
    chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { location.hash = b.dataset.c; } });
    sort.addEventListener("change", render); addEventListener("hashchange", render); render();
  }

  /* =========================================================
     PRODUCT
  ========================================================= */
  function initProduct() {
    const root = $("#pd"), id = location.hash.slice(1), p = prod(id);
    if (!p) { root.innerHTML = '<div class="empty"><h2>Product not found</h2><p>This product link is not valid.</p><a class="btn btn-primary" href="shop.html">Browse all products</a></div>'; return; }
    document.title = p.name + " | BLUSHIX";
    let vi = 0, qty = 1, thumb = 0;
    const imgs = [p.img].concat(p.img2 ? [p.img2] : []);
    const st = Reviews.stat(p.id);

    root.innerHTML =
      '<nav class="crumbs"><a href="index.html">Home</a><span>/</span><a href="shop.html">Shop</a><span>/</span><a href="shop.html#' + p.cat + '">' + esc(cat(p.cat).name) + "</a><span>/</span><b>" + esc(p.name) + "</b></nav>" +
      '<div class="pd-grid"><div class="pd-gal"><div class="frame pd-main" id="pmain"></div><div class="pd-thumbs" id="pthumbs"></div></div>' +
      '<div class="pd-info"><span class="pc-cat">' + esc(cat(p.cat).name) + (p.badge ? ' &middot; <em>' + esc(p.badge) + "</em>" : "") + "</span><h1>" + esc(p.name) + "</h1>" +
      '<a class="pd-rate" href="#reviews-tab" id="rlink"></a><p class="pd-lead">' + esc(p.tagline) + "</p>" +
      '<div class="pd-price" id="pprice"></div><p class="pd-tax">Inclusive of all taxes. Free shipping above ' + inr(C.freeShipAbove) + ".</p>" +
      (p.variants.length > 1 ? '<div class="opt"><span class="opt-l">Pack size</span><div class="pills" id="pvars"></div></div>' : '<div class="opt"><span class="opt-l">Pack</span><div class="pills"><span class="pill on">' + esc(p.variants[0].label) + "</span></div></div>") +
      '<div class="opt"><span class="opt-l">Quantity</span><div class="qty" id="pqty"><button type="button" data-d="-1" aria-label="Decrease">&minus;</button><output id="qv">1</output><button type="button" data-d="1" aria-label="Increase">+</button></div></div>' +
      '<div class="pd-cta"><button class="btn btn-primary" id="padd" type="button">Add to cart</button><button class="btn btn-gold" id="pbuy" type="button">Buy now</button></div>' +
      '<ul class="assure"><li>FSSAI registered</li><li>Made by Singhal Traders</li><li>Cash on delivery available</li><li>' + esc(C.deliveryText) + "</li></ul>" +
      '<ul class="chips pd-chips">' + p.benefits.map(b => "<span>" + esc(b) + "</span>").join("") + "</ul></div></div>" +
      '<div class="tabs2" role="tablist"><button class="t2 on" data-t="t-desc" role="tab" type="button">Description</button><button class="t2" data-t="t-use" role="tab" type="button">How to use</button><button class="t2" data-t="t-det" role="tab" type="button">Details</button><button class="t2" id="reviews-tab" data-t="t-rev" role="tab" type="button">Reviews (<span id="rcount">' + st.n + "</span>)</button></div>" +
      '<div class="tp on" id="t-desc"><p>' + esc(p.desc) + "</p></div>" +
      '<div class="tp" id="t-use"><ol class="uselist">' + p.use.map(u => "<li>" + esc(u) + "</li>").join("") + "</ol></div>" +
      '<div class="tp" id="t-det"><dl class="det"><div><dt>Brand</dt><dd>BLUSHIX</dd></div><div><dt>Category</dt><dd>' + esc(cat(p.cat).name) + "</dd></div><div><dt>Ingredients</dt><dd>" + esc(p.ingredients) + "</dd></div><div><dt>Packs available</dt><dd>" + p.variants.map(v => esc(v.label)).join(", ") + "</dd></div><div><dt>Manufactured and packed by</dt><dd>Singhal Traders, FSSAI registered</dd></div></dl></div>" +
      '<div class="tp" id="t-rev"><div id="revbox"></div></div>' +
      '<section class="rel"><h2>You may also like</h2><div class="pgrid" id="rel"></div></section>';

    const v = () => p.variants[vi];
    function paint() {
      $("#pmain").style.setProperty("--img", "url(img/" + imgs[thumb] + ")");
      $("#pmain").innerHTML = '<img src="' + img(imgs[thumb]) + '" alt="' + esc(p.name) + '">';
      $("#pthumbs").innerHTML = imgs.length > 1 ? imgs.map((f, i) => '<button type="button" class="' + (i === thumb ? "on" : "") + '" data-i="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + img(f) + '" alt=""></button>').join("") : "";
      const x = v(), s = save(x);
      $("#pprice").innerHTML = "<b>" + inr(x.price) + "</b>" + (x.mrp > x.price ? "<s>" + inr(x.mrp) + "</s><em>" + s + "% off</em>" : "");
      if ($("#pvars")) $("#pvars").innerHTML = p.variants.map((y, i) => '<button type="button" class="pill ' + (i === vi ? "on" : "") + '" data-i="' + i + '">' + esc(y.label) + " &middot; " + inr(y.price) + "</button>").join("");
      $("#qv").textContent = qty;
    }
    root.addEventListener("click", e => {
      const t = e.target.closest("[data-i]");
      if (t && t.closest("#pvars")) { vi = +t.dataset.i; paint(); }
      if (t && t.closest("#pthumbs")) { thumb = +t.dataset.i; paint(); }
      const q = e.target.closest("#pqty button"); if (q) { qty = Math.max(1, Math.min(20, qty + +q.dataset.d)); $("#qv").textContent = qty; }
      const tb = e.target.closest(".t2"); if (tb) { $$(".t2").forEach(x => x.classList.toggle("on", x === tb)); $$(".tp").forEach(x => x.classList.toggle("on", x.id === tb.dataset.t)); }
    });
    $("#rlink").addEventListener("click", e => { e.preventDefault(); $("#reviews-tab").click(); $("#reviews-tab").scrollIntoView({ behavior: "smooth", block: "start" }); });
    $("#padd").addEventListener("click", () => { Cart.add(p.id, v().id, qty); toast(qty + " x " + p.name + " added to cart", { href: "cart.html", text: "View cart" }); });
    $("#pbuy").addEventListener("click", () => { Cart.add(p.id, v().id, qty); location.href = "checkout.html"; });
    paint();

    /* reviews */
    function paintRev() {
      const l = Reviews.all(p.id), s = Reviews.stat(p.id);
      $("#rcount").textContent = s.n;
      $("#rlink").innerHTML = s.n ? stars(s.avg) + "<span>" + s.avg.toFixed(1) + " (" + s.n + (s.n === 1 ? " review)" : " reviews)") + "</span>" : "<span>No reviews yet. Be the first to review</span>";
      const dist = [5, 4, 3, 2, 1].map(n => { const c = l.filter(r => r.rating === n).length; return '<div class="bar"><span>' + n + '</span><i><u style="width:' + (s.n ? c / s.n * 100 : 0) + '%"></u></i><small>' + c + "</small></div>"; }).join("");
      $("#revbox").innerHTML =
        '<div class="rev-top"><div class="rev-sum">' + (s.n ? "<b>" + s.avg.toFixed(1) + "</b>" + stars(s.avg, "lg") + "<small>" + s.n + " review" + (s.n > 1 ? "s" : "") + "</small>" : "<b>-</b><small>No reviews yet</small>") + '</div><div class="rev-bars">' + dist + "</div></div>" +
        '<div class="rev-cols"><div class="rev-list">' + (l.length ? l.map(r => '<article class="rev"><div class="rev-h">' + stars(r.rating) + "<b>" + esc(r.title || "") + "</b></div><p>" + esc(r.text) + "</p><small>" + esc(r.name) + (r.date ? " &middot; " + esc(r.date) : "") + (r.local ? " &middot; posted from this device" : "") + "</small></article>").join("") : '<p class="muted">Used this product? Share how it worked for you.</p>') + "</div>" +
        '<form class="rev-form" id="rf" novalidate><h3>Write a review</h3><div class="rate-in" id="rin" role="radiogroup" aria-label="Your rating">' + [1, 2, 3, 4, 5].map(n => '<button type="button" role="radio" aria-checked="false" data-r="' + n + '" aria-label="' + n + ' star">' + STAR + "</button>").join("") + "</div>" +
        '<label for="rn">Your name</label><input id="rn" maxlength="40" autocomplete="name"><label for="rt">Title</label><input id="rt" maxlength="60"><label for="rx">Your review</label><textarea id="rx" rows="4" maxlength="600"></textarea><p class="err" id="re" hidden></p><button class="btn btn-primary" type="submit">Submit review</button></form></div>';
      let rate = 0;
      $("#rin").addEventListener("click", e => { const b = e.target.closest("[data-r]"); if (!b) return; rate = +b.dataset.r; $$("#rin button").forEach((x, i) => { x.classList.toggle("on", i < rate); x.setAttribute("aria-checked", i + 1 === rate); }); });
      $("#rf").addEventListener("submit", e => {
        e.preventDefault();
        const name = $("#rn").value.trim(), text = $("#rx").value.trim(), er = $("#re");
        if (!rate || name.length < 2 || text.length < 10) { er.hidden = false; er.textContent = "Please choose a star rating, enter your name and write at least 10 characters."; return; }
        Reviews.add({ product: p.id, name, rating: rate, title: $("#rt").value.trim(), text, date: new Date().toISOString().slice(0, 10), local: true });
        toast("Thank you, your review is posted"); paintRev(); renderRel();
      });
    }
    function renderRel() {
      const rel = B.products.filter(x => x.id !== p.id).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4);
      $("#rel").innerHTML = rel.map(card).join("");
    }
    paintRev(); renderRel();
    if (location.hash.slice(1) === "reviews-tab") $("#reviews-tab").click();
    addEventListener("hashchange", () => location.reload());
  }

  /* =========================================================
     CART
  ========================================================= */
  function initCart() {
    const root = $("#cart");
    function render() {
      const t = Cart.totals();
      if (!t.lines.length) { root.innerHTML = '<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg><h2>Your cart is empty</h2><p>Add a few natural care products and they will show up here.</p><a class="btn btn-primary" href="shop.html">Start shopping</a></div>'; return; }
      const need = C.freeShipAbove - t.after, pct = Math.min(100, t.after / C.freeShipAbove * 100);
      root.innerHTML = '<div class="two"><div><div class="ship-bar"><p>' + (need > 0 ? "Add <b>" + inr(need) + "</b> more for free shipping" : "<b>You have free shipping</b> on this order") + '</p><i><u style="width:' + pct + '%"></u></i></div>' +
        '<div class="cl">' + t.lines.map(l => '<article class="ci"><a class="ci-img" href="product.html#' + l.p.id + '"><img src="' + img(l.p.img) + '" alt="' + esc(l.p.name) + '"></a><div class="ci-b"><a href="product.html#' + l.p.id + '"><h3>' + esc(l.p.name) + "</h3></a><small>" + esc(l.v.label) + " &middot; " + inr(l.v.price) + " each</small>" +
          '<div class="ci-r"><div class="qty" data-p="' + l.p.id + '" data-v="' + l.v.id + '"><button type="button" data-d="-1" aria-label="Decrease">&minus;</button><output>' + l.qty + '</output><button type="button" data-d="1" aria-label="Increase">+</button></div><button class="lnk" type="button" data-rm="' + l.p.id + "|" + l.v.id + '">Remove</button></div></div><b class="ci-t">' + inr(l.total) + "</b></article>").join("") + "</div>" +
        '<a class="lnk back" href="shop.html">&larr; Continue shopping</a></div>' +
        '<aside class="sum"><h2>Order summary</h2>' + summary(t) +
        '<form class="coupon" id="cf"><label for="cc">Coupon code</label><div><input id="cc" placeholder="Enter code" value="' + esc(t.code) + '" autocapitalize="characters"><button class="btn btn-ghost" type="submit">' + (t.code ? "Update" : "Apply") + '</button></div><p class="err" id="ce" hidden></p></form>' +
        '<a class="btn btn-primary full" href="checkout.html">Proceed to checkout</a><p class="sec-note">Secure checkout. Cash on delivery available.</p></aside></div>';
    }
    root.addEventListener("click", e => {
      const q = e.target.closest(".qty button");
      if (q) { const w = q.closest(".qty"), cur = Cart.items().find(i => i.pid === w.dataset.p && i.vid === w.dataset.v); Cart.setQty(w.dataset.p, w.dataset.v, Math.min(20, (cur ? cur.qty : 1) + +q.dataset.d)); render(); }
      const r = e.target.closest("[data-rm]"); if (r) { const [a, b] = r.dataset.rm.split("|"); Cart.remove(a, b); render(); }
    });
    root.addEventListener("submit", e => {
      e.preventDefault();
      const code = $("#cc").value.trim().toUpperCase();
      if (!code) { store.del("blushix_coupon"); render(); return; }
      if (!C.coupons[code]) { const er = $("#ce"); er.hidden = false; er.textContent = "This coupon code is not valid."; return; }
      store.set("blushix_coupon", code); render(); toast("Coupon " + code + " applied");
    });
    render();
  }

  /* =========================================================
     CHECKOUT
  ========================================================= */
  const STATES = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"];
  function initCheckout() {
    const root = $("#co"), t = Cart.totals();
    if (!t.lines.length) { root.innerHTML = '<div class="empty"><h2>Your cart is empty</h2><p>Add products before checking out.</p><a class="btn btn-primary" href="shop.html">Browse products</a></div>'; return; }
    const d = store.get("blushix_checkout", {});
    const f = (id, label, extra = "", cls = "fld") => '<div class="' + cls + '"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" value="' + esc(d[id] || "") + '" ' + extra + '><p class="err" data-e="' + id + '" hidden></p></div>';
    root.innerHTML = '<div class="two"><form id="cof" novalidate><h2>Delivery details</h2><div class="fgrid2">' +
      f("name", "Full name", 'autocomplete="name"') + f("phone", "Mobile number", 'inputmode="numeric" maxlength="10" autocomplete="tel-national" placeholder="10 digit number"') +
      f("email", "Email (optional)", 'type="email" autocomplete="email"', "fld full") +
      '<div class="fld full"><label for="address">Address</label><textarea id="address" name="address" rows="3" autocomplete="street-address" placeholder="House no, street, area, landmark">' + esc(d.address || "") + '</textarea><p class="err" data-e="address" hidden></p></div>' +
      f("city", "City", 'autocomplete="address-level2"') + f("pin", "PIN code", 'inputmode="numeric" maxlength="6" autocomplete="postal-code"') +
      '<div class="fld full"><label for="state">State</label><select id="state" name="state" autocomplete="address-level1"><option value="">Select state</option>' + STATES.map(s => "<option" + (d.state === s ? " selected" : "") + ">" + s + "</option>").join("") + '</select><p class="err" data-e="state" hidden></p></div>' +
      '<div class="fld full"><label for="note">Delivery note (optional)</label><input id="note" name="note" value="' + esc(d.note || "") + '"></div></div>' +
      '<button class="btn btn-primary" type="submit">Continue to payment</button><a class="lnk back" href="cart.html">&larr; Back to cart</a></form>' +
      '<aside class="sum"><h2>Your order</h2>' + summary(t) + '<p class="sec-note">' + esc(C.deliveryText) + ".</p></aside></div>";
    const rules = {
      name: v => v.length >= 2 || "Enter your full name",
      phone: v => /^[6-9]\d{9}$/.test(v) || "Enter a valid 10 digit mobile number",
      email: v => !v || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) || "Enter a valid email address",
      address: v => v.length >= 8 || "Enter your full address",
      city: v => v.length >= 2 || "Enter your city",
      pin: v => /^[1-9]\d{5}$/.test(v) || "Enter a valid 6 digit PIN code",
      state: v => !!v || "Select your state"
    };
    $("#cof").addEventListener("submit", e => {
      e.preventDefault(); let ok = true, first = null; const out = {};
      Object.keys(rules).concat("note").forEach(k => {
        const el = $("#" + k), v = el.value.trim(); out[k] = v; const er = $('[data-e="' + k + '"]');
        if (!rules[k]) return; const r = rules[k](v);
        if (r !== true) { ok = false; er.hidden = false; er.textContent = r; el.setAttribute("aria-invalid", "true"); first = first || el; } else { er.hidden = true; el.removeAttribute("aria-invalid"); }
      });
      if (!ok) { first.focus(); return; }
      store.set("blushix_checkout", out); location.href = "payment.html";
    });
  }

  /* =========================================================
     PAYMENT
  ========================================================= */
  const luhn = n => { let s = 0, alt = false; for (let i = n.length - 1; i >= 0; i--) { let x = +n[i]; if (alt) { x *= 2; if (x > 9) x -= 9; } s += x; alt = !alt; } return s % 10 === 0; };
  const BANKS = ["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank", "Punjab National Bank", "Bank of Baroda", "Kotak Mahindra Bank", "Canara Bank"];
  function initPayment() {
    const root = $("#pay"), ad = store.get("blushix_checkout", null);
    if (!Cart.count()) { root.innerHTML = '<div class="empty"><h2>Your cart is empty</h2><p>Add products before paying.</p><a class="btn btn-primary" href="shop.html">Browse products</a></div>'; return; }
    if (!ad) { location.replace("checkout.html"); return; }
    let method = "upi";
    const M = [
      ["upi", "UPI", "Google Pay, PhonePe, Paytm or any UPI app"],
      ["card", "Credit or debit card", "Visa, Mastercard, RuPay"],
      ["netbanking", "Net banking", "All major Indian banks"],
      ["cod", "Cash on delivery", "Pay when your order arrives"]
    ];
    root.innerHTML = (C.demoPayments ? '<div class="demo-note"><b>Demo payment mode.</b> No real money is charged and card details are not saved or sent anywhere. A live payment gateway can be connected later.</div>' : "") +
      '<div class="two"><form id="pf" novalidate><h2>Choose payment method</h2><div class="pm" role="radiogroup">' +
      M.map(m => '<label class="pm-opt"><input type="radio" name="pm" value="' + m[0] + '"' + (m[0] === method ? " checked" : "") + "><span><b>" + m[1] + "</b><small>" + m[2] + "</small></span></label>").join("") + "</div>" +
      '<div class="pm-box" data-m="upi"><div class="fld"><label for="upi">UPI ID</label><input id="upi" placeholder="yourname@upi" autocomplete="off" autocapitalize="off"><p class="err" data-e="upi" hidden></p></div></div>' +
      '<div class="pm-box" data-m="card" hidden><div class="fgrid2"><div class="fld full"><label for="cn">Card number</label><input id="cn" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456" maxlength="23"><p class="err" data-e="cn" hidden></p></div>' +
      '<div class="fld full"><label for="cname">Name on card</label><input id="cname" autocomplete="cc-name"><p class="err" data-e="cname" hidden></p></div>' +
      '<div class="fld"><label for="cexp">Expiry (MM/YY)</label><input id="cexp" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5"><p class="err" data-e="cexp" hidden></p></div>' +
      '<div class="fld"><label for="ccv">CVV</label><input id="ccv" inputmode="numeric" autocomplete="cc-csc" maxlength="4" type="password"><p class="err" data-e="ccv" hidden></p></div></div></div>' +
      '<div class="pm-box" data-m="netbanking" hidden><div class="fld"><label for="bank">Select your bank</label><select id="bank"><option value="">Choose bank</option>' + BANKS.map(b => "<option>" + b + "</option>").join("") + '</select><p class="err" data-e="bank" hidden></p></div></div>' +
      '<div class="pm-box" data-m="cod" hidden><p class="muted">Keep the exact amount ready. You will pay the delivery person when the order arrives.</p></div>' +
      '<button class="btn btn-primary full" id="paybtn" type="submit"></button><a class="lnk back" href="checkout.html">&larr; Back to delivery details</a></form>' +
      '<aside class="sum"><h2>Order summary</h2><div id="psum"></div><div class="ship-to"><h4>Delivering to</h4><p>' + esc(ad.name) + "<br>" + esc(ad.address) + "<br>" + esc(ad.city) + ", " + esc(ad.state) + " - " + esc(ad.pin) + "<br>" + esc(ad.phone) + '</p><a class="lnk" href="checkout.html">Change</a></div></aside></div>';

    function paint() {
      const t = Cart.totals(method);
      $("#psum").innerHTML = summary(t);
      $("#paybtn").textContent = method === "cod" ? "Place order (" + inr(t.total) + ")" : "Pay " + inr(t.total);
      $$(".pm-box").forEach(b => b.hidden = b.dataset.m !== method);
      $$(".pm-opt").forEach(l => l.classList.toggle("on", l.querySelector("input").checked));
    }
    root.addEventListener("change", e => { if (e.target.name === "pm") { method = e.target.value; paint(); } });
    $("#cn").addEventListener("input", e => { const v = e.target.value.replace(/\D/g, "").slice(0, 19); e.target.value = v.replace(/(.{4})/g, "$1 ").trim(); });
    $("#cexp").addEventListener("input", e => { let v = e.target.value.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); e.target.value = v; });
    const val = {
      upi: () => /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test($("#upi").value.trim()) || { upi: "Enter a valid UPI ID, like name@upi" },
      card: () => {
        const e = {}, n = $("#cn").value.replace(/\s/g, ""), x = $("#cexp").value, m = /^(\d\d)\/(\d\d)$/.exec(x), c = $("#ccv").value;
        if (!/^\d{13,19}$/.test(n) || !luhn(n)) e.cn = "Enter a valid card number";
        if ($("#cname").value.trim().length < 2) e.cname = "Enter the name on the card";
        const now = new Date(), yy = now.getFullYear() % 100, mm = now.getMonth() + 1;
        if (!m || +m[1] < 1 || +m[1] > 12 || +m[2] < yy || (+m[2] === yy && +m[1] < mm)) e.cexp = "Enter a valid expiry date";
        if (!/^\d{3,4}$/.test(c)) e.ccv = "Enter the 3 or 4 digit CVV";
        return Object.keys(e).length ? e : true;
      },
      netbanking: () => !!$("#bank").value || { bank: "Select your bank" },
      cod: () => true
    };
    $("#pf").addEventListener("submit", e => {
      e.preventDefault();
      $$("[data-e]").forEach(x => x.hidden = true);
      const r = val[method]();
      if (r !== true) { Object.entries(r).forEach(([k, m]) => { const el = $('[data-e="' + k + '"]'); el.hidden = false; el.textContent = m; }); const f = $('[data-e]:not([hidden])'); if (f) f.previousElementSibling.focus(); return; }
      const t = Cart.totals(method);
      const ov = document.createElement("div"); ov.className = "proc"; ov.innerHTML = '<div><i class="spin"></i><b>' + (method === "cod" ? "Placing your order" : "Processing payment") + "</b><small>Please do not close or refresh this page</small></div>"; document.body.appendChild(ov);
      setTimeout(() => {
        const id = "BLX" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + Math.floor(1000 + Math.random() * 9000);
        const order = { id, at: new Date().toISOString(), method, status: method === "cod" ? "Pay on delivery" : "Paid", address: ad, totals: { sub: t.sub, disc: t.disc, code: t.code, ship: t.ship, cod: t.cod, total: t.total }, items: t.lines.map(l => ({ name: l.p.name, variant: l.v.label, qty: l.qty, price: l.v.price, img: l.p.img })) };
        const all = store.get("blushix_orders", []); all.push(order); store.set("blushix_orders", all); store.set("blushix_last_order", order);
        Cart.clear(); location.href = "success.html";
      }, 1900);
    });
    paint();
  }

  /* =========================================================
     SUCCESS
  ========================================================= */
  function initSuccess() {
    const root = $("#ok"), o = store.get("blushix_last_order", null);
    if (!o) { root.innerHTML = '<div class="empty"><h2>No recent order found</h2><p>Your order details will appear here after checkout.</p><a class="btn btn-primary" href="shop.html">Go to shop</a></div>'; return; }
    const pmName = { upi: "UPI", card: "Card", netbanking: "Net banking", cod: "Cash on delivery" }[o.method];
    const lines = o.items.map(i => "- " + i.name + " (" + i.variant + ") x " + i.qty + " = " + inr(i.price * i.qty)).join("\n");
    const msg = "Hello BLUSHIX, I placed order " + o.id + ".\n" + lines + "\nTotal: " + inr(o.totals.total) + " (" + pmName + ")\nName: " + o.address.name + "\nPhone: " + o.address.phone + "\nAddress: " + o.address.address + ", " + o.address.city + ", " + o.address.state + " - " + o.address.pin;
    root.innerHTML = '<div class="done"><div class="tick"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="m14 27 8 8 16-17"/></svg></div><h1>Order placed</h1><p class="lead">Thank you, ' + esc(o.address.name.split(" ")[0]) + ". Your order <b>" + esc(o.id) + "</b> is confirmed.</p></div>" +
      '<div class="two"><div class="sum"><h2>Order details</h2>' + summary({ lines: o.items.map(i => ({ p: { name: i.name, img: i.img }, v: { label: i.variant }, qty: i.qty, total: i.price * i.qty })), sub: o.totals.sub, disc: o.totals.disc, code: o.totals.code, ship: o.totals.ship, cod: o.totals.cod, total: o.totals.total, offerSave: 0 }) + "</div>" +
      '<div class="sum"><h2>Delivery</h2><p>' + esc(o.address.name) + "<br>" + esc(o.address.address) + "<br>" + esc(o.address.city) + ", " + esc(o.address.state) + " - " + esc(o.address.pin) + "<br>" + esc(o.address.phone) + '</p><dl class="sum-tot"><div><dt>Payment</dt><dd>' + pmName + "</dd></div><div><dt>Status</dt><dd>" + esc(o.status) + "</dd></div></dl><p class=\"muted\">" + esc(C.deliveryText) + '.</p><a class="btn btn-wa full" target="_blank" rel="noreferrer" href="https://wa.me/' + C.whatsapp + "?text=" + encodeURIComponent(msg) + '">Send order details on WhatsApp</a><a class="btn btn-ghost full" href="shop.html">Continue shopping</a></div></div>';
  }

  ({ shop: initShop, product: initProduct, cart: initCart, checkout: initCheckout, payment: initPayment, success: initSuccess }[page] || function () {})();
  window.addEventListener("storage", badge);
})();
