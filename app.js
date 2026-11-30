/* =========================================================
   FASHION WEEK — FUNCIONALIDADES DE LA TIENDA
   Prototipo front-end. Los datos se guardan en este navegador.
   ========================================================= */

"use strict";

const PRODUCTS = [
  {id:1,name:"Traje clásico Black Edition",gender:"Caballero",category:"Trajes",price:699,image:"suit",tag:"Clásico",sizes:["S","M","L","XL"],stock:8,description:"Traje formal negro de corte clásico, ideal para reuniones, ceremonias y ocasiones especiales."},
  {id:2,name:"Smoking de gala Midnight",gender:"Caballero",category:"Smokings",price:849,image:"tuxedo",tag:"Elegante",sizes:["S","M","L","XL"],stock:5,description:"Smoking negro de inspiración clásica para celebraciones y eventos de etiqueta."},
  {id:3,name:"Blazer entallado Noir",gender:"Dama",category:"Blazers",price:449,image:"blazer",tag:"Nuevo",sizes:["XS","S","M","L"],stock:7,description:"Blazer negro de silueta entallada para combinar con pantalones de vestir o vestidos."},
  {id:4,name:"Camisa formal Slim Black",gender:"Caballero",category:"Camisas",price:219,image:"shirt",tag:"Esencial",sizes:["S","M","L","XL","XXL"],stock:12,description:"Camisa negra formal de estilo limpio, perfecta para un conjunto elegante."},
  {id:5,name:"Corbata clásica Black Silk",gender:"Caballero",category:"Accesorios",price:99,image:"tie",tag:"Clásico",sizes:["Única"],stock:20,description:"Corbata negra de diseño sobrio para completar un atuendo formal."},
  {id:6,name:"Pantalón sastre Noir",gender:"Dama",category:"Pantalones",price:299,image:"trousers",tag:"Nuevo",sizes:["XS","S","M","L","XL"],stock:9,description:"Pantalón sastre negro de líneas elegantes, pensado para looks formales."},
  {id:7,name:"Vestido largo de noche Ébano",gender:"Dama",category:"Vestidos",price:599,image:"dress",tag:"Colección",sizes:["XS","S","M","L"],stock:6,description:"Vestido negro largo para cenas, celebraciones y eventos especiales."},
  {id:8,name:"Vestido formal Signature",gender:"Dama",category:"Vestidos",price:649,image:"gown",tag:"Exclusivo",sizes:["XS","S","M","L","XL"],stock:4,description:"Vestido formal negro con diseño sofisticado para ocasiones importantes."},
  {id:9,name:"Blazer formal masculino",gender:"Caballero",category:"Blazers",price:429,image:"suit",tag:"Elegante",sizes:["S","M","L","XL"],stock:8,description:"Blazer negro versátil para vestir con elegancia y combinar con camisa formal."},
  {id:10,name:"Pantalón de vestir masculino",gender:"Caballero",category:"Pantalones",price:269,image:"trousers",tag:"Esencial",sizes:["S","M","L","XL"],stock:10,description:"Pantalón negro de vestir para completar conjuntos formales."},
  {id:11,name:"Vestido negro de cóctel",gender:"Dama",category:"Vestidos",price:499,image:"dress",tag:"Cóctel",sizes:["XS","S","M","L"],stock:7,description:"Vestido negro de cóctel para reuniones, celebraciones y eventos elegantes."},
  {id:12,name:"Camisa negra de vestir",gender:"Caballero",category:"Camisas",price:229,image:"shirt",tag:"Clásico",sizes:["S","M","L","XL"],stock:14,description:"Camisa negra de vestir, una pieza esencial para un guardarropa formal."}
];

const PRODUCT_SPECS = {
  1:{material:"Tejido de vestir; composición por confirmar",fit:"Corte clásico",occasion:"Reuniones, ceremonias y eventos formales",care:"Seguir la etiqueta de cuidado; limpieza profesional recomendada."},
  2:{material:"Tejido formal con acabado satinado; composición por confirmar",fit:"Corte de etiqueta",occasion:"Galas, matrimonios y eventos de noche",care:"Seguir la etiqueta de cuidado; guardar en funda para prendas."},
  3:{material:"Tela sastre; composición por confirmar",fit:"Silueta entallada",occasion:"Oficina, reuniones y conjuntos ejecutivos",care:"Revisar la etiqueta antes del lavado o planchado."},
  4:{material:"Tela para camisa; composición por confirmar",fit:"Corte slim",occasion:"Reuniones y ocasiones formales",care:"Lavar según la etiqueta y planchar a temperatura indicada."},
  5:{material:"Tejido texturizado; composición por confirmar",fit:"Accesorio de talla única",occasion:"Trajes, smokings y conjuntos de etiqueta",care:"Guardar extendida y limpiar según indicaciones del fabricante."},
  6:{material:"Tela sastre; composición por confirmar",fit:"Corte recto de vestir",occasion:"Oficina y ocasiones elegantes",care:"Seguir la etiqueta de cuidado; evitar temperaturas altas."},
  7:{material:"Acabado satinado referencial; composición por confirmar",fit:"Corte largo de noche",occasion:"Cenas, celebraciones y eventos especiales",care:"Limpieza según etiqueta; manipular con cuidado el tejido."},
  8:{material:"Acabado formal satinado; composición por confirmar",fit:"Silueta elegante",occasion:"Ceremonias y eventos importantes",care:"Seguir la etiqueta de cuidado; guardar colgado."},
  9:{material:"Tejido de vestir; composición por confirmar",fit:"Corte estructurado",occasion:"Oficina y reuniones formales",care:"Seguir la etiqueta de cuidado; limpieza profesional si corresponde."},
  10:{material:"Tela sastre; composición por confirmar",fit:"Corte recto",occasion:"Conjuntos ejecutivos y ceremonias",care:"Revisar la etiqueta antes del lavado o planchado."},
  11:{material:"Acabado de vestir; composición por confirmar",fit:"Corte de cóctel",occasion:"Reuniones y celebraciones",care:"Seguir la etiqueta de cuidado y guardar en funda."},
  12:{material:"Tela para camisa; composición por confirmar",fit:"Corte formal",occasion:"Oficina y ocasiones elegantes",care:"Lavar y planchar según las indicaciones del fabricante."}
};

