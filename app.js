/* ════════════════════════════════════════════
   SAVEURS D'AFRIQUE – Chez Maman Sani, Sokodé
   app.js – Version finale corrigée
   ════════════════════════════════════════════ */
 
/* ══════════════════════════════════════════
   CATALOGUE PRODUITS
   ══════════════════════════════════════════ */
const PRODUCTS = [
  { id: 1,  name: 'Foufou & Sauce Arachide',      desc: 'Foufou de manioc pilé à la main, sauce arachide maison avec bœuf, épinards et épices du terroir togolais.',    price: 2500, cat: 'plat',     emoji: '🍛', img: 'images/Foufou.webp',                  badge: '⭐ N°1 Sokodé' },
  { id: 2,  name: 'Riz au Gras de Maman Sani',    desc: 'Riz jollof cuit lentement dans une sauce tomate aux épices du Togo, poulet fermier, légumes de saison.',        price: 3000, cat: 'plat',     emoji: '🥘', img: 'images/Riz-au-Gras.webp',             badge: '🔥 Signature' },
  { id: 3,  name: 'Poulet Yassa Togolais',         desc: 'Poulet fermier mariné à la moutarde et citron vert, oignons caramélisés, servi avec riz parfumé.',              price: 4000, cat: 'plat',     emoji: '🍖', img: 'images/riz oulet yassa.jpg',          badge: '🔥 Togo' },
  { id: 4,  name: 'Pâte au Mil & Sauce Légumes',  desc: 'Pâte de farine de mil locale, sauce de légumes verts (gboma dessi), avec poulet ou bœuf selon disponibilité.',  price: 2800, cat: 'plat',     emoji: '🌾', img: 'images/Pate-au-Mil.webp',             badge: '🌾 Terroir' },
  { id: 5,  name: 'Watchi & Sauce',               desc: "Bouillie de maïs accompagnée d'une sauce aux légumes et à la viande. Un plat traditionnel réconfortant.",       price: 1500, cat: 'plat',     emoji: '🌽', img: 'images/tww.jpg',                      badge: '🌽 Togo' },
  { id: 6,  name: 'Attiéké Poisson',              desc: 'Semoule de manioc fermentée accompagnée de poisson frais grillé, oignons et sauce pimentée.',                   price: 2800, cat: 'plat',     emoji: '🐟', img: 'images/Attieke.webp',                 badge: '🍚 Afrique' },
  { id: 7,  name: 'Hamburger Maison',             desc: 'Steak haché frais, cheddar fondu, laitue croquante, tomate et oignons. Servi avec frites dorées et sauce.',      price: 3500, cat: 'fastfood', emoji: '🍔', img: 'images/Hamburger.webp',               badge: '🍔 Américain' },
  { id: 8,  name: 'Chawarma Poulet Sokodé',       desc: 'Brochettes de poulet marinées aux épices togolaises, grillées au charbon. Frites maison et sauce piment.',       price: 3500, cat: 'fastfood', emoji: '🥙', img: 'images/Chawarma-Poulet.webp',         badge: '🥩 Grillades' },
  { id: 9,  name: 'Spaghetti au Gras',            desc: 'Pâtes dans une sauce tomate épicée à la togolaise, avec poulet et légumes frais.',                               price: 3200, cat: 'fastfood', emoji: '🍝', img: 'images/spageti gras.jpg',             badge: '🍝 Fusion' },
  { id: 10, name: 'Spaghetti Bolognaise',         desc: 'Pâtes avec sauce bolognaise maison, bœuf haché frais, tomates et herbes aromatiques.',                           price: 3800, cat: 'fastfood', emoji: '🍜', img: 'images/Spaghetti-Bolognaise.jpg',     badge: '⭐ Favori' },
  { id: 11, name: 'Couscous Royal',               desc: 'Couscous de semoule fine, légumes variés, merguez et poulet. Un voyage culinaire vers la Méditerranée.',         price: 4200, cat: 'fastfood', emoji: '🍲', img: 'images/Couscous.webp',                badge: '🌍 Méditerranée' },
  { id: 12, name: 'Riz Blanc Parfumé',            desc: 'Riz basmati au curcuma et cardamome, cuit à la vapeur. Accompagnement idéal pour vos plats principaux.',         price: 800,  cat: 'fastfood', emoji: '🍚', img: 'images/Riz Blanc Parfumé.jpg',        badge: '' },
  { id: 13, name: 'Jus de Bissap Maison',         desc: "Fleurs d'hibiscus infusées à froid, sucre artisanal et menthe fraîche. La boisson incontournable du Togo.",     price: 500,  cat: 'boisson',  emoji: '🌺', img: 'images/Bissap.jpg',                   badge: '🌺 Maison' },
  { id: 14, name: 'Jus de Gingembre Frais',       desc: 'Gingembre frais pilé, citron vert, miel artisanal du Togo. Tonifiant et désaltérant, 100% naturel.',            price: 700,  cat: 'boisson',  emoji: '🫚', img: 'images/Gingembre.jpg',                badge: '🫚 Épicé' },
  { id: 15, name: 'Jus de Tamarin',               desc: 'Tamarin local délayé et sucré, légèrement acidulé et très rafraîchissant sous la chaleur de Sokodé.',           price: 500,  cat: 'boisson',  emoji: '🥤', img: 'images/Tamarin.jpg',                  badge: '🥤 Frais' },
  { id: 16, name: 'Eau de Coco Fraîche',          desc: 'Eau de coco fraîche directement extraite des noix de coco locales. Naturelle, hydratante et énergétique.',      price: 600,  cat: 'boisson',  emoji: '🥥', img: 'images/Eau-Coco.jpg',                 badge: '🥥 Naturel' },
  { id: 17, name: 'Bière Locale (Flag, Pilsner)', desc: 'Bières togolaises brassées localement : Flag ou Pilsner. Fraîches et désaltérantes.',                            price: 800,  cat: 'boisson',  emoji: '🍺', img: 'images/Biere-Locale.jpg',             badge: '🍺 Locale' },
  { id: 18, name: 'Coca-Cola / Sprite / Fanta',   desc: 'Boissons gazeuses internationales : Coca-Cola, Sprite, Fanta. Servies bien fraîches.',                          price: 500,  cat: 'boisson',  emoji: '🥃', img: 'images/Coca-Cola.jpg',                badge: '🥤 Classique' },
  { id: 19, name: 'Eau Minérale (Cristal)',        desc: 'Eau minérale naturelle Cristal, plate ou gazeuse. Provenant des sources togolaises.',                            price: 300,  cat: 'boisson',  emoji: '💧', img: 'images/Eau Minérale.jpg',             badge: '💧 Pure' },
  { id: 20, name: 'Sodabi (Alcool de Palme)',      desc: 'Boisson traditionnelle togolaise distillée à partir du vin de palme. Servie en petite dose. 40% vol.',          price: 500,  cat: 'boisson',  emoji: '🇹🇬', img: 'images/Sodabi (Alcool de Palme).jpg', badge: '🇹🇬 Tradition' },
  { id: 21, name: 'Banane Planteur',              desc: 'Cocktail traditionnel togolais à base de banane plantain mûre, lait concentré et épices locales.',               price: 800,  cat: 'boisson',  emoji: '🍌', img: 'images/Banane-Planteur.jpg',          badge: '🍌 Local' },
  { id: 22, name: 'Beignets de Mil au Miel',      desc: "Beignets dorés de farine de mil, nappés de miel d'abeilles local de la région centrale du Togo.",               price: 800,  cat: 'dessert',  emoji: '🍯', img: 'images/Beignets-Mil.jpg',             badge: '🍯 Maison' },
  { id: 23, name: 'Assiette de Fruits Tropicaux', desc: 'Ananas, mangue, papaye et pastèque fraîchement coupés, issus des marchés de Sokodé.',                           price: 1000, cat: 'dessert',  emoji: '🍍', img: 'images/Fruits-Tropicaux.jpg',         badge: '🍍 Frais' },
  { id: 24, name: 'Délice Coco Togolais',         desc: 'Douceur à la noix de coco râpée, sucre brun de canne et vanille naturelle. Préparée chaque matin.',             price: 1000, cat: 'dessert',  emoji: '🥥', img: 'images/Delice-Coco.jpg',              badge: '🥥 Togo' },
];
 
