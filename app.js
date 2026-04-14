/* ================================================
   BAR BON COIN — app.js
   Sokodé, Togo
   Corrigé & optimisé
   ================================================ */
 
const PRODUCTS = [
  /* ── COCKTAILS ── */
  { id:1,  name:'Mojito Maison',               desc:'Rhum blanc, menthe fraîche, citron vert, eau gazeuse et sirop de canne.',              price:2500, cat:'cocktail', emoji:'🍹', img:'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&auto=format&fit=crop', badge:'Signature' },
  { id:2,  name:'Daïquiri Passion',            desc:'Rhum blanc, fruit de la passion, citron vert, sucre de canne. Frais et fruité.',       price:2800, cat:'cocktail', emoji:'🍸', img:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&auto=format&fit=crop', badge:'Exclusif' },
  { id:3,  name:'Whisky Sour',                 desc:'Whisky bourbon, citron, sucre, blanc d\'œuf. Un classique revisité.',                  price:3200, cat:'cocktail', emoji:'🥃', img:'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&auto=format&fit=crop', badge:'' },
  { id:4,  name:'Piña Colada',                 desc:'Rhum, lait de coco, jus d\'ananas frais. Voyage garanti.',                             price:2800, cat:'cocktail', emoji:'🥥', img:'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=400&auto=format&fit=crop', badge:'' },
  { id:5,  name:'Sex on the Beach',            desc:'Vodka, liqueur de pêche, jus d\'orange et jus de cranberry.',                          price:3000, cat:'cocktail', emoji:'🌅', img:'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&auto=format&fit=crop', badge:'' },
  { id:6,  name:'Tequila Sunrise',             desc:'Tequila, jus d\'orange, sirop de grenadine. Magnifique et savoureux.',                  price:2800, cat:'cocktail', emoji:'🌄', img:'https://images.unsplash.com/photo-1561053919-9e6a5d9e4b4b?w=400&auto=format&fit=crop', badge:'' },
  { id:7,  name:'Aperol Spritz',               desc:'Aperol, Prosecco, eau gazeuse et tranche d\'orange.',                                   price:3500, cat:'cocktail', emoji:'🍊', img:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&auto=format&fit=crop', badge:'Populaire' },
 
  /* ── BIÈRES ── */
  { id:8,  name:'Flag Bière (50cl)',            desc:'Bière togolaise Flag. La référence nationale, fraîche et légère.',                     price:800,  cat:'biere',    emoji:'🍺', img:'https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=400&auto=format&fit=crop', badge:'Locale' },
  { id:9,  name:'Pilsner (50cl)',               desc:'Bière Pilsner togolaise. Ambre, houblonnée, caractère affirmé.',                       price:900,  cat:'biere',    emoji:'🍻', img:'https://images.unsplash.com/photo-1600788886242-5c96aabe3757?w=400&auto=format&fit=crop', badge:'Locale' },
  { id:10, name:'Heineken (33cl)',              desc:'Bière internationale, blonde, légère et rafraîchissante.',                             price:1200, cat:'biere',    emoji:'🍺', img:'https://images.unsplash.com/photo-1574096079513-d8259312b785?w=400&auto=format&fit=crop', badge:'' },
  { id:11, name:'Guinness (50cl)',              desc:'Stout irlandaise, robe noire, onctuosité incomparable.',                               price:1500, cat:'biere',    emoji:'🖤', img:'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=400&auto=format&fit=crop', badge:'' },
  { id:12, name:'Bière Pression (pinte)',       desc:'Bière pression sélection du barman. Fraîche à souhait.',                              price:1200, cat:'biere',    emoji:'🍺', img:'https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=400&auto=format&fit=crop', badge:'Draft' },
 
  /* ── SOFTS & JUS ── */
  { id:13, name:'Jus de Bissap Maison',        desc:'Hibiscus infusé à froid, sucre artisanal, menthe. La boisson togolaise.',              price:500,  cat:'soft',     emoji:'🌺', img:'https://images.unsplash.com/photo-1576867757603-05b134ebc379?w=400&auto=format&fit=crop', badge:'Maison' },
  { id:14, name:'Jus de Gingembre',            desc:'Gingembre frais, citron vert, miel local. Tonifiant.',                                 price:600,  cat:'soft',     emoji:'🫚', img:'https://images.unsplash.com/photo-1476224203421-9ac39bcb3b28?w=400&auto=format&fit=crop', badge:'Naturel' },
  { id:15, name:'Jus de Tamarin',              desc:'Tamarin local, légèrement acidulé, très rafraîchissant.',                              price:500,  cat:'soft',     emoji:'🥤', img:'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&auto=format&fit=crop', badge:'' },
  { id:16, name:'Eau de Coco Fraîche',         desc:'Noix de coco locales, naturelle et hydratante.',                                       price:600,  cat:'soft',     emoji:'🥥', img:'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=400&auto=format&fit=crop', badge:'' },
  { id:17, name:'Coca-Cola / Fanta / Sprite',  desc:'Boissons gazeuses classiques servies bien fraîches.',                                  price:500,  cat:'soft',     emoji:'🧃', img:'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&auto=format&fit=crop', badge:'' },
  { id:18, name:'Eau Minérale (50cl)',          desc:'Eau minérale naturelle plate ou gazeuse.',                                             price:300,  cat:'soft',     emoji:'💧', img:'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&auto=format&fit=crop', badge:'' },
 
  /* ── PLATS ── */
  { id:19, name:'Foufou & Sauce Arachide',     desc:'Foufou pilé à la main, sauce arachide maison, bœuf et légumes du marché.',            price:2500, cat:'plat',     emoji:'🍛', img:'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&auto=format&fit=crop', badge:'N°1' },
  { id:20, name:'Riz au Gras',                 desc:'Riz jollof aux épices togolaises, poulet fermier, légumes de saison.',                 price:3000, cat:'plat',     emoji:'🥘', img:'https://images.unsplash.com/photo-1516685304081-68fae4f3e3b3?w=400&auto=format&fit=crop', badge:'Signature' },
  { id:21, name:'Poulet Braisé & Frites',      desc:'Poulet mariné aux épices, grillé au charbon. Frites maison croustillantes.',          price:4500, cat:'plat',     emoji:'🍗', img:'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&auto=format&fit=crop', badge:'Grillé' },
  { id:22, name:'Pâte au Mil & Sauce',         desc:'Pâte de farine de mil, sauce légumes verts, poulet ou bœuf au choix.',               price:2800, cat:'plat',     emoji:'🌾', img:'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&auto=format&fit=crop', badge:'' },
  { id:23, name:'Watchi & Sauce Tomate',       desc:'Maïs et haricots cuits ensemble, sauce tomate épicée, viande ou poisson.',            price:1800, cat:'plat',     emoji:'🌽', img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&auto=format&fit=crop', badge:'' },
 
  /* ── SNACKS ── */
  { id:24, name:'Brochettes de Bœuf (6)',      desc:'Brochettes marinées aux épices locales, grillées au charbon. Sauce piment maison.',   price:2000, cat:'snack',    emoji:'🍢', img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&auto=format&fit=crop', badge:'Grillé' },
  { id:25, name:'Alloco (Banane Plantain)',     desc:'Bananes plantains frites, croustillantes. Servies avec sauce piment.',               price:1000, cat:'snack',    emoji:'🍌', img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&auto=format&fit=crop', badge:'' },
  { id:26, name:'Arachides Grillées',          desc:'Cacahuètes grillées au sel, idéales pour accompagner votre boisson.',                price:500,  cat:'snack',    emoji:'🥜', img:'https://images.unsplash.com/photo-1573225342350-16731dd9bf83?w=400&auto=format&fit=crop', badge:'' },
  { id:27, name:'Omelette Maison',             desc:'Œufs frais, oignons, tomates, piment. Servie avec pain grillé.',                     price:1500, cat:'snack',    emoji:'🍳', img:'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&auto=format&fit=crop', badge:'' },
  { id:28, name:'Frites Maison (large)',       desc:'Pommes de terre fraîches, coupées et frites sur place. Sauce maison.',               price:1200, cat:'snack',    emoji:'🍟', img:'https://images.unsplash.com/photo-1576107232684-1279f8fd5e0c?w=400&auto=format&fit=crop', badge:'' },
];
 
const CAT_LABELS = {
  all:'Toute la carte',
  cocktail:'Cocktails',
  biere:'Bières',
  soft:'Softs & Jus',
  plat:'Plats',
  snack:'Snacks'
};
 
/* ── STATE ── */
let cart        = {};
let currentCat  = 'all';
let searchQuery = '';
 
/* ════════════════════════════════════════
   HERO SLIDESHOW
════════════════════════════════════════ */
let currentSlide  = 0;
let slideshowTimer = null;
const SLIDE_INTERVAL = 5000;
 
function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
 
  // Enlève "active" sur le slide courant
  slides[currentSlide].classList.remove('active');
  slides[currentSlide].classList.add('leaving');
  dots[currentSlide]?.classList.remove('active');
 
  // Transition
  const prev = currentSlide;
  setTimeout(() => { slides[prev].classList.remove('leaving'); }, 1200);
 
  currentSlide = (index + slides.length) % slides.length;
 
  slides[currentSlide].classList.add('active');
  dots[currentSlide]?.classList.add('active');
 
  // Relance le timer
  clearInterval(slideshowTimer);
  slideshowTimer = setInterval(nextSlide, SLIDE_INTERVAL);
}
 
function nextSlide() { goToSlide(currentSlide + 1); }
 
function initSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  slideshowTimer = setInterval(nextSlide, SLIDE_INTERVAL);
}
 
/* ════════════════════════════════════════
   RENDU PRODUITS
════════════════════════════════════════ */
function renderProducts() {
  const grid = document.getElementById('orderProductsGrid');
  if (!grid) return;
 
  const filtered = PRODUCTS.filter(p => {
    const matchCat    = currentCat === 'all' || p.cat === currentCat;
    const q           = searchQuery.toLowerCase();
    const matchSearch = !q
      || p.name.toLowerCase().includes(q)
      || p.desc.toLowerCase().includes(q)
      || CAT_LABELS[p.cat]?.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
 
  const titleEl = document.getElementById('orderSectionTitle');
  const countEl = document.getElementById('orderSectionCount');
  if (titleEl) titleEl.textContent = CAT_LABELS[currentCat] || 'Toute la carte';
  if (countEl) countEl.textContent = filtered.length + ' article' + (filtered.length !== 1 ? 's' : '');
 
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="order-no-results">
      <span class="order-no-results-icon">🔍</span>
      <p>Aucun résultat pour « <strong>${escapeHtml(searchQuery)}</strong> »</p>
      <p style="margin-top:.5rem;font-size:.8rem">Essayez un autre mot-clé ou catégorie.</p>
    </div>`;
    return;
  }
 
  grid.innerHTML = filtered.map(p => {
    const qty    = cart[p.id] || 0;
    const inCart = qty > 0;
    return `
    <div class="order-card ${inCart ? 'in-cart' : ''}" id="ocard-${p.id}" role="listitem">
      <div class="order-card-img-wrap">
        <img
          class="order-card-img"
          src="${p.img}"
          alt="${escapeHtml(p.name)}"
          loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
        />
        <div class="order-card-emoji-fallback" style="display:none">${p.emoji}</div>
        ${p.badge ? `<div class="order-card-badge">${escapeHtml(p.badge)}</div>` : ''}
        ${inCart ? `<div class="order-card-in-cart-dot" aria-hidden="true"></div>` : ''}
      </div>
      <div class="order-card-body">
        <div class="order-card-cat">${escapeHtml(CAT_LABELS[p.cat])}</div>
        <div class="order-card-name">${escapeHtml(p.name)}</div>
        <div class="order-card-desc">${escapeHtml(p.desc)}</div>
        <div class="order-card-footer">
          <div class="order-card-price">${p.price.toLocaleString('fr-FR')}&nbsp;<sup>FCFA</sup></div>
          <div class="order-qty-control" id="oqty-${p.id}">
            ${renderQtyControl(p.id, qty)}
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}
 
function renderQtyControl(id, qty) {
  if (qty > 0) {
    return `<button class="oqty-btn" onclick="orderChangeQty(${id},-1)" aria-label="Diminuer la quantité">−</button>
            <span class="oqty-val" aria-live="polite">${qty}</span>
            <button class="oqty-btn" onclick="orderChangeQty(${id},1)" aria-label="Augmenter la quantité">+</button>`;
  }
  return `<button class="oqty-btn add-first" onclick="orderChangeQty(${id},1)" aria-label="Ajouter au panier">+ Ajouter</button>`;
}
 
/* ════════════════════════════════════════
   RENDU PANIER
════════════════════════════════════════ */
function renderOrderCart() {
  const items    = Object.entries(cart).filter(([, q]) => q > 0);
  const total    = items.reduce((s, [id, q]) => s + (PRODUCTS.find(p => p.id == id)?.price || 0) * q, 0);
  const totalQty = items.reduce((s, [, q]) => s + q, 0);
 
  /* Badges */
  ['orderCartBadge', 'orderMobileBadge', 'navCartCount', 'drawerCartBadge'].forEach(elId => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = totalQty;
    el.style.display = totalQty > 0 ? 'inline-flex' : 'none';
  });
 
  /* Bouton nav panier */
  const navBtn = document.getElementById('navCartBtn');
  if (navBtn) navBtn.style.display = totalQty > 0 ? 'inline-flex' : 'none';
 
  /* Bouton flottant mobile */
  const floatBtn = document.getElementById('orderMobileCartBtn');
  if (floatBtn) {
    const show = totalQty > 0 && window.innerWidth <= 960;
    floatBtn.style.display = show ? 'flex' : 'none';
  }
 
  /* Totaux */
  const subtotalEl = document.getElementById('orderSubtotal');
  const totalEl    = document.getElementById('orderTotal');
  if (subtotalEl) subtotalEl.textContent = total.toLocaleString('fr-FR') + ' FCFA';
  if (totalEl)    totalEl.textContent    = total.toLocaleString('fr-FR') + ' FCFA';
 
  const itemsEl  = document.getElementById('orderCartItems');
  const footerEl = document.getElementById('orderCartFooter');
  if (!itemsEl) return;
 
  if (items.length === 0) {
    itemsEl.innerHTML = `<div class="ocart-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40" aria-hidden="true" style="opacity:.3"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 001.98 1.61h9.72a2 2 0 001.98-1.61L23 6H6"/></svg>
      <p>Votre panier est vide.<br/>Commencez à commander.</p>
    </div>`;
    if (footerEl) footerEl.style.display = 'none';
    return;
  }
 
  if (footerEl) footerEl.style.display = 'block';
  itemsEl.innerHTML = items.map(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id == id);
    if (!p) return '';
    return `<div class="ocart-item">
      <div class="ocart-item-emoji" aria-hidden="true">${p.emoji}</div>
      <div class="ocart-item-info">
        <div class="ocart-item-name">${escapeHtml(p.name)}</div>
        <div class="ocart-item-price">${(p.price * qty).toLocaleString('fr-FR')} FCFA</div>
      </div>
      <div class="ocart-item-qty">
        <button class="ocqty-btn" onclick="orderChangeQty(${p.id},-1)" aria-label="Diminuer">−</button>
        <span class="ocqty-val" aria-live="polite">${qty}</span>
        <button class="ocqty-btn" onclick="orderChangeQty(${p.id},1)" aria-label="Augmenter">+</button>
      </div>
    </div>`;
  }).join('');
}
 
/* ════════════════════════════════════════
   MODIFIER QUANTITÉ
════════════════════════════════════════ */
function orderChangeQty(id, delta) {
  const current = cart[id] || 0;
  const next    = Math.max(0, current + delta);
 
  if (next === 0) {
    delete cart[id];
  } else {
    cart[id] = next;
  }
 
  const qty    = cart[id] || 0;
  const cardEl = document.getElementById('ocard-' + id);
 
  if (cardEl) {
    cardEl.classList.toggle('in-cart', qty > 0);
 
    /* Point vert */
    let dot = cardEl.querySelector('.order-card-in-cart-dot');
    if (qty > 0 && !dot) {
      dot = document.createElement('div');
      dot.className = 'order-card-in-cart-dot';
      dot.setAttribute('aria-hidden', 'true');
      cardEl.querySelector('.order-card-img-wrap').appendChild(dot);
    } else if (qty === 0 && dot) {
      dot.remove();
    }
 
    /* Contrôle quantité */
    const qtyCtrl = document.getElementById('oqty-' + id);
    if (qtyCtrl) qtyCtrl.innerHTML = renderQtyControl(id, qty);
  }
 
  renderOrderCart();
 
  /* Toast ajout */
  if (delta > 0 && current === 0) {
    const p = PRODUCTS.find(x => x.id === id);
    if (p) showToast('✓ ' + p.name + ' ajouté');
  }
}
 
/* ════════════════════════════════════════
   FILTRES & RECHERCHE
════════════════════════════════════════ */
function selectOrderCat(cat, btn) {
  currentCat = cat;
  document.querySelectorAll('.ocat-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderProducts();
}
 
function filterOrderProducts() {
  searchQuery = (document.getElementById('orderSearchInput')?.value || '').trim();
  renderProducts();
}
 
/* ════════════════════════════════════════
   VIDER LE PANIER
════════════════════════════════════════ */
function orderClearCart() {
  if (!confirm('Vider le panier ?')) return;
  cart = {};
  renderProducts();
  renderOrderCart();
  showToast('🗑 Panier vidé');
}
 
/* ════════════════════════════════════════
   MODAL COMMANDE WHATSAPP
════════════════════════════════════════ */
function openOrderFormFromPanel() {
  if (Object.keys(cart).length === 0) {
    showToast('⚠ Votre panier est vide');
    return;
  }
  closeOrderMobileCart();
 
  const recap = document.getElementById('modalOrderRecap');
  const items = Object.entries(cart).filter(([, q]) => q > 0);
  const total = items.reduce((s, [id, q]) => s + (PRODUCTS.find(p => p.id == id)?.price || 0) * q, 0);
 
  let html = '<h4>Récapitulatif</h4>';
  items.forEach(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id == id);
    if (!p) return;
    html += `<div class="recap-item">
      <span style="font-size:1.1rem">${p.emoji}</span>
      <div style="flex:1;min-width:0">
        <span>${escapeHtml(p.name)} × ${qty}</span><br/>
        <span style="color:var(--accent)">${(p.price * qty).toLocaleString('fr-FR')} FCFA</span>
      </div>
    </div>`;
  });
  html += `<div class="recap-total">
    <span>Total</span>
    <span>${total.toLocaleString('fr-FR')} FCFA</span>
  </div>`;
 
  if (recap) recap.innerHTML = html;
 
  document.getElementById('orderModalOverlay')?.classList.add('open');
  document.getElementById('orderModal')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
 
function closeOrderForm() {
  document.getElementById('orderModalOverlay')?.classList.remove('open');
  document.getElementById('orderModal')?.classList.remove('open');
  document.body.style.overflow = '';
}
 
/* ════════════════════════════════════════
   VALIDER & ENVOYER WHATSAPP
════════════════════════════════════════ */
function validateAndOrder() {
  /* Réinitialiser les erreurs */
  document.querySelectorAll('.fi.error, .fselect.error').forEach(el => el.classList.remove('error'));
  document.querySelectorAll('.field-error').forEach(el => el.remove());
 
  const prenom   = (document.getElementById('o-prenom')?.value  || '').trim();
  const nom      = (document.getElementById('o-nom')?.value     || '').trim();
  const tel      = (document.getElementById('o-tel')?.value     || '').trim();
  const adresse  = (document.getElementById('o-adresse')?.value || '').trim();
  const paiement = document.getElementById('o-paiement')?.value || 'cash';
  const type     = document.getElementById('o-type')?.value     || 'livraison';
  const note     = (document.getElementById('o-note')?.value    || '').trim();
 
  let valid = true;
 
  function markError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('error');
    const span = document.createElement('span');
    span.className   = 'field-error';
    span.textContent = msg;
    el.parentNode.appendChild(span);
    valid = false;
    el.focus();
  }
 
  if (!prenom)   markError('o-prenom', 'Prénom requis');
  if (!nom)      markError('o-nom',    'Nom requis');
  if (!tel) {
    markError('o-tel', 'Téléphone requis');
  } else if (!/^[0-9\s+\-]{6,15}$/.test(tel)) {
    markError('o-tel', 'Numéro invalide (ex : 93 73 40 52)');
  }
  if (!adresse)  markError('o-adresse', 'Adresse requise');
 
  if (!valid) return;
 
  const items = Object.entries(cart).filter(([, q]) => q > 0);
  if (items.length === 0) { showToast('⚠ Panier vide'); return; }
 
  const total = items.reduce((s, [id, q]) => s + (PRODUCTS.find(p => p.id == id)?.price || 0) * q, 0);
 
  const typeLabels = { livraison:'Livraison domicile', surplace:'Sur place', emporter:'À emporter' };
  const paiLabels  = { cash:'Cash à la livraison', flooz:'Flooz (Togocel)', tmoney:'T-Money', surplace:'Sur place' };
 
  let msg = `🍻 *Commande – Bar Bon Coin (Sokodé)*\n\n`;
  msg += `👤 *Client :* ${prenom} ${nom}\n`;
  msg += `📞 *Tél :* ${tel}\n`;
  msg += `📍 *Adresse :* ${adresse}\n`;
  msg += `🚚 *Type :* ${typeLabels[type] || type}\n`;
  msg += `💳 *Paiement :* ${paiLabels[paiement] || paiement}\n`;
  if (note) msg += `📝 *Note :* ${note}\n`;
  msg += `\n━━━━━━━━━━━━━━━\n🛒 *Articles :*\n\n`;
 
  items.forEach(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id == id);
    if (!p) return;
    msg += `▸ ${p.emoji} ${p.name} × ${qty} — ${(p.price * qty).toLocaleString('fr-FR')} FCFA\n`;
  });
 
  msg += `\n━━━━━━━━━━━━━━━\n💰 *TOTAL : ${total.toLocaleString('fr-FR')} FCFA*\n\nMerci ! 🙏`;
 
  window.open('https://wa.me/22893734052?text=' + encodeURIComponent(msg), '_blank');
  closeOrderForm();
  cart = {};
  renderProducts();
  renderOrderCart();
  showToast('🎉 Commande envoyée !');
}
 