const IMAGE_PATH = "assets/images/";
const CATEGORIES = [
  {name:"Trajes",image:"suit"},
  {name:"Smokings",image:"tuxedo"},
  {name:"Blazers",image:"blazer"},
  {name:"Camisas",image:"shirt"},
  {name:"Pantalones",image:"trousers"},
  {name:"Vestidos",image:"dress"},
  {name:"Accesorios",image:"tie"},
  {name:"Vestidos de gala",image:"gown"}
];

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
let displayCurrency = "PEN";
const money = value => { const n=Number(value || 0); const rate=window.FW_CONFIG?.rates?.[displayCurrency] || 1; const symbols={PEN:"S/ ",USD:"$ ",EUR:"€ "}; return symbols[displayCurrency]+(n*rate).toFixed(2); };

function readStore(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.warn("No se pudo leer el almacenamiento local:", key, error);
    return fallback;
  }
}
function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showToast("No se pudo guardar la información en este navegador.");
    return false;
  }
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[char]));
}

let activeGender = "Todos";
let activeCategory = "Todas";
let collectionFilter = null;
let cart = readStore("fw_cart_v3", []);
let favorites = readStore("fw_favorites_v3", []);
let profile = readStore("fw_profile_v3", {});
// Puente para sincronizar el perfil local con el módulo de cuenta.
window.FW_SET_PROFILE = nextProfile => {
  profile = {...(nextProfile || {})};
  writeStore("fw_profile_v3", profile);
};
window.FW_GET_PROFILE = () => ({...(profile || {})});
let orders = readStore("fw_orders_v3", []);
let discountRate = 0;
let discountCode = "";
let activeSizeGender = "Dama";

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}
function imageFor(key) {
  return IMAGE_PATH + (key || "suit") + ".webp";
}
function productById(id) {
  return PRODUCTS.find(product => product.id === Number(id));
}
function normalizeCart() {
  if (!Array.isArray(cart)) cart = [];
  cart = cart.filter(item =>
    item && productById(item.id) && typeof item.size === "string" &&
    Number.isFinite(Number(item.qty)) && Number(item.qty) > 0
  ).map(item => ({id:Number(item.id),size:item.size,qty:Math.floor(Number(item.qty))}));
}

function initCategories() {
  $("#categoryGrid").innerHTML = CATEGORIES.map(category => `
    <button class="category-card category-card--${escapeHTML(category.image)}" type="button" data-image="${escapeHTML(category.image)}" data-category="${escapeHTML(category.name)}">
      <img src="${imageFor(category.image)}" alt="${escapeHTML(category.name)} de ropa formal negra" loading="lazy">
      <span>${escapeHTML(category.name.toUpperCase())}<small>Ver colección ↗</small></span>
    </button>
  `).join("");

  const names = [...new Set(PRODUCTS.map(product => product.category))];
  $("#categoryFilter").innerHTML =
    '<option value="Todas">Todas las categorías</option>' +
    names.map(name => `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`).join("");
}

function getVisibleProducts() {
  let result = PRODUCTS.filter(product =>
    (activeGender === "Todos" || product.gender === activeGender) &&
    (activeCategory === "Todas" || product.category === activeCategory)
  );

  if(collectionFilter) result=result.filter(p=>collectionFilter.ids.includes(p.id));
  const search = $("#searchInput").value.trim().toLocaleLowerCase("es");
  const size = $("#sizeFilter").value;
  const maxPrice = Number($("#priceRange").value);
  const stockOnly = $("#stockOnly").checked;

  if (search) {
    result = result.filter(product =>
      `${product.name} ${product.category} ${product.gender} ${product.description}`
        .toLocaleLowerCase("es").includes(search)
    );
  }
  if (size !== "Todas") result = result.filter(product => product.sizes.includes(size));
  result = result.filter(product => product.price <= maxPrice);
  if (stockOnly) result = result.filter(product => product.stock > 0);

  const sort = $("#sortFilter").value;
  if (sort === "low") result.sort((a,b) => a.price - b.price);
  if (sort === "high") result.sort((a,b) => b.price - a.price);
  if (sort === "az") result.sort((a,b) => a.name.localeCompare(b.name, "es"));
  return result;
}