const CAT_LABELS = {
  all:      'Tous les plats',
  plat:     'Plats locaux',
  fastfood: 'Fast-food',
  boisson:  'Boissons',
  dessert:  'Desserts',
};
 
/* ══════════════════════════════════════════
   ÉTAT GLOBAL
   ══════════════════════════════════════════ */
let cart        = {};
let currentCat  = 'all';
let searchQuery = '';
 
/* ══════════════════════════════════════════
   RENDU GRILLE PRODUITS
   ══════════════════════════════════════════ */
function renderProducts() {
  const grid = document.getElementById('orderProductsGrid');
  if (!grid) return;
 
  const filtered = PRODUCTS.filter(p => {
    const matchCat    = currentCat === 'all' || p.cat === currentCat;
    const q           = searchQuery.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
 
  const titleEl = document.getElementById('orderSectionTitle');
  const countEl = document.getElementById('orderSectionCount');
  if (titleEl) titleEl.textContent = CAT_LABELS[currentCat] || 'Tous les plats';
  if (countEl) countEl.textContent = filtered.length + ' plat' + (filtered.length !== 1 ? 's' : '');
 
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="order-no-results">
        <span class="order-no-results-icon">🔍</span>
        <p>Aucun résultat pour « <strong>${searchQuery}</strong> »</p>
      </div>`;
    return;
  }
 
  grid.innerHTML = filtered.map(p => {
    const qty    = cart[p.id] || 0;
    const inCart = qty > 0;
    return `
    <div class="order-card ${inCart ? 'in-cart' : ''}" id="ocard-${p.id}">
      <div class="order-card-img-wrap">
        <img class="order-card-img"
             src="${p.img}"
             alt="${p.name}"
             loading="lazy"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
        <div class="order-card-emoji-fallback" style="display:none">${p.emoji}</div>
        ${p.badge ? `<div class="order-card-badge">${p.badge}</div>` : ''}
        ${inCart ? `<div class="order-card-in-cart-dot"></div>` : ''}
      </div>
      <div class="order-card-body">
        <div class="order-card-cat">${CAT_LABELS[p.cat]}</div>
        <div class="order-card-name">${p.name}</div>
        <div class="order-card-desc">${p.desc}</div>
        <div class="order-card-footer">
          <div class="order-card-price">${p.price.toLocaleString('fr-FR')} <sup>FCFA</sup></div>
          <div class="order-qty-control" id="oqty-${p.id}">
            ${inCart
              ? `<button class="oqty-btn" onclick="orderChangeQty(${p.id},-1)" aria-label="Diminuer">−</button>
                 <span class="oqty-val">${qty}</span>
                 <button class="oqty-btn" onclick="orderChangeQty(${p.id},1)" aria-label="Augmenter">+</button>`
              : `<button class="oqty-btn add-first" onclick="orderChangeQty(${p.id},1)">+ Ajouter</button>`
            }
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}
 
/* ══════════════════════════════════════════
   RENDU PANIER — MET À JOUR TOUS LES BADGES
   (nav desktop, drawer mobile, bouton flottant)
   ══════════════════════════════════════════ */
function renderOrderCart() {
  const items    = Object.entries(cart).filter(([, q]) => q > 0);
  const total    = items.reduce((s, [id, q]) => s + (PRODUCTS.find(p => p.id == id)?.price || 0) * q, 0);
  const totalQty = items.reduce((s, [, q]) => s + q, 0);
 
  /* ── Tous les badges quantité ── */
  const badgeIds = ['orderCartBadge', 'orderMobileBadge', 'navCartCount', 'drawerCartBadge'];
  badgeIds.forEach(elId => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent   = totalQty;
    el.style.display = totalQty > 0 ? 'inline-flex' : 'none';
  });
 
  /* ── Bouton panier dans la NAV (desktop) ── */
  const navCartBtn = document.getElementById('navCartBtn');
  if (navCartBtn) {
    navCartBtn.style.display = totalQty > 0 ? 'inline-flex' : 'none';
  }
 
  /* ── Bouton flottant mobile ── */
  const floatBtn = document.getElementById('orderMobileCartBtn');
  if (floatBtn) {
    const shouldShow = totalQty > 0 && window.innerWidth <= 960;
    floatBtn.style.display = shouldShow ? 'flex' : 'none';
    const floatTotal = floatBtn.querySelector('.ofloat-total');
    if (floatTotal) floatTotal.textContent = total.toLocaleString('fr-FR') + ' FCFA';
  }
 
  /* ── Totaux dans le panneau ── */
  const subtotalEl = document.getElementById('orderSubtotal');
  const totalEl    = document.getElementById('orderTotal');
  if (subtotalEl) subtotalEl.textContent = total.toLocaleString('fr-FR') + ' FCFA';
  if (totalEl)    totalEl.textContent    = total.toLocaleString('fr-FR') + ' FCFA';
 
  const itemsEl  = document.getElementById('orderCartItems');
  const footerEl = document.getElementById('orderCartFooter');
  if (!itemsEl) return;
 
  if (items.length === 0) {
    itemsEl.innerHTML = `
      <div class="ocart-empty">
        <div class="ocart-empty-icon">🛒</div>
        <p>Votre panier est vide.<br/>Ajoutez des plats pour commencer.</p>
      </div>`;
    if (footerEl) footerEl.style.display = 'none';
    return;
  }
 
  if (footerEl) footerEl.style.display = 'block';
  itemsEl.innerHTML = items.map(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id == id);
    if (!p) return '';
    return `
    <div class="ocart-item">
      <div class="ocart-item-emoji">${p.emoji}</div>
      <div class="ocart-item-info">
        <div class="ocart-item-name">${p.name}</div>
        <div class="ocart-item-price">${(p.price * qty).toLocaleString('fr-FR')} FCFA</div>
      </div>
      <div class="ocart-item-qty">
        <button class="ocqty-btn" onclick="orderChangeQty(${p.id},-1)" aria-label="Diminuer">−</button>
        <span class="ocqty-val">${qty}</span>
        <button class="ocqty-btn" onclick="orderChangeQty(${p.id},1)" aria-label="Augmenter">+</button>
      </div>
    </div>`;
  }).join('');
}
 