/* ════════════════════════════════════════
   PANIER MOBILE (PANNEAU LATÉRAL)
════════════════════════════════════════ */
function openOrderMobileCart() {
  const panel   = document.getElementById('orderCartPanel');
  const overlay = document.getElementById('orderCartOverlay');
  const closeBtn = document.getElementById('orderCartCloseBtn');
 
  if (panel)    panel.classList.add('mobile-open');
  if (overlay)  { overlay.style.display = 'block'; overlay.style.pointerEvents = 'all'; setTimeout(() => overlay.classList.add('open'), 10); }
  if (closeBtn) closeBtn.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}
 
function closeOrderMobileCart() {
  const panel   = document.getElementById('orderCartPanel');
  const overlay = document.getElementById('orderCartOverlay');
  const closeBtn = document.getElementById('orderCartCloseBtn');
 
  if (panel)    panel.classList.remove('mobile-open');
  if (overlay)  { overlay.classList.remove('open'); overlay.style.pointerEvents = 'none'; setTimeout(() => overlay.style.display = 'none', 300); }
  if (closeBtn) closeBtn.style.display = 'none';
  document.body.style.overflow = '';
}
 
/* ════════════════════════════════════════
   RÉSERVATION WHATSAPP
════════════════════════════════════════ */
function sendResa() {
  const tel    = (document.getElementById('r-tel')?.value  || '').trim();
  const date   = (document.getElementById('r-date')?.value || '').trim();
  const prenom = (document.getElementById('r-prenom')?.value || '').trim();
  const nom    = (document.getElementById('r-nom')?.value   || '').trim();
  const heure  = document.getElementById('r-heure')?.value  || '20:00';
  const pers   = document.getElementById('r-pers')?.value   || '2';
  const note   = (document.getElementById('r-note')?.value  || '').trim();
 
  if (!tel)  { showToast('⚠ Téléphone requis'); document.getElementById('r-tel')?.focus(); return; }
  if (!date) { showToast('⚠ Date requise');      document.getElementById('r-date')?.focus(); return; }
 
  /* Formatage date lisible */
  let dateFormatee = date;
  try {
    dateFormatee = new Date(date + 'T00:00:00').toLocaleDateString('fr-FR', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  } catch(e) { /* keep raw */ }
 
  let msg = `🍻 *Réservation – Bar Bon Coin*\n\n`;
  if (prenom || nom) msg += `👤 *Nom :* ${prenom} ${nom}\n`;
  msg += `📞 *Tél :* ${tel}\n`;
  msg += `📅 *Date :* ${dateFormatee} à ${heure}\n`;
  msg += `👥 *Personnes :* ${pers}\n`;
  msg += `📝 *Note :* ${note || 'Aucune'}`;
 
  window.open('https://wa.me/22893734052?text=' + encodeURIComponent(msg), '_blank');
  showToast('✓ Demande de réservation envoyée !');
}
 
/* ════════════════════════════════════════
   NAVIGATION MOBILE (DRAWER)
════════════════════════════════════════ */
function setMenuState(open) {
  const drawer  = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const burger  = document.getElementById('hamburger');
 
  drawer?.classList.toggle('active', open);
  overlay?.classList.toggle('active', open);
  burger?.classList.toggle('open', open);
  burger?.setAttribute('aria-expanded', String(open));
  burger?.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  document.body.style.overflow = open ? 'hidden' : '';
}
 
function toggleMenu() {
  setMenuState(!document.getElementById('mobileDrawer')?.classList.contains('active'));
}
function closeMenu() { setMenuState(false); }
 
/* ════════════════════════════════════════
   TOAST NOTIFICATIONS
════════════════════════════════════════ */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}
 