function renderProducts() {
  const list = getVisibleProducts();
  $("#resultsCount").textContent = `${list.length} ${list.length === 1 ? "producto encontrado" : "productos encontrados"}`;

  $("#productGrid").innerHTML = list.length ? list.map(product => {
    const isFavorite = favorites.includes(product.id);
    const reviewData = (readStore("fw_reviews_v3", {})[product.id] || []);
    const reviewCount = reviewData.length;
    const avg = reviewCount ? (reviewData.reduce((s,r)=>s+Number(r.rating),0)/reviewCount).toFixed(1) : "";
    return `
      <article class="product-card product-card--${escapeHTML(product.image)}">
        <div class="product-image">
          <img src="${imageFor(product.image)}" alt="${escapeHTML(product.name)}, ropa formal negra" loading="lazy">
          <span class="product-label">${escapeHTML(product.tag)}</span>
          <button class="favorite-toggle ${isFavorite ? "active" : ""}" type="button" data-favorite="${product.id}" aria-label="${isFavorite ? "Quitar de" : "Añadir a"} favoritos">${isFavorite ? "♥" : "♡"}</button>
        </div>
        <div class="product-info">
          <div class="product-kind">${escapeHTML(product.gender)} · ${escapeHTML(product.category)}</div>
          <h3>${escapeHTML(product.name)}</h3>
          <div class="product-meta">
            <span class="price">${money(product.price)}</span>
            <span class="sizes">${product.sizes.join(" · ")}</span>
          </div>
          <div class="product-rating">${reviewCount ? `★ ${avg}/5 · ${reviewCount} ${reviewCount === 1 ? "opinión" : "opiniones"}` : "Sé el primero en opinar"}</div>
          <div class="stock-status">${product.stock>0?"● Disponible (demo)":"Agotado"}</div>
          <div class="quick-size"><label for="quickSize${product.id}">Talla</label><select id="quickSize${product.id}"><option value="">Elegir talla</option>${product.sizes.map(s=>`<option>${s}</option>`).join("")}</select></div>
          <div class="product-actions">
            <button class="details-button" type="button" data-details="${product.id}">VER DETALLES</button>
            <button class="quick-add" type="button" data-quick-add="${product.id}" aria-label="Añadir ${escapeHTML(product.name)} al carrito" title="Añadir al carrito">＋</button>
          </div>
          <button class="compare-toggle" type="button" data-compare="${product.id}">＋ Comparar</button>
        </div>
      </article>
    `;
  }).join("") : '<div class="no-results">No encontramos prendas con esos filtros.<br>Prueba otra búsqueda o limpia los filtros.</div>';
}

function setGender(gender) {
  activeGender = gender;
  $$(".filter-chip[data-gender]").forEach(button =>
    button.classList.toggle("active", button.dataset.gender === gender)
  );
  renderProducts();
}
function setCategory(category) {
  activeCategory = category === "Vestidos de gala" ? "Vestidos" : category;
  $("#categoryFilter").value = activeCategory;
  setGender("Todos");
  $("#catalogo").scrollIntoView({behavior:"smooth"});
}
function resetFilters() {
  activeGender = "Todos";
  activeCategory = "Todas";
  collectionFilter=null;
  $("#collectionNotice").hidden=true;
  $("#searchInput").value = "";
  $("#categoryFilter").value = "Todas";
  $("#sizeFilter").value = "Todas";
  $("#sortFilter").value = "featured";
  $("#priceRange").value = "900";
  $("#priceValue").textContent = money(900).replace(".00","");
  $("#stockOnly").checked = false;
  setGender("Todos");
}

function cartQuantityForProduct(id) {
  return cart.filter(item => item.id === Number(id)).reduce((sum,item) => sum + item.qty, 0);
}
function cartTotals() {
  const count = cart.reduce((sum,item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum,item) => {
    const product = productById(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const discount = subtotal * discountRate;
  return {count,subtotal,discount,total:subtotal-discount};
}
function saveCart() {
  writeStore("fw_cart_v3", cart);
  renderCart();
}
function addToCart(id, size, quantity=1) {
  const product = productById(id);
  if (!product) return false;
  const chosenSize = size || product.sizes[0];
  if (!product.sizes.includes(chosenSize)) {
    showToast("Selecciona una talla válida.");
    return false;
  }
  const requested = Math.max(1, Math.floor(Number(quantity) || 1));
  const current = cart.find(item => item.id === product.id && item.size === chosenSize);
  const currentForProduct = cartQuantityForProduct(product.id);
  if (currentForProduct + requested > product.stock) {
    showToast(`Disponibilidad de demostración: ${Math.max(0,product.stock-currentForProduct)} unidad(es).`);
    return false;
  }
  if (current) current.qty += requested;
  else cart.push({id:product.id,size:chosenSize,qty:requested});
  saveCart();
  showToast("Prenda añadida a tu carrito.");
  return true;
}
function renderCart() {
  const {count,subtotal,discount,total} = cartTotals();
  $("#cartGrandTotal").textContent=money(total);
  $("#checkoutButton").disabled=!count;
  $("#cartCount").textContent = count;
  $("#cartSubtotal").textContent = money(subtotal);
  $("#cartDiscount").textContent = "- " + money(discount);
  $("#discountRow").hidden = discount <= 0;

  if (!cart.length) {
    $("#cartItems").innerHTML = '<div class="drawer-empty">Tu carrito está vacío.<br>Descubre nuestra colección formal.</div>';
  } else {
    $("#cartItems").innerHTML = cart.map(item => {
      const product = productById(item.id);
      if (!product) return "";
      return `
        <div class="cart-item">
          <img src="${imageFor(product.image)}" alt="${escapeHTML(product.name)}">
          <div>
            <h3>${escapeHTML(product.name)}</h3>
            <small>Talla: ${escapeHTML(item.size)} · ${money(product.price)}</small>
            <div class="quantity-control">
              <button type="button" data-cart-quantity="${product.id}" data-size="${escapeHTML(item.size)}" data-delta="-1" aria-label="Reducir cantidad">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-quantity="${product.id}" data-size="${escapeHTML(item.size)}" data-delta="1" aria-label="Aumentar cantidad">+</button>
            </div>
            <button class="remove-item" type="button" data-remove-item="${product.id}" data-size="${escapeHTML(item.size)}">Eliminar</button>
          </div>
          <span class="cart-item-price">${money(product.price * item.qty)}</span>
        </div>
      `;
    }).join("");
  }
}
function openCart() {
  $("#backdrop").classList.add("show");
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden","false");
  document.body.classList.add("locked");
}
function closeCart() {
  $("#backdrop").classList.remove("show");
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden","true");
  if (!$(".modal.show")) document.body.classList.remove("locked");
}
function openModal(id) {
  closeCart();
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("show");
  document.body.classList.add("locked");
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("show");
  if (!$(".modal.show")) document.body.classList.remove("locked");
}

function toggleFavorite(id) {
  id = Number(id);
  favorites = favorites.includes(id) ? favorites.filter(value => value !== id) : [...favorites,id];
  writeStore("fw_favorites_v3",favorites);
  renderProducts();
  renderFavorites();
  $("#favoriteCount").textContent = favorites.length;
  showToast(favorites.includes(id) ? "Añadido a tus favoritos." : "Quitado de tus favoritos.");
}
function renderFavorites() {
  $("#favoriteCount").textContent = favorites.length;
  const saved = PRODUCTS.filter(product => favorites.includes(product.id));
  $("#favoritesList").innerHTML = saved.length ? saved.map(product => `
    <div class="simple-row">
      <img src="${imageFor(product.image)}" alt="${escapeHTML(product.name)}">
      <div><h3>${escapeHTML(product.name)}</h3><p>${money(product.price)} · ${escapeHTML(product.gender)}</p></div>
      <button type="button" data-favorite-remove="${product.id}">Quitar</button>
    </div>
  `).join("") : '<div class="simple-empty">Todavía no tienes prendas favoritas.<br>Presiona el corazón de un producto para guardarlo.</div>';
}

function getReviews() {
  return readStore("fw_reviews_v3",{});
}
function renderProductReviews(id) {
  const reviews = getReviews()[id] || [];
  $("#reviewList").innerHTML = reviews.length ? reviews.map(review => `
    <div class="review-entry"><strong>${"★".repeat(review.rating)}${"☆".repeat(5-review.rating)}</strong><br>${escapeHTML(review.comment)}</div>
  `).join("") : '<p class="review-list">Todavía no hay opiniones. Puedes ser la primera persona en comentar.</p>';
}
function openProductDetails(id) {
  const product = productById(id);
  if (!product) return;
  const reviews = getReviews()[product.id] || [];
  $("#productDetail").innerHTML = `
    <div class="product-detail">
      <div class="product-detail-image"><div class="gallery-main"><img id="galleryImage" src="${imageFor(product.image)}" alt="${escapeHTML(product.name)}"><button type="button" id="zoomImage" aria-pressed="false">＋ Zoom</button></div><div class="gallery-controls"><button type="button" data-gallery="full">Vista completa</button><button type="button" data-gallery="detail">Detalle ampliado</button></div><small class="gallery-note">Detalle de la misma fotografía referencial.</small></div>
      <div class="product-detail-info">
        <p class="eyebrow">${escapeHTML(product.gender)} · ${escapeHTML(product.category)}</p>
        <h2 id="productModalTitle">${escapeHTML(product.name)}</h2>
        <div class="detail-price">${money(product.price)}</div>
        <p>${escapeHTML(product.description)}</p>
        <div class="product-spec-grid">
          <div><small>Material</small><strong>${escapeHTML((PRODUCT_SPECS[product.id]||{}).material||"Composición por confirmar")}</strong></div>
          <div><small>Calce</small><strong>${escapeHTML((PRODUCT_SPECS[product.id]||{}).fit||"Consultar disponibilidad")}</strong></div>
          <div><small>Ocasión</small><strong>${escapeHTML((PRODUCT_SPECS[product.id]||{}).occasion||"Uso formal")}</strong></div>
          <div><small>Cuidado</small><strong>${escapeHTML((PRODUCT_SPECS[product.id]||{}).care||"Seguir etiqueta del fabricante")}</strong></div>
        </div>
        <p class="product-data-note">Información referencial del prototipo. La composición exacta y las características finales deben confirmarse con el proveedor.</p>
        <p>Disponibilidad referencial: ${product.stock} unidades.</p>
        <label for="detailSize">Selecciona tu talla</label>
        <select id="detailSize">${product.sizes.map(size => `<option value="${escapeHTML(size)}">${escapeHTML(size)}</option>`).join("")}</select>
        <label for="detailQuantity">Cantidad</label>
        <input id="detailQuantity" type="number" min="1" max="${product.stock}" value="1">
        <button class="button button-dark detail-add" type="button" id="detailAddButton" data-product-id="${product.id}">AÑADIR AL CARRITO</button>
        <button class="text-button full-width" type="button" id="detailSizeGuide">CONSULTAR GUÍA DE TALLAS</button>
        <button class="button button-whatsapp full-width" type="button" data-product-whatsapp="${product.id}" data-product-name="${escapeHTML(product.name)}" data-product-price="${product.price}">CONSULTAR ESTA PRENDA POR WHATSAPP</button>
        <div class="review-block">
          <h3>Opiniones de clientes (${reviews.length})</h3>
          <div class="review-list" id="reviewList"></div>
          <form class="review-form" id="reviewForm">
            <select name="rating" aria-label="Calificación"><option value="5">★★★★★ — Excelente</option><option value="4">★★★★ — Muy bueno</option><option value="3">★★★ — Bueno</option><option value="2">★★ — Regular</option><option value="1">★ — Necesita mejorar</option></select>
            <textarea name="comment" rows="2" maxlength="400" required placeholder="Escribe tu opinión sobre esta prenda..."></textarea>
            <button class="button button-dark" type="submit">GUARDAR OPINIÓN</button>
          </form>
        </div>
      </div>
    </div>
    <section class="related-products"><h3>También te puede interesar</h3><div>${PRODUCTS.filter(p=>p.id!==product.id&&p.gender===product.gender).sort((a,b)=>Number(b.category===product.category)-Number(a.category===product.category)).slice(0,3).map(p=>`<button type="button" data-related="${p.id}"><img src="${imageFor(p.image)}" alt="${escapeHTML(p.name)}"><span>${escapeHTML(p.name)}</span><strong>${money(p.price)}</strong></button>`).join("")}</div></section>
  `;
  renderProductReviews(product.id);
  openModal("productModal");
}

function loadProfileForm() {
  $("#profileName").value = profile.name || "";
  $("#profileEmail").value = profile.email || "";
  $("#profilePhone").value = profile.phone || "";
  $("#profileSize").value = profile.size || "";
  $("#profilePreference").value = profile.preference || "Ambas";
  $("#profileAddress").value = profile.address || "";
}
function startCheckout() {
  if (!cart.length) {
    showToast("Agrega al menos una prenda antes de continuar.");
    return;
  }
  $("#orderName").value = profile.name || "";
  $("#orderEmail").value = profile.email || "";
  $("#orderPhone").value = profile.phone || "";
  $("#orderAddress").value = profile.address || "";
  const {subtotal,discount,total} = cartTotals();
  const lines = cart.map(item => {
    const product = productById(item.id);
    return `${item.qty} × ${escapeHTML(product.name)} (talla ${escapeHTML(item.size)}) — ${money(product.price * item.qty)}`;
  });
  $("#checkoutSummary").innerHTML = `<strong>Resumen de tu pedido</strong><br>${lines.join("<br>")}<hr>Subtotal: ${money(subtotal)}<br>Descuento: ${money(discount)}<br><strong>Total de prendas: ${money(total)}</strong><br><small>El costo de envío se cotiza según el destino y no está incluido.</small>`;
  openModal("checkoutModal");
}
function submitOrder(event) {
  event.preventDefault();
  if (!cart.length) {
    showToast("El carrito está vacío.");
    closeModal("checkoutModal");
    return;
  }
  if (!$("#acceptTerms").checked) {
    showToast("Debes aceptar la confirmación del pedido.");
    return;
  }
  const customer = Object.fromEntries(new FormData(event.currentTarget));
  const {subtotal,discount,total} = cartTotals();
  const orderNumber = "FW-" + Date.now().toString().slice(-8);
  const order = {
    number:orderNumber,
    createdAt:new Date().toISOString(),
    customer,
    items:cart.map(item => {const p=productById(item.id);return {...item,name:p?.name||`Producto ${item.id}`,unitPrice:p?.price||0,image:p?.image||"suit"};}),
    subtotal,
    discount,
    total,
    currency:"PEN",
    shipping:"Por cotizar",
    status:"Registrado (demostración)"
  };
  orders.push(order);
  if(!writeStore("fw_orders_v3",orders)){orders.pop();return;}
  cart = [];
  discountRate = 0;
  discountCode = "";
  $("#couponInput").value = "";
  $("#couponMessage").textContent = "Prueba WEEK10 o BLACK15 en esta demostración.";
  saveCart();
  profile = {...profile,name:customer.name,email:customer.email,phone:customer.phone,address:customer.address};
  writeStore("fw_profile_v3",profile);
  event.currentTarget.reset();
  closeModal("checkoutModal");
  $("#confirmationText").textContent = `Gracias, ${customer.name}. Tu pedido de demostración quedó registrado en este navegador.`;
  $("#confirmationCode").textContent = orderNumber;
  $("#confirmationSummary").innerHTML = `<div class="receipt-head"><strong>Resumen del pedido</strong><span>${new Date(order.createdAt).toLocaleDateString("es-PE")}</span></div><ul>${order.items.map(item=>`<li><span>${item.qty} × ${escapeHTML(item.name)} · talla ${escapeHTML(item.size)}</span><strong>${money(item.unitPrice*item.qty)}</strong></li>`).join("")}</ul><div class="receipt-total"><span>Total de prendas</span><strong>${money(order.total)}</strong></div><small>Envío: por cotizar · Pago: por coordinar</small>`;
  renderOrders();
  openModal("confirmationModal");
}
function renderOrders() {
  const list = [...orders].reverse();
  $("#ordersList").innerHTML = list.length ? list.map(order => `
    <div class="simple-row">
      <div class="order-mini-icon">FW</div>
      <div><h3>${escapeHTML(order.number)}</h3><p>${new Date(order.createdAt).toLocaleDateString("es-PE")} · ${escapeHTML(order.status)}</p><small>Total de prendas: ${money(order.total)} · Envío: por cotizar</small></div>
      <button type="button" data-track-order="${escapeHTML(order.number)}">Consultar</button>
    </div>
  `).join("") : '<div class="simple-empty">Todavía no tienes pedidos registrados en este navegador.</div>';
}
function trackOrder(code) {
  const order = orders.find(item => item.number.toUpperCase() === code.trim().toUpperCase());
  $("#trackingResult").innerHTML = order ? `
    <strong>Pedido ${escapeHTML(order.number)}</strong><br>
    Estado: ${escapeHTML(order.status)}<br>
    Fecha: ${new Date(order.createdAt).toLocaleString("es-PE")}<br>
    Cliente: ${escapeHTML(order.customer.name)}<br>
    Total de prendas: ${money(order.total)}<br>
    Envío: pendiente de cotización<br>
    <small>Este registro es local y no representa un envío real.</small>
  ` : "No se encontró ese código entre los pedidos guardados en este navegador.";
}

function renderSizeTable(gender) {
  activeSizeGender = gender;
  $$(".size-tabs [data-size-gender]").forEach(button => button.classList.toggle("active",button.dataset.sizeGender === gender));
  const women = [
    ["XS","80–84","62–66","86–90"],["S","85–89","67–71","91–95"],["M","90–94","72–76","96–100"],["L","95–101","77–83","101–107"],["XL","102–108","84–90","108–114"]
  ];
  const men = [
    ["S","88–94","76–82","—"],["M","95–100","83–88","—"],["L","101–106","89–94","—"],["XL","107–112","95–100","—"],["XXL","113–120","101–108","—"]
  ];
  const rows = gender === "Dama" ? women : men;
  const headers = gender === "Dama" ? ["Talla","Busto (cm)","Cintura (cm)","Cadera (cm)"] : ["Talla","Pecho (cm)","Cintura (cm)","Cadera"];
  $("#sizeTable").innerHTML = `<div class="size-table-wrapper"><table class="size-table"><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function applyCoupon() {
  const code = $("#couponInput").value.trim().toUpperCase();
  const coupons = {WEEK10:.10,BLACK15:.15};
  if (!coupons[code]) {
    discountRate = 0;
    discountCode = "";
    $("#couponMessage").textContent = "Código no válido. Prueba WEEK10 o BLACK15.";
    renderCart();
    return;
  }
  discountRate = coupons[code];
  discountCode = code;
  $("#couponMessage").textContent = `Código ${code} aplicado: ${Math.round(discountRate*100)}% de descuento.`;
  renderCart();
}
function openPolicy(type) {
  const content = {
    shipping:["Envíos y entregas","El formulario permite registrar destinos nacionales e internacionales. La cobertura, tarifa, impuestos, empresa transportista y fecha estimada deben confirmarse antes de aceptar y cobrar un pedido. Este prototipo no genera etiquetas ni contrata servicios de transporte."],
    returns:["Cambios y devoluciones","Las condiciones de cambios, devoluciones, plazos, estado de las prendas y reembolsos deben definirse antes de iniciar las ventas. La tienda deberá publicar una política clara y cumplir la normativa de protección al consumidor aplicable."],
    privacy:["Privacidad","Esta demostración guarda carrito, favoritos, perfil, consultas y pedidos en el almacenamiento local del navegador. No transmite estos datos a un servidor. Para operar comercialmente se requiere una política de privacidad y un backend seguro."]
  }[type];
  if (!content) return;
  $("#policyTitle").textContent = content[0];
  $("#policyContent").innerHTML = `<h3>${escapeHTML(content[0])}</h3><p>${escapeHTML(content[1])}</p>`;
  openModal("policyModal");
}

function bindButtonSparkEffect() {
  // Destello visual al hacer clic: funciona también con teclado y pantalla táctil.
  document.addEventListener("click", event => {
    const target = event.target.closest("button, .button");
    if (!target || target.disabled) return;
    const rect = target.getBoundingClientRect();
    const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
    const y = event.clientY ? event.clientY - rect.top : rect.height / 2;
    target.style.setProperty("--spark-x", `${Math.max(0, Math.min(rect.width, x))}px`);
    target.style.setProperty("--spark-y", `${Math.max(0, Math.min(rect.height, y))}px`);
    target.classList.remove("click-flash");
    // Reinicia la animación si se pulsa varias veces rápidamente.
    void target.offsetWidth;
    target.classList.add("click-flash");
    window.clearTimeout(target._sparkTimer);
    target._sparkTimer = window.setTimeout(() => target.classList.remove("click-flash"), 650);
  }, true);
}

function bindEvents() {
  $("#mobileMenuButton").addEventListener("click",() => {
    const open = $("#navLinks").classList.toggle("open");
    $("#mobileMenuButton").setAttribute("aria-expanded",String(open));
    $("#mobileMenuButton").textContent = open ? "×" : "☰";
  });
  $("#navLinks").addEventListener("click",event => {
    const link = event.target.closest("a");
    if (!link) return;
    $("#navLinks").classList.remove("open");
    $("#mobileMenuButton").setAttribute("aria-expanded","false");
    $("#mobileMenuButton").textContent = "☰";
    if (link.dataset.genderLink) { resetFilters(); setGender(link.dataset.genderLink); }
    if (link.dataset.categoryNav) { resetFilters(); setCategory(link.dataset.categoryNav); }
  });
  $$("[data-footer-gender]").forEach(link => link.addEventListener("click",() => { resetFilters(); setGender(link.dataset.footerGender); }));

  $("#genderFilters").addEventListener("click",event => {
    const button = event.target.closest("[data-gender]");
    if (button) setGender(button.dataset.gender);
  });
  $("#categoryGrid").addEventListener("click",event => {
    const button = event.target.closest("[data-category]");
    if (button) setCategory(button.dataset.category);
  });
  $("#categoryFilter").addEventListener("change",event => {activeCategory=event.target.value;renderProducts();});
  $("#searchInput").addEventListener("input",renderProducts);
  $("#sizeFilter").addEventListener("change",renderProducts);
  $("#sortFilter").addEventListener("change",renderProducts);
  $("#priceRange").addEventListener("input",event => {
    $("#priceValue").textContent = money(event.target.value).replace(".00","");
    renderProducts();
  });
  $("#stockOnly").addEventListener("change",renderProducts);
  $("#clearFilters").addEventListener("click",resetFilters);

  $("#productGrid").addEventListener("click",event => {
    const favorite = event.target.closest("[data-favorite]");
    const details = event.target.closest("[data-details]");
    const quickAdd = event.target.closest("[data-quick-add]");
    if (favorite) toggleFavorite(favorite.dataset.favorite);
    if (details) openProductDetails(details.dataset.details);
    if (quickAdd) {
      const product = productById(quickAdd.dataset.quickAdd);
      if(product){const size=$("#quickSize"+product.id).value; if(!size){openProductDetails(product.id);return;} if(addToCart(product.id,size,1))openCart();}
    }
  });
  $("#productDetail").addEventListener("click",event => {
    const add = event.target.closest("#detailAddButton");
    if (add) {
      const quantity = Math.max(1,Math.floor(Number($("#detailQuantity").value)||1));
      if(addToCart(add.dataset.productId,$("#detailSize").value,quantity)){closeModal("productModal");openCart();}
    }
    if (event.target.closest("#detailSizeGuide")) {
      closeModal("productModal");
      renderSizeTable(productById($("#detailAddButton").dataset.productId)?.gender || "Dama");
      openModal("sizeModal");
    }
  });
  $("#productDetail").addEventListener("submit",event => {
    if (event.target.id !== "reviewForm") return;
    event.preventDefault();
    const productId = Number($("#detailAddButton").dataset.productId);
    const formData = new FormData(event.target);
    const reviews = getReviews();
    reviews[productId] = reviews[productId] || [];
    reviews[productId].push({rating:Number(formData.get("rating")),comment:String(formData.get("comment")).trim(),date:new Date().toISOString()});
    writeStore("fw_reviews_v3",reviews);
    renderProductReviews(productId);
    renderProducts();
    event.target.reset();
    showToast("Opinión guardada en esta demostración.");
  });

  $("#cartButton").addEventListener("click",openCart);
  $("#footerCartButton").addEventListener("click",openCart);
  $("#backdrop").addEventListener("click",closeCart);
  $$("[data-close-cart]").forEach(button => button.addEventListener("click",closeCart));
  $("#continueShopping").addEventListener("click",closeCart);
  $("#cartItems").addEventListener("click",event => {
    const quantityButton = event.target.closest("[data-cart-quantity]");
    const removeButton = event.target.closest("[data-remove-item]");
    if (quantityButton) {
      const id = Number(quantityButton.dataset.cartQuantity);
      const size = quantityButton.dataset.size;
      const item = cart.find(value => value.id === id && value.size === size);
      const product = productById(id);
      if (item && product) {
        const nextQty = item.qty + Number(quantityButton.dataset.delta);
        const totalWithoutThis = cartQuantityForProduct(id) - item.qty;
        if (nextQty > 0 && totalWithoutThis + nextQty > product.stock) {
          showToast("No hay más unidades disponibles en esta demostración.");
          return;
        }
        item.qty = nextQty;
        if (item.qty <= 0) cart = cart.filter(value => !(value.id === id && value.size === size));
        saveCart();
      }
    }
    if (removeButton) {
      const id = Number(removeButton.dataset.removeItem);
      const size = removeButton.dataset.size;
      cart = cart.filter(value => !(value.id === id && value.size === size));
      saveCart();
    }
  });
  $("#applyCoupon").addEventListener("click",applyCoupon);
  $("#couponInput").addEventListener("keydown",event => {if(event.key==="Enter"){event.preventDefault();applyCoupon();}});
  $("#checkoutButton").addEventListener("click",startCheckout);
  $("#checkoutForm").addEventListener("submit",submitOrder);

  const openProfile = () => {loadProfileForm();openModal("profileModal");};
  $("#profileButton").addEventListener("click",openProfile);
  $("#footerProfileButton").addEventListener("click",openProfile);
  $("#profileForm").addEventListener("submit",event => {
    event.preventDefault();
    profile = Object.fromEntries(new FormData(event.currentTarget));
    writeStore("fw_profile_v3",profile);
    closeModal("profileModal");
    showToast("Tu perfil se guardó correctamente.");
  });

  const openFavorites = () => {renderFavorites();openModal("favoritesModal");};
  $("#favoritesButton").addEventListener("click",openFavorites);
  $("#footerFavoritesButton").addEventListener("click",openFavorites);
  $("#favoritesList").addEventListener("click",event => {
    const button = event.target.closest("[data-favorite-remove]");
    if (button) toggleFavorite(button.dataset.favoriteRemove);
  });

  const openOrders = () => {renderOrders();openModal("ordersModal");};
  $("#footerOrdersButton").addEventListener("click",openOrders);
  $("#ordersList").addEventListener("click",event => {
    const button = event.target.closest("[data-track-order]");
    if (button) {
      closeModal("ordersModal");
      $("#trackingCode").value = button.dataset.trackOrder;
      trackOrder(button.dataset.trackOrder);
      openModal("trackingModal");
    }
  });
  $("#footerTrackingButton").addEventListener("click",() => {
    $("#trackingResult").textContent = "";
    $("#trackingCode").value = "";
    openModal("trackingModal");
  });
  $("#trackingForm").addEventListener("submit",event => {
    event.preventDefault();
    trackOrder($("#trackingCode").value);
  });

  $("#footerProfileButton").addEventListener("click",openProfile);
  $("#searchShortcut").addEventListener("click",() => {
    $("#catalogo").scrollIntoView({behavior:"smooth"});
    window.setTimeout(() => $("#searchInput").focus(),350);
  });
  $("#openSizeGuide").addEventListener("click",() => {
    renderSizeTable("Dama");
    openModal("sizeModal");
  });
  $$(".size-tabs [data-size-gender]").forEach(button => button.addEventListener("click",() => renderSizeTable(button.dataset.sizeGender)));

  $("#contactForm").addEventListener("submit",event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const messages = readStore("fw_contact_messages_v3",[]);
    messages.push({...data,createdAt:new Date().toISOString()});
    writeStore("fw_contact_messages_v3",messages);
    event.currentTarget.reset();
    showToast("Consulta guardada localmente. Se abrirá WhatsApp para que puedas enviarla.");
    if (typeof window.FW_OPEN_WHATSAPP === "function") {
      const message = `Hola, FASHION WEEK.
Nombre: ${data.name}
Correo: ${data.email}
Motivo: ${data.subject}
Consulta: ${data.message}`;
      window.FW_OPEN_WHATSAPP(message);
    }
  });
  $("#newsletterForm").addEventListener("submit",event => {
    event.preventDefault();
    const email = $("#newsletterEmail").value.trim().toLowerCase();
    const subscribers = readStore("fw_newsletter_v3",[]);
    if (!subscribers.includes(email)) subscribers.push(email);
    writeStore("fw_newsletter_v3",subscribers);
    $("#newsletterMessage").textContent = "¡Gracias! Tu correo quedó registrado en esta demostración.";
    event.currentTarget.reset();
  });

  $$("[data-policy]").forEach(button => button.addEventListener("click",() => openPolicy(button.dataset.policy)));
  $$("[data-close-modal]").forEach(button => button.addEventListener("click",() => closeModal(button.dataset.closeModal)));
  $$(".modal").forEach(modal => modal.addEventListener("click",event => {
    if (event.target === modal) closeModal(modal.id);
  }));
  document.addEventListener("keydown",event => {
    if (event.key === "Escape") {
      closeCart();
      $$(".modal.show").forEach(modal => closeModal(modal.id));
      $("#navLinks").classList.remove("open");
      $("#mobileMenuButton").setAttribute("aria-expanded","false");
      $("#mobileMenuButton").textContent = "☰";
    }
  });

  $("#cookieAccept").addEventListener("click",() => {
    localStorage.setItem("fw_cookie_accepted_v3","yes");
    $("#cookieNote").classList.add("hidden");
  });
  if (localStorage.getItem("fw_cookie_accepted_v3") === "yes") $("#cookieNote").classList.add("hidden");
}

function init() {
  bindButtonSparkEffect();
  normalizeCart();
  if (!Array.isArray(favorites)) favorites = [];
  if (!Array.isArray(orders)) orders = [];
  initCategories();
  renderProducts();
  renderCart();
  renderFavorites();
  renderOrders();
  renderSizeTable("Dama");
  bindEvents();
}

document.addEventListener("DOMContentLoaded",init);