/* ══════════════════════════════════════════
   MODIFIER QUANTITÉ
   ══════════════════════════════════════════ */
function orderChangeQty(id, delta) {
  const current = cart[id] || 0;
  const next    = Math.max(0, current + delta);
  if (next === 0) delete cart[id];
  else cart[id] = next;
 
  const qty    = cart[id] || 0;
  const cardEl = document.getElementById('ocard-' + id);
 
  if (cardEl) {
    cardEl.classList.toggle('in-cart', qty > 0);
 
    let dot = cardEl.querySelector('.order-card-in-cart-dot');
    if (qty > 0 && !dot) {
      dot = document.createElement('div');
      dot.className = 'order-card-in-cart-dot';
      cardEl.querySelector('.order-card-img-wrap').appendChild(dot);
    } else if (qty === 0 && dot) {
      dot.remove();
    }
 
    const qtyCtrl = document.getElementById('oqty-' + id);
    if (qtyCtrl) {
      qtyCtrl.innerHTML = qty > 0
        ? `<button class="oqty-btn" onclick="orderChangeQty(${id},-1)" aria-label="Diminuer">−</button>
           <span class="oqty-val">${qty}</span>
           <button class="oqty-btn" onclick="orderChangeQty(${id},1)" aria-label="Augmenter">+</button>`
        : `<button class="oqty-btn add-first" onclick="orderChangeQty(${id},1)">+ Ajouter</button>`;
    }
  }
 
  renderOrderCart();
 
  if (delta > 0 && current === 0) {
    const p = PRODUCTS.find(x => x.id === id);
    if (p) showToast('✅ ' + p.name + ' ajouté au panier !');
  }
}
 