/* ════════════════════════════════════════
   UTILITAIRE — Échapper le HTML
════════════════════════════════════════ */
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
 
/* ════════════════════════════════════════
   ÉVÉNEMENTS GLOBAUX
════════════════════════════════════════ */
 
/* Scroll — nav sticky */
window.addEventListener('scroll', () => {
  document.getElementById('mainNav')?.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });
 
/* Resize */
window.addEventListener('resize', () => {
  if (window.innerWidth > 860) closeMenu();
  if (window.innerWidth > 960) closeOrderMobileCart();
  renderOrderCart();
}, { passive: true });
 
/* Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMenu();
    closeOrderForm();
    closeOrderMobileCart();
  }
});
 
/* ════════════════════════════════════════
   ANIMATIONS INTERSECTION OBSERVER
════════════════════════════════════════ */
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
 
/* ════════════════════════════════════════
   INITIALISATION
════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  /* Produits & panier */
  renderProducts();
  renderOrderCart();
 
  /* Slideshow hero */
  initSlideshow();
 
  /* Animations fade-up */
  document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));
 
  /* Date min réservation = aujourd'hui */
  const rDateEl = document.getElementById('r-date');
  if (rDateEl) {
    const today = new Date().toISOString().split('T')[0];
    rDateEl.min   = today;
    rDateEl.value = today;
  }
 
  /* Empêcher la soumission du panier si vide au clic mobile */
  document.getElementById('orderMobileCartBtn')?.addEventListener('click', () => {
    if (Object.keys(cart).length === 0) {
      showToast('⚠ Panier vide — ajoutez des articles');
    }
  });
});