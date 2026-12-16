/* ==========================================================================
   TIWANA FARMS — ONLINE MARKET: catalog, cart, promotions & checkout
   Depends on window.TF from /js/products.js
   ========================================================================== */
(function () {
  const { CATEGORIES, PRODUCTS, SHIPPING, computeTotals } = window.TF;
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const $ = (s, el = document) => el.querySelector(s);
  const money = n => '$' + n.toFixed(2);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- State ----------
  const state = {
    cart: load('tf_cart', {}),
    promo: load('tf_promo', ''),
    category: 'all',
    query: '',
    sort: 'featured',
    priceMode: 'online'
  };
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }
  function save() {
    localStorage.setItem('tf_cart', JSON.stringify(state.cart));
    localStorage.setItem('tf_promo', JSON.stringify(state.promo));
  }
  const cartItems = () => Object.entries(state.cart).map(([id, qty]) => ({ id, qty })).filter(i => byId[i.id] && i.qty > 0);
  const fulfilment = () => (document.querySelector('input[name="fulfilment"]:checked') || {}).value || 'pickup';
  const totals = () => computeTotals(cartItems(), { promo: state.promo, fulfilment: fulfilment() });

  // ---------- Product card ----------
  function badgeClass(b) {
    if (!b) return '';
    const l = b.toLowerCase();
    if (l === 'sale' || l.startsWith('save')) return 'sale';
    if (l === 'fresh cut') return 'halal';
    if (l.includes('saag')) return 'saag';
    return '';
  }
  function actionHTML(p) {
    const q = state.cart[p.id] || 0;
    if (!q) return `<button class="add-btn" data-add="${p.id}">＋ Add to basket</button>`;
    return `<div class="qty"><button data-dec="${p.id}" aria-label="Decrease">−</button><span>${q} in basket</span><button data-inc="${p.id}" aria-label="Increase">＋</button></div>`;
  }
  function card(p) {
    const store = state.priceMode === 'store';
    const main = store ? p.store : p.price;
    const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    return `
      <article class="p-card" data-id="${p.id}">
        <div class="p-img">
          <img src="${p.image}" alt="${esc(p.name)}" loading="lazy">
          ${p.badge ? `<span class="p-badge ${badgeClass(p.badge)}">${esc(p.badge)}</span>` : ''}
          ${off >= 5 ? `<span class="p-off">-${off}%</span>` : ''}
        </div>
        <div class="p-body">
          <div class="p-origin">${esc(p.origin)}</div>
          <div class="p-name">${esc(p.name)}</div>
          ${p.local ? `<div class="p-local">${esc(p.local)}</div>` : ''}
          <div class="p-unit">${esc(p.unit)}</div>
          <div class="p-prices">
            <span class="p-price ${!store && p.was ? 'on-sale' : ''}">${money(main)}</span>
            ${!store && p.was ? `<span class="p-was">${money(p.was)}</span>` : ''}
          </div>
          <span class="p-alt">${store ? `Online <b>${money(p.price)}</b>` : `In-store <b>${money(p.store)}</b>`}</span>
          <div class="p-actions">${actionHTML(p)}</div>
        </div>
      </article>`;
  }

  // ---------- Catalog render ----------
  function sortList(list) {
    const key = state.priceMode === 'store' ? 'store' : 'price';
    const l = list.slice();
    if (state.sort === 'price-asc') l.sort((a, b) => a[key] - b[key]);
    if (state.sort === 'price-desc') l.sort((a, b) => b[key] - a[key]);
    if (state.sort === 'name') l.sort((a, b) => a.name.localeCompare(b.name));
    if (state.sort === 'sale') l.sort((a, b) => (b.was ? 1 : 0) - (a.was ? 1 : 0));
    return l;
  }
  function matches(p) {
    if (state.category !== 'all' && p.category !== state.category) return false;
    if (!state.query) return true;
    const q = state.query.toLowerCase();
    return [p.name, p.local, p.origin, p.category].join(' ').toLowerCase().includes(q);
  }
  function renderCatalog() {
    const el = $('#catalog');
    let html = '';
    let shown = 0;
    CATEGORIES.forEach(c => {
      const list = sortList(PRODUCTS.filter(p => p.category === c.id && matches(p)));
      if (!list.length) return;
      shown += list.length;
      html += `
        <section class="shop-section" id="cat-${c.id}">
          <div class="shop-section-head">
            <div><h2>${c.icon} ${c.name}</h2><p>${list.length} products</p></div>
          </div>
          <div class="product-grid">${list.map(card).join('')}</div>
        </section>`;
    });
    el.innerHTML = html;
    $('#emptyResults').hidden = shown > 0;
    $('#deals').hidden = !!state.query || state.category !== 'all';
  }
  function renderDeals() {
    $('#dealsRow').innerHTML = PRODUCTS.filter(p => p.was).map(card).join('');
  }
  function renderChips() {
    const counts = CATEGORIES.map(c => ({ ...c, n: PRODUCTS.filter(p => p.category === c.id).length }));
    $('#catChips').innerHTML =
      `<button class="cat-chip ${state.category === 'all' ? 'active' : ''}" data-cat="all">All<span class="n">${PRODUCTS.length}</span></button>` +
      counts.map(c => `<button class="cat-chip ${state.category === c.id ? 'active' : ''}" data-cat="${c.id}">${c.icon} ${c.name}<span class="n">${c.n}</span></button>`).join('');
  }
  function renderStorePrices() {
    $('#storePriceGrid').innerHTML = CATEGORIES.map(c => {
      const rows = PRODUCTS.filter(p => p.category === c.id).map(p => `
        <div class="sp-row"><div>${esc(p.name)} <span class="u">· ${esc(p.unit)}</span></div><span class="o">${money(p.price)}</span><span class="s">${money(p.store)}</span></div>`).join('');
      return `<div class="sp-group"><h3>${c.icon} ${c.name}</h3>
        <div class="sp-row sp-head"><div>Item</div><span class="o">Online</span><span class="s">In-store</span></div>${rows}</div>`;
    }).join('');
  }
  // Re-render only the action area of visible cards (keeps scroll & images stable)
  function refreshCardActions(id) {
    document.querySelectorAll(`.p-card[data-id="${id}"] .p-actions`).forEach(a => { a.innerHTML = actionHTML(byId[id]); });
  }

  // ---------- Cart ----------
  function setQty(id, qty) {
    qty = Math.max(0, Math.min(99, qty));
    if (qty) state.cart[id] = qty; else delete state.cart[id];
    save();
    refreshCardActions(id);
    renderCart();
  }
  function renderCart() {
    const t = totals();
    const count = $('#cartCount');
    if (count.textContent !== String(t.itemCount)) { count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump'); }
    count.textContent = t.itemCount;
    $('#cartTotalLabel').textContent = money(t.subtotal);
    $('#mcbCount').textContent = `${t.itemCount} item${t.itemCount === 1 ? '' : 's'}`;
    $('#mcbTotal').textContent = `View basket • ${money(t.subtotal)}`;
    $('#mobileCartBar').classList.toggle('hidden', !t.itemCount);

    const freeOver = SHIPPING.delivery.freeOver;
    const left = Math.max(0, freeOver - t.subtotal);
    $('#freeShip').innerHTML = left > 0
      ? `Add <b>${money(left)}</b> more for <b>FREE delivery</b> 🚚<div class="free-ship-bar"><div style="width:${Math.min(100, t.subtotal / freeOver * 100)}%"></div></div>`
      : `🎉 You've unlocked <b>FREE local delivery</b>!<div class="free-ship-bar"><div style="width:100%"></div></div>`;

    if (!t.lines.length) {
      $('#cartBody').innerHTML = `<div class="cart-empty"><div class="big">🧺</div><p>Your basket is empty.</p><p style="font-size:0.85rem">Start with fresh saag, paneer or pasture eggs.</p></div>`;
      $('#cartFoot').style.display = 'none';
      return;
    }
    $('#cartFoot').style.display = '';
    $('#cartBody').innerHTML = t.lines.map(l => `
      <div class="cart-line">
        <img src="${l.image}" alt="">
        <div>
          <div class="cl-name">${esc(l.name)}</div>
          <div class="cl-unit">${esc(l.unit)} · ${money(l.price)}</div>
          <div class="mini-qty"><button data-dec="${l.id}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${l.id}" aria-label="Increase">＋</button></div>
        </div>
        <div><div class="cl-price">${money(l.total)}</div><button class="cl-remove" data-remove="${l.id}">Remove</button></div>
      </div>`).join('');

    const msg = $('#promoMsg');
    $('#promoInput').value = state.promo;
    if (t.promo) {
      msg.className = 'promo-msg ' + (t.promo.valid ? 'ok' : 'bad');
      msg.textContent = t.promo.valid ? `✓ ${t.promo.code}: ${t.promo.label}` : (t.promo.label === 'Code not recognised' ? 'That code isn’t valid.' : `${t.promo.code} doesn’t apply to this basket yet (${t.promo.label}).`);
    } else { msg.textContent = ''; }

    $('#cartSummary').innerHTML = summaryHTML(t, false);
    if ($('#checkoutModal').classList.contains('open')) renderCheckoutSummary();
  }
  function summaryHTML(t, showShipping) {
    return `
      <div class="sum-row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
      ${t.discount ? `<div class="sum-row save"><span>Promo (${esc(t.promo.code)})</span><span>−${money(t.discount)}</span></div>` : ''}
      ${showShipping ? `<div class="sum-row"><span>${t.fulfilment === 'delivery' ? 'Delivery' : 'Farm pickup'}</span><span>${t.shipping ? money(t.shipping) : 'FREE'}</span></div>` : ''}
      <div class="sum-row"><span>Tax</span><span>$0.00</span></div>
      <div class="sum-row total"><span>Total</span><span>${money(t.total)}</span></div>
      ${t.savings ? `<div class="sum-row save"><span>You save</span><span>${money(t.savings)}</span></div>` : ''}`;
  }

  function openCart() { $('#cartDrawer').classList.add('open'); $('#overlay').classList.add('open'); }
  function closeCart() { $('#cartDrawer').classList.remove('open'); if (!$('#checkoutModal').classList.contains('open')) $('#overlay').classList.remove('open'); }

  let toastTimer;
  function toast(html) {
    const t = $('#toast');
    t.innerHTML = html; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  // ---------- Checkout ----------
  function buildSlots() {
    const sel = $('#coSlot');
    const isDelivery = fulfilment() === 'delivery';
    const now = new Date();
    const opts = [];
    const dayLabel = (d, i) => i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-CA', { weekday: 'long', month: 'short', day: 'numeric' });
    const fmt = h => `${((h + 11) % 12) + 1} ${h < 12 ? 'AM' : 'PM'}`;
    const windows = isDelivery ? [[10, 13], [13, 16], [16, 19]] : [[11, 13], [13, 15], [15, 17], [17, 19]];
    for (let i = isDelivery ? 1 : 0; i < 5; i++) {
      const d = new Date(now); d.setDate(now.getDate() + i);
      windows.forEach(([a, b]) => {
        if (i === 0 && now.getHours() + 2 > a) return; // need 2 hours to pick & pack
        opts.push(`<option>${dayLabel(d, i)}, ${fmt(a)} – ${fmt(b)}</option>`);
      });
    }
    sel.innerHTML = opts.join('');
    $('#slotStep').textContent = isDelivery ? '4 • Delivery window' : '3 • Pickup time';
    $('#deliveryFields').hidden = !isDelivery;
    $('#payInPersonLabel').textContent = isDelivery ? 'Pay on delivery' : 'Pay at pickup';
  }
  function renderCheckoutSummary() {
    const t = totals();
    $('#coItems').innerHTML = t.lines.map(l => `
      <div class="co-item"><img src="${l.image}" alt=""><div class="n">${esc(l.name)}<br><small>${l.qty} × ${money(l.price)} · ${esc(l.unit)}</small></div><div class="p">${money(l.total)}</div></div>`).join('');
    $('#coTotals').innerHTML = summaryHTML(t, true);
  }
  function openCheckout() {
    if (!cartItems().length) return;
    $('#cartDrawer').classList.remove('open');
    $('#overlay').classList.add('open');
    buildSlots();
    renderCheckoutSummary();
    $('#coError').textContent = '';
    $('#checkoutModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCheckout() {
    const box = $('#checkoutBox');
    if (box.dataset.done) location.reload();
    $('#checkoutModal').classList.remove('open');
    $('#overlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  async function placeOrder(e) {
    e.preventDefault();
    const f = e.target;
    const err = $('#coError');
    const data = Object.fromEntries(new FormData(f).entries());
    const missing = [];
    if (!data.name || data.name.trim().length < 2) missing.push('name');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email || '')) missing.push('a valid email');
    if ((data.phone || '').replace(/\D/g, '').length < 10) missing.push('a 10-digit phone number');
    if (data.fulfilment === 'delivery' && (!data.address || !data.postal)) missing.push('delivery address and postal code');
    if (missing.length) { err.textContent = 'Please add ' + missing.join(', ') + '.'; return; }

    const btn = $('#placeOrderBtn');
    btn.disabled = true; btn.textContent = 'Placing order…'; err.textContent = '';
    try {
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cartItems(), promo: state.promo, fulfilment: data.fulfilment, payment: data.payment, customer: data })
      });
      const out = await res.json();
      if (!res.ok || !out.success) throw new Error(out.error || 'Could not place order');
      if (out.url) { location.href = out.url; return; }
      showConfirmation(out, data);
    } catch (ex) {
      err.textContent = ex.message + '. Please try again or call in at the farm store.';
      btn.disabled = false; btn.textContent = 'Place Order';
    }
  }
  function showConfirmation(out, data) {
    const t = out.totals;
    state.cart = {}; state.promo = ''; save(); renderCart();
    const box = $('#checkoutBox');
    box.dataset.done = '1';
    box.innerHTML = `
      <button class="icon-close co-close" aria-label="Close" onclick="location.reload()">×</button>
      <div class="order-done">
        <div class="tick">✓</div>
        <h3>Thank you, ${esc(data.name.split(' ')[0])}!</h3>
        <p style="color:var(--color-text-muted)">Your order has been received${out.demoMode ? ' (demo mode — no payment taken)' : ''}.</p>
        <div class="oid">Order ${esc(out.orderId)}</div>
        <p><strong>${t.fulfilment === 'delivery' ? 'Delivery' : 'Pickup'}:</strong> ${esc(data.slot)}${t.fulfilment === 'pickup' ? ' at 3316 168 St, Surrey' : ''}</p>
        <p style="margin-top:6px"><strong>Total:</strong> ${money(t.total)} · ${t.itemCount} items${t.savings ? ` · You saved ${money(t.savings)}` : ''}</p>
        <p style="color:var(--color-text-muted);font-size:0.88rem;margin-top:14px">Keep this order number handy — we'll call ${esc(data.phone)} if anything needs a swap.</p>
        <button class="btn btn-primary" style="margin-top:22px" onclick="location.reload()">Continue Shopping</button>
      </div>`;
  }

  // ---------- Hero slider & countdown ----------
  function initHero() {
    const slides = [...document.querySelectorAll('.hero-slide')];
    const dots = $('#heroDots');
    let i = 0, timer;
    dots.innerHTML = slides.map((_, n) => `<button aria-label="Slide ${n + 1}" class="${n === 0 ? 'active' : ''}"></button>`).join('');
    const go = n => {
      slides[i].classList.remove('active'); dots.children[i].classList.remove('active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('active'); dots.children[i].classList.add('active');
    };
    const start = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 5500); };
    [...dots.children].forEach((d, n) => d.addEventListener('click', () => { go(n); start(); }));
    start();
  }
  function initCountdown() {
    const end = new Date();
    end.setDate(end.getDate() + ((7 - end.getDay()) % 7)); // this Sunday
    end.setHours(23, 59, 59, 0);
    const tick = () => {
      const ms = Math.max(0, end - new Date());
      $('#cdD').textContent = Math.floor(ms / 864e5);
      $('#cdH').textContent = Math.floor(ms / 36e5) % 24;
      $('#cdM').textContent = Math.floor(ms / 6e4) % 60;
    };
    tick(); setInterval(tick, 30000);
  }

  // ---------- Events ----------
  function bind() {
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-remove],[data-cat],[data-mode],[data-copy]');
      if (!t) return;
      if (t.dataset.add) {
        setQty(t.dataset.add, 1);
        toast(`Added <b>${esc(byId[t.dataset.add].name)}</b> to your basket`);
      } else if (t.dataset.inc) setQty(t.dataset.inc, (state.cart[t.dataset.inc] || 0) + 1);
      else if (t.dataset.dec) setQty(t.dataset.dec, (state.cart[t.dataset.dec] || 0) - 1);
      else if (t.dataset.remove) setQty(t.dataset.remove, 0);
      else if (t.dataset.cat) {
        state.category = t.dataset.cat;
        renderChips(); renderCatalog();
        const target = state.category === 'all' ? $('#deals') : $('#cat-' + state.category);
        if (target) window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - 170, behavior: 'smooth' });
      } else if (t.dataset.mode) {
        state.priceMode = t.dataset.mode;
        document.querySelectorAll('.price-mode button').forEach(b => b.classList.toggle('active', b === t));
        renderDeals(); renderCatalog();
        toast(state.priceMode === 'store' ? 'Showing <b>in-store</b> farm market prices' : 'Showing <b>online</b> prices');
      } else if (t.dataset.copy) {
        state.promo = t.dataset.copy; save(); renderCart();
        navigator.clipboard?.writeText(t.dataset.copy).catch(() => {});
        toast(`Code <b>${t.dataset.copy}</b> applied to your basket`);
      }
    });

    let searchTimer;
    $('#searchInput').addEventListener('input', e => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { state.query = e.target.value.trim(); renderCatalog(); }, 150);
    });
    $('#sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderCatalog(); });

    $('#cartToggle').addEventListener('click', openCart);
    $('#mobileCartBar').addEventListener('click', openCart);
    $('#cartClose').addEventListener('click', closeCart);
    $('#overlay').addEventListener('click', () => { closeCart(); if ($('#checkoutModal').classList.contains('open')) closeCheckout(); });
    $('#checkoutModal').addEventListener('click', e => { if (e.target.id === 'checkoutModal') closeCheckout(); });
    $('#coClose').addEventListener('click', closeCheckout);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); if ($('#checkoutModal').classList.contains('open')) closeCheckout(); } });

    $('#promoApply').addEventListener('click', () => { state.promo = $('#promoInput').value.trim().toUpperCase(); save(); renderCart(); });
    $('#promoInput').addEventListener('keydown', e => { if (e.key === 'Enter') $('#promoApply').click(); });
    $('#checkoutBtn').addEventListener('click', openCheckout);
    document.querySelectorAll('input[name="fulfilment"]').forEach(r => r.addEventListener('change', () => { buildSlots(); renderCheckoutSummary(); }));
    $('#checkoutForm').addEventListener('submit', placeOrder);
  }

  // ---------- Init ----------
  renderChips();
  renderDeals();
  renderCatalog();
  renderStorePrices();
  renderCart();
  initHero();
  initCountdown();
  bind();

  // Deep links from the home page: /shop#cat-greens, /shop?cart=open
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) requestAnimationFrame(() => window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - 170, behavior: 'instant' }));
  }
  if (new URLSearchParams(location.search).get('cart') === 'open') openCart();
})();