/* ══════════════════════════════════════════
   FILTRES
   ══════════════════════════════════════════ */
function selectOrderCat(cat, btn) {
  currentCat = cat;
  document.querySelectorAll('.ocat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}
 
function filterOrderProducts() {
  searchQuery = (document.getElementById('orderSearchInput')?.value || '').trim();
  renderProducts();
}
 
/* ══════════════════════════════════════════
   VIDER LE PANIER
   ══════════════════════════════════════════ */
function orderClearCart() {
  if (!confirm('Vider le panier ?')) return;
  cart = {};
  renderProducts();
  renderOrderCart();
}
 
/* ══════════════════════════════════════════
   MODAL WHATSAPP
   ══════════════════════════════════════════ */
function openOrderFormFromPanel() {
  if (Object.keys(cart).length === 0) {
    showToast('⚠️ Votre panier est vide !');
    return;
  }
  closeOrderMobileCart();
 
  const recap = document.getElementById('modalOrderRecap');
  const items = Object.entries(cart).filter(([, q]) => q > 0);
  const total = items.reduce((s, [id, q]) => s + (PRODUCTS.find(p => p.id == id)?.price || 0) * q, 0);
 
  let html = '<h4>🛒 Récapitulatif de votre commande</h4>';
  items.forEach(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id == id);
    if (!p) return;
    html += `<div class="recap-item">
      <span style="font-size:1.2rem">${p.emoji}</span>
      <div>
        <span>${p.name} × ${qty}</span><br/>
        <span style="color:var(--gold)">${(p.price * qty).toLocaleString('fr-FR')} FCFA</span>
      </div>
    </div>`;
  });
  html += `<div class="recap-total">
    <span>Total à payer</span>
    <span>${total.toLocaleString('fr-FR')} FCFA</span>
  </div>`;
  if (recap) recap.innerHTML = html;
 
  document.getElementById('orderModalOverlay')?.classList.add('open');
  document.getElementById('orderModal')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
 
function openOrderForm() { openOrderFormFromPanel(); }
 
function closeOrderForm() {
  document.getElementById('orderModalOverlay')?.classList.remove('open');
  document.getElementById('orderModal')?.classList.remove('open');
  document.body.style.overflow = '';
}
 
/* ══════════════════════════════════════════
   VALIDER + ENVOYER WHATSAPP
   ══════════════════════════════════════════ */
function validateAndOrder() {
  document.querySelectorAll('.fi.error, .fselect.error, .fta.error')
    .forEach(el => el.classList.remove('error'));
  document.querySelectorAll('.field-error')
    .forEach(el => el.remove());
 
  const prenom   = (document.getElementById('o-prenom')?.value   || '').trim();
  const nom      = (document.getElementById('o-nom')?.value      || '').trim();
  const tel      = (document.getElementById('o-tel')?.value      || '').trim();
  const adresse  = (document.getElementById('o-adresse')?.value  || '').trim();
  const paiement = document.getElementById('o-paiement')?.value  || 'cash';
  const type     = document.getElementById('o-type')?.value      || 'livraison';
  const note     = (document.getElementById('o-note')?.value     || '').trim();
 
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
  }
 
  if (!prenom)  markError('o-prenom', 'Le prénom est requis');
  if (!nom)     markError('o-nom',    'Le nom est requis');
  if (!tel)     markError('o-tel',    'Le téléphone est requis');
  else if (!/^[0-9\s+\-]{6,15}$/.test(tel)) markError('o-tel', 'Numéro invalide');
  if (!adresse) markError('o-adresse', "L'adresse est requise");
 
  if (!valid) return;
 
  const items = Object.entries(cart).filter(([, q]) => q > 0);
  if (items.length === 0) { alert('⚠️ Votre panier est vide !'); return; }
 
  const total = items.reduce((s, [id, q]) => s + (PRODUCTS.find(p => p.id == id)?.price || 0) * q, 0);
 
  const typeLabels = { livraison: 'Livraison à domicile', surplace: 'Sur place', emporter: 'À emporter' };
  const paiLabels  = { cash: 'Cash à la livraison', flooz: 'Flooz (Togocel)', tmoney: 'T-Money', surplace: 'Paiement sur place' };
 
  let msg = `🍽️ *Commande – Chez Maman Sani (Sokodé)*\n\n`;
  msg += `👤 *Client :* ${prenom} ${nom}\n`;
  msg += `📞 *Téléphone :* ${tel}\n`;
  msg += `📍 *Adresse :* ${adresse}\n`;
  msg += `🚚 *Type :* ${typeLabels[type] || type}\n`;
  msg += `💳 *Paiement :* ${paiLabels[paiement] || paiement}\n`;
  if (note) msg += `📝 *Note :* ${note}\n`;
  msg += `\n━━━━━━━━━━━━━━━━━\n`;
  msg += `🛒 *Articles commandés :*\n\n`;
  items.forEach(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id == id);
    if (!p) return;
    msg += `▸ ${p.emoji} ${p.name} × ${qty} — ${(p.price * qty).toLocaleString('fr-FR')} FCFA\n`;
  });
  msg += `\n━━━━━━━━━━━━━━━━━\n`;
  msg += `💰 *TOTAL : ${total.toLocaleString('fr-FR')} FCFA*\n\n`;
  msg += `Merci de confirmer ma commande ! 🙏`;
 
  window.open('https://wa.me/22893734052?text=' + encodeURIComponent(msg), '_blank');
 
  closeOrderForm();
  cart = {};
  renderProducts();
  renderOrderCart();
  showToast('Commande envoyée avec succès ! ✅');
}
 
/* ══════════════════════════════════════════
   PANNEAU PANIER MOBILE — OPEN / CLOSE
   ══════════════════════════════════════════ */
function openOrderMobileCart() {
  const panel    = document.getElementById('orderCartPanel');
  const overlay  = document.getElementById('orderCartOverlay');
  const closeBtn = document.getElementById('orderCartCloseBtn');
  if (panel)   { panel.classList.add('mobile-open'); }
  if (overlay) {
    overlay.style.display = 'block';
    overlay.style.pointerEvents = 'all';
    setTimeout(() => overlay.classList.add('open'), 10);
  }
  if (closeBtn) closeBtn.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}
 
function closeOrderMobileCart() {
  const panel    = document.getElementById('orderCartPanel');
  const overlay  = document.getElementById('orderCartOverlay');
  const closeBtn = document.getElementById('orderCartCloseBtn');
  if (panel)   panel.classList.remove('mobile-open');
  if (overlay) {
    overlay.classList.remove('open');
    overlay.style.pointerEvents = 'none';
    setTimeout(() => { overlay.style.display = 'none'; }, 300);
  }
  if (closeBtn) closeBtn.style.display = 'none';
  document.body.style.overflow = '';
}
 
/* ══════════════════════════════════════════
   RÉSERVATION VIA WHATSAPP
   ══════════════════════════════════════════ */
