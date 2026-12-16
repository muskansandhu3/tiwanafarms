/* ==========================================================================
   TIWANA FARMS — HOME PAGE SHOP SHOWCASE
   Renders the farm market catalog (from /js/products.js) on the home page.
   Uses the same basket (localStorage "tf_cart") as /shop.
   ========================================================================== */
(function () {
  if (!window.TF || !document.getElementById('hsRail')) return;
  const { CATEGORIES, PRODUCTS } = window.TF;
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const $ = s => document.querySelector(s);
  const money = n => '$' + n.toFixed(2);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const readCart = () => { try { return JSON.parse(localStorage.getItem('tf_cart')) || {}; } catch { return {}; } };
  const writeCart = c => localStorage.setItem('tf_cart', JSON.stringify(c));

  // Tiles: one photo per category
  const tileImg = {
    vegetables: '/assets/images/products/tomatoes-vine.jpg',
    greens: '/assets/images/user_saag.jpg',
    dairy: '/assets/images/products/milk-whole.jpg',
    eggs: '/assets/images/user_eggs.jpg',
    meat: '/assets/images/kashmiri_chicken_1775873377642.png',
    specials: '/assets/images/tiwana_farm_harvest_1789220741305.jpg'
  };
  $('#hsCats').innerHTML = CATEGORIES.map(c => `
    <a class="hs-cat" href="/shop#cat-${c.id}" style="background-image:url('${tileImg[c.id]}')">
      <strong>${c.icon} ${c.name}</strong>
      <span>${PRODUCTS.filter(p => p.category === c.id).length} products →</span>
    </a>`).join('');

  // Tabs: deals first, then each category (vegetables + greens shown in full)
  const tabs = [{ id: 'deals', name: '🔥 Deals' }, ...CATEGORIES.map(c => ({ id: c.id, name: `${c.icon} ${c.name}` }))];
  let active = 'deals';
  $('#hsTabs').innerHTML = tabs.map(t => `<button class="hs-tab ${t.id === active ? 'active' : ''}" data-tab="${t.id}">${t.name}</button>`).join('');

  function card(p) {
    const inCart = readCart()[p.id];
    return `
      <article class="hs-card">
        <a class="hs-img" href="/shop#cat-${p.category}">
          <img src="${p.image}" alt="${esc(p.name)}" loading="lazy">
          ${p.badge ? `<span class="hs-badge ${p.was ? 'sale' : ''}">${esc(p.badge)}</span>` : ''}
        </a>
        <div class="hs-body">
          <div class="hs-name">${esc(p.name)}</div>
          ${p.local ? `<div class="hs-local">${esc(p.local)}</div>` : ''}
          <div class="hs-unit">${esc(p.unit)}</div>
          <div class="hs-price"><b class="${p.was ? 'sale' : ''}">${money(p.price)}</b>${p.was ? `<s>${money(p.was)}</s>` : ''}</div>
          <div class="hs-store">In-store ${money(p.store)}</div>
          <button class="hs-add ${inCart ? 'added' : ''}" data-add="${p.id}">${inCart ? `✓ ${inCart} in basket` : '＋ Add to basket'}</button>
        </div>
      </article>`;
  }
  function renderRail() {
    const list = active === 'deals' ? PRODUCTS.filter(p => p.was) : PRODUCTS.filter(p => p.category === active);
    $('#hsRail').innerHTML = list.map(card).join('');
    $('#hsRail').scrollLeft = 0;
    const cat = CATEGORIES.find(c => c.id === active);
    $('#hsShopCat').textContent = cat ? `Shop all ${cat.name}` : 'See all deals';
    $('#hsShopCat').href = cat ? `/shop#cat-${cat.id}` : '/shop#deals';
  }
  function renderCount() {
    const c = readCart();
    const n = Object.values(c).reduce((s, q) => s + q, 0);
    const total = Object.entries(c).reduce((s, [id, q]) => s + (byId[id] ? byId[id].price * q : 0), 0);
    document.querySelectorAll('.hs-cart-count').forEach(el => { el.textContent = n; });
    document.querySelectorAll('.hs-cart-label').forEach(el => { el.textContent = money(total); });
  }

  let toastTimer;
  function toast(html) {
    const t = $('#hsToast');
    t.innerHTML = html; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  document.addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]');
    if (tab) {
      active = tab.dataset.tab;
      document.querySelectorAll('.hs-tab').forEach(b => b.classList.toggle('active', b === tab));
      renderRail();
      return;
    }
    const add = e.target.closest('.hs-add[data-add]');
    if (add) {
      const c = readCart();
      c[add.dataset.add] = Math.min(99, (c[add.dataset.add] || 0) + 1);
      writeCart(c);
      add.classList.add('added');
      add.textContent = `✓ ${c[add.dataset.add]} in basket`;
      renderCount();
      toast(`Added <b>${esc(byId[add.dataset.add].name)}</b><a href="/shop?cart=open">View basket</a>`);
    }
  });
  $('#hsPrev').addEventListener('click', () => $('#hsRail').scrollBy({ left: -440, behavior: 'smooth' }));
  $('#hsNext').addEventListener('click', () => $('#hsRail').scrollBy({ left: 440, behavior: 'smooth' }));

  $('#hsTotalCount').textContent = PRODUCTS.length;
  renderRail();
  renderCount();
})();