function sendResa() {
  const tel  = (document.getElementById('r-tel')?.value  || '').trim();
  const date = (document.getElementById('r-date')?.value || '').trim();
 
  if (!tel)  { alert('⚠️ Veuillez renseigner votre numéro de téléphone.'); document.getElementById('r-tel')?.focus();  return; }
  if (!date) { alert('⚠️ Veuillez choisir une date de réservation.');       document.getElementById('r-date')?.focus(); return; }
  if (!/^[0-9\s+\-]{6,15}$/.test(tel)) { alert('⚠️ Numéro de téléphone invalide.'); return; }
 
  const prenom = (document.getElementById('r-prenom')?.value || '').trim();
  const nom    = (document.getElementById('r-nom')?.value    || '').trim();
  const heure  = document.getElementById('r-heure')?.value   || '12:00';
  const pers   = document.getElementById('r-pers')?.value    || '2';
  const note   = (document.getElementById('r-note')?.value   || '').trim();
 
  let msg = `🍽️ *Réservation – Chez Maman Sani (Sokodé)*\n\n`;
  msg += `👤 *Nom :* ${prenom} ${nom}\n`;
  msg += `📞 *Tél :* ${tel}\n`;
  msg += `📅 *Date :* ${date} à ${heure}\n`;
  msg += `👥 *Personnes :* ${pers}\n`;
  msg += `📝 *Note :* ${note || 'Aucune'}`;
 
  window.open('https://wa.me/22893734052?text=' + encodeURIComponent(msg), '_blank');
}
 
/* ══════════════════════════════════════════
   NAVIGATION MOBILE
   ══════════════════════════════════════════ */
function setMenuState(open) {
  const drawer  = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const burger  = document.getElementById('hamburger');
  drawer?.classList.toggle('active', open);
  overlay?.classList.toggle('active', open);
  burger?.classList.toggle('open', open);
  burger?.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}
function toggleMenu() {
  setMenuState(!document.getElementById('mobileDrawer')?.classList.contains('active'));
}
function closeMenu() { setMenuState(false); }
 
/* ══════════════════════════════════════════
   TOAST NOTIFICATION
   ══════════════════════════════════════════ */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2600);
}
 
/* ══════════════════════════════════════════
   CARROUSEL HERO
   ══════════════════════════════════════════ */
let currentSlide     = 0;
let carouselInterval = null;
const CAROUSEL_DELAY = 2500;
 
function updateCarousel() {
  const imgs = document.querySelectorAll('.carousel-img');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!imgs.length) return;
  imgs.forEach(img => img.classList.remove('active'));
  dots.forEach(dot => { dot.classList.remove('active'); dot.setAttribute('aria-selected', 'false'); });
  imgs[currentSlide].classList.add('active');
  if (dots[currentSlide]) {
    dots[currentSlide].classList.add('active');
    dots[currentSlide].setAttribute('aria-selected', 'true');
  }
}
 
function nextSlide() {
  const total = document.querySelectorAll('.carousel-img').length;
  if (!total) return;
  currentSlide = (currentSlide + 1) % total;
  updateCarousel();
}
 
function goToSlide(n) {
  currentSlide = n;
  updateCarousel();
  clearInterval(carouselInterval);
  carouselInterval = setInterval(nextSlide, CAROUSEL_DELAY);
}
 
/* ══════════════════════════════════════════
   ANIMATIONS SCROLL (fade-up)
   ══════════════════════════════════════════ */
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
 
/* ══════════════════════════════════════════
   SCROLL → nav scrolled
   ══════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  document.getElementById('mainNav')?.classList.toggle('scrolled', window.scrollY > 30);
});
 
/* ══════════════════════════════════════════
   RESIZE
   ══════════════════════════════════════════ */
window.addEventListener('resize', () => {
  if (window.innerWidth > 860) { closeMenu(); }
  if (window.innerWidth > 960) { closeOrderMobileCart(); }
  renderOrderCart(); /* recalcule l'affichage du bouton flottant */
});
 
/* ══════════════════════════════════════════
   TOUCHE ÉCHAP
   ══════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMenu();
    closeOrderForm();
    closeOrderMobileCart();
  }
});
 
/* ══════════════════════════════════════════
   INITIALISATION
   ══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
 
  /* Carrousel */
  const imgs = document.querySelectorAll('.carousel-img');
  if (imgs.length > 0) {
    updateCarousel();
    carouselInterval = setInterval(nextSlide, CAROUSEL_DELAY);
  }
 
  /* Date réservation : min = aujourd'hui */
  const rDateEl = document.getElementById('r-date');
  if (rDateEl) {
    const today   = new Date().toISOString().split('T')[0];
    rDateEl.min   = today;
    rDateEl.value = today;
  }
 
  /* Init interface de commande */
  renderProducts();
  renderOrderCart();
 
  /* Animations fade-up */
  document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));
});/* ── BOTTOM NAV : activation d'onglet ── */
function bnavActivate(id) {
  document.querySelectorAll('.bnav-item').forEach(el => el.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}
 
/* ── BOTTOM NAV : suivi scroll automatique ── */
(function() {
  const sections = [
    { id: 'menu',        nav: 'bnav-menu' },
    { id: 'galerie',     nav: 'bnav-menu' },
    { id: 'reservation', nav: 'bnav-resa' },
    { id: 'contact',     nav: 'bnav-contact' },
  ];
 
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + window.innerHeight / 2;
    let active = 'bnav-home';
    sections.forEach(({ id, nav }) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top + window.scrollY <= scrollY) {
        active = nav;
      }
    });
    document.querySelectorAll('.bnav-item').forEach(el => el.classList.remove('active'));
    const activeEl = document.getElementById(active);
    if (activeEl) activeEl.classList.add('active');
  }, { passive: true });
})();
 
/* ── MISE À JOUR DES BADGES + MINI-BARRE PANIER ── */
const _origRenderOrderCart = renderOrderCart;
renderOrderCart = function() {
  _origRenderOrderCart();
  updateMobileBadges();
};
 
function updateMobileBadges() {
  const items    = Object.entries(cart).filter(([, q]) => q > 0);
  const totalQty = items.reduce((s, [, q]) => s + q, 0);
  const total    = items.reduce((s, [id, q]) => s + (PRODUCTS.find(p => p.id == id)?.price || 0) * q, 0);
 
  /* Badge bottom nav panier */
  const bnavBadge = document.getElementById('bnavBadge');
  if (bnavBadge) {
    bnavBadge.textContent = totalQty;
    bnavBadge.classList.toggle('show', totalQty > 0);
  }
 
  /* Mini-barre sticky panier */
  const stickyBar   = document.getElementById('cartStickyBar');
  const stickyCount = document.getElementById('cartStickyCount');
  const stickyTotal = document.getElementById('cartStickyTotal');
 
  if (stickyCount) stickyCount.textContent = totalQty;
  if (stickyTotal) stickyTotal.textContent  = total.toLocaleString('fr-FR') + ' FCFA';
 
  if (stickyBar) {
    if (totalQty > 0 && window.innerWidth <= 860) {
      stickyBar.classList.add('show');
      stickyBar.style.display = 'flex';
    } else {
      stickyBar.classList.remove('show');
      setTimeout(() => {
        if (!stickyBar.classList.contains('show')) stickyBar.style.display = 'none';
      }, 300);
    }
  }
}
 
/* ── MASQUER LA MINI-BARRE QUAND LE PANIER EST OUVERT ── */
const _origOpen  = openOrderMobileCart;
const _origClose = closeOrderMobileCart;
 
openOrderMobileCart = function() {
  _origOpen();
  const bar = document.getElementById('cartStickyBar');
  if (bar) { bar.classList.remove('show'); setTimeout(() => bar.style.display = 'none', 300); }
};
 
closeOrderMobileCart = function() {
  _origClose();
  updateMobileBadges(); /* réaffiche la barre si le panier a des articles */
};
 
/* ── RECALCUL AU RESIZE ── */
window.addEventListener('resize', updateMobileBadges, { passive: true });
 
/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  const stickyBar = document.getElementById('cartStickyBar');
  if (stickyBar) stickyBar.style.display = 'none';
  updateMobileBadges();
});