// ===== DOHA STORE — lógica de la tienda (datos en data.js) =====
const CART_KEY = "doha-store-cart";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const money = (n) => "$ " + n.toLocaleString("es-AR", { maximumFractionDigits: 0 });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const cartKey = (i) => `${i.id}__${i.size}`;

const state = { cart: loadCart(), filter: "Todos", query: "", picks: {}, photoProduct: null, photoIndex: 0 };

const grid = $("[data-product-grid]");
const toast = $("[data-toast]");

/* ---------- Carrito: datos ---------- */
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(saved)) return [];
    // Conservar carritos anteriores al unir dos fichas del mismo diseño.
    const items = saved.map(i => i?.id === "remera-blanca-lampara" ? {...i, id: "remera-blanca-box"} : i)
      .filter(i => i && byId(i.id)?.price && byId(i.id).sizes.includes(i.size) && Number.isSafeInteger(i.quantity) && i.quantity > 0);
    const merged = new Map();
    for (const item of items) {
      const key = cartKey(item);
      const previous = merged.get(key);
      merged.set(key, {...item, quantity: item.quantity + (previous?.quantity || 0)});
    }
    return [...merged.values()];
  } catch {
    return [];
  }
}
function persistCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); } catch { /* sin almacenamiento */ }
}

function promoUnits() {
  return state.cart.reduce((n, i) => n + (byId(i.id).promo ? i.quantity : 0), 0);
}
function cartDiscount() {
  return Math.floor(promoUnits() / CONFIG.promo.cantidad) * CONFIG.promo.descuentoPorPar;
}
function cartSubtotal() {
  return state.cart.reduce((sum, i) => sum + byId(i.id).price * i.quantity, 0);
}

function addToCart(product, size, quantity) {
  const found = state.cart.find((i) => i.id === product.id && i.size === size);
  if (found) found.quantity += quantity;
  else state.cart.push({ id: product.id, size, quantity });
  persistCart();
  renderCart();
  const badge = $("[data-cart-count]");
  badge.classList.add("bump");
  setTimeout(() => badge.classList.remove("bump"), 250);
}

function changeQty(key, delta) {
  const item = state.cart.find((i) => cartKey(i) === key);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) state.cart = state.cart.filter((i) => cartKey(i) !== key);
  persistCart();
  renderCart();
}

/* ---------- Carrito: pantalla ---------- */
function renderCart() {
  const units = state.cart.reduce((n, i) => n + i.quantity, 0);
  const discount = cartDiscount();
  $("[data-cart-count]").textContent = units;
  const subtotal = cartSubtotal();
  $("[data-cart-total]").textContent = money(subtotal - discount);
  $("[data-cart-subtotal]").textContent = money(subtotal);
  $("[data-cart-discount]").textContent = "−" + money(discount);
  $("[data-cart-breakdown]").hidden = discount === 0;
  $("[data-cart-empty]").classList.toggle("is-visible", units === 0);
  $("[data-cart-form]").classList.toggle("is-empty", units === 0);

  const note = $("[data-promo-note]");
  const promo = CONFIG.promo;
  if (units === 0) note.textContent = "";
  else if (discount > 0) note.textContent = `Promo aplicada: ahorrás ${money(discount)}${promoUnits() % promo.cantidad ? ". Sumá una más y completá otro par." : ""}`;
  else if (promoUnits() % promo.cantidad !== 0) note.textContent = `Sumá 1 remera más y llevate ${promo.cantidad} por ${money(promo.precio)}`;
  else note.textContent = "";

  $("[data-cart-items]").innerHTML = state.cart
    .map((item) => {
      const p = byId(item.id);
      const key = esc(cartKey(item));
      return `
        <article class="cart-item">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" width="76" height="76">
          <div>
            <h3>${esc(p.name)}</h3>
            <p>Talle ${esc(item.size)} · ${money(p.price)} c/u</p>
            <div class="cart-item__bottom">
              <div class="qty-control">
                <button type="button" data-cart-dec="${key}" aria-label="Restar una unidad de ${esc(p.name)}">−</button>
                <span>${item.quantity}</span>
                <button type="button" data-cart-inc="${key}" aria-label="Sumar una unidad de ${esc(p.name)}">+</button>
              </div>
              <button class="remove-item" type="button" data-cart-remove="${key}">Eliminar</button>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function openCart() {
  document.body.classList.add("cart-open");
  $("[data-cart-panel]").setAttribute("aria-hidden", "false");
}
function closeCart() {
  document.body.classList.remove("cart-open");
  $("[data-cart-panel]").setAttribute("aria-hidden", "true");
}

function checkout(event) {
  event.preventDefault();
  if (!state.cart.length) return showToast("Agregá al menos una prenda para finalizar.");
  const form = event.currentTarget;
  const nombre = form.nombre.value.trim();
  if (!nombre) {
    form.nombre.classList.add("is-invalid");
    form.nombre.focus();
    return showToast("Escribí tu nombre para armar el pedido.");
  }
  form.nombre.classList.remove("is-invalid");

  const discount = cartDiscount();
  const lines = state.cart.map((i) => {
    const p = byId(i.id);
    return `• ${i.quantity}x ${p.name} (Talle ${i.size}) — ${money(p.price * i.quantity)}`;
  });
  const message = [
    "¡Hola DOHA STORE! Quiero hacer este pedido:",
    ...lines,
    ...(discount ? [`Promo ${CONFIG.promo.cantidad} por ${money(CONFIG.promo.precio)}: -${money(discount)}`] : []),
    `Total de prendas: ${money(cartSubtotal() - discount)}`,
    "A confirmar disponibilidad y envío.",
    `Nombre: ${nombre}`,
    ...(form.localidad.value.trim() ? [`Localidad: ${form.localidad.value.trim()}`] : []),
    ...(form.notas.value.trim() ? [`Aclaraciones: ${form.notas.value.trim()}`] : []),
  ].join("\n");
  openWhatsApp(message);
}

function openWhatsApp(message) {
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

/* ---------- Catálogo ---------- */
function pick(id) {
  const p = byId(id);
  return (state.picks[id] ||= { size: p.sizes.length === 1 ? p.sizes[0] : "", qty: 1 });
}

function renderFilters() {
  const names = ["Todos", ...CATEGORIES.map((c) => c.name)];
  $("[data-filters]").innerHTML = names
    .map((n) => `<button class="chip${n === state.filter ? " is-active" : ""}" type="button" data-filter="${esc(n)}" aria-pressed="${n === state.filter}">${esc(n)}</button>`)
    .join("");
}

const normalize = (value) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function renderProducts() {
  const words = normalize(state.query.trim()).split(/\s+/).filter(Boolean);
  const list = PRODUCTS.filter(p => {
    const matchesCategory = state.filter === "Todos" || p.category === state.filter || p.alsoCategories?.includes(state.filter) || (state.filter === "Remeras" && p.promo);
    const haystack = normalize([p.name, p.category, ...(p.alsoCategories || [])].join(" "));
    return matchesCategory && words.every(w => haystack.includes(w));
  });
  $("[data-product-count]").textContent = `${list.length} ${list.length === 1 ? "prenda" : "prendas"}`;
  if (!list.length) {
    grid.innerHTML = '<p class="catalog-empty">No encontramos prendas para esa búsqueda. Probá con otro nombre o elegí otra categoría.</p>';
    return;
  }
  grid.innerHTML = list
    .map((p, idx) => {
      const sel = pick(p.id);
      const ask = p.price === null;
      const sizes = p.sizes
        .map((s) => `<label class="size-opt"><input type="radio" name="size-${p.id}" value="${esc(s)}"${sel.size === s ? " checked" : ""}><span>${esc(s)}</span></label>`)
        .join("");
      const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.5z"/></svg>';
      const sourceLabel = photoSourceLabel(p.gallerySources?.[0] || p.imageSource, false);
      const actions = ask
        ? `<button class="btn btn-primary btn-block" type="button" data-ask>Consultar precio</button>`
        : `<div class="qty" role="group" aria-label="Cantidad">
             <button type="button" data-qty="-1" aria-label="Restar cantidad">−</button>
             <output>${sel.qty}</output>
             <button type="button" data-qty="1" aria-label="Sumar cantidad">+</button>
           </div>
           <button class="btn btn-primary" type="button" data-add>Agregar</button>
           <button class="btn-wa" type="button" data-ask aria-label="Consultar ${esc(p.name)} por WhatsApp">${waIcon}</button>`;
      return `
        <article class="product-card" style="animation-delay:${Math.min(idx, 8) * 60}ms" data-product="${p.id}">
          <div class="product-media${!p.imageSource ? " product-media--real" : " product-media--garment"}${p.category === "Pantalones" ? " product-media--pants" : ""}">
            <button class="product-photo" type="button" data-photo-open aria-label="Ver fotos de ${esc(p.name)}">
              <img src="${esc(p.image)}" alt="${esc(p.name)}" width="800" height="800" loading="lazy" decoding="async">
              <span class="photo-caption">${p.gallery && p.gallery.length > 1 ? `Ver ${p.gallery.length} fotos` : "Ampliar foto"} <span aria-hidden="true">↗</span></span>
            </button>
            <span class="product-badge">${p.promo ? `${CONFIG.promo.cantidad} por ${money(CONFIG.promo.precio)}` : esc(p.category)}</span>
          </div>
          <div class="product-info">
            <div class="product-title-line"><h3>${esc(p.name)}</h3><span class="price">${ask ? "Consultar" : money(p.price)}</span></div>
            ${sourceLabel ? `<p class="product-photo-source">${sourceLabel}</p>` : ""}
            <fieldset class="size-row"><legend>Talle</legend>${sizes}</fieldset>
            <div class="product-actions">${actions}</div>
          </div>
        </article>`;
    })
    .join("");
}

function onGridClick(event) {
  const card = event.target.closest("[data-product]");
  if (!card) return;
  const p = byId(card.dataset.product);
  const sel = pick(p.id);

  if (event.target.closest("[data-photo-open]")) return openPhotos(p);
  const qtyBtn = event.target.closest("[data-qty]");
  if (qtyBtn) {
    sel.qty = Math.min(20, Math.max(1, sel.qty + Number(qtyBtn.dataset.qty)));
    $("output", card).textContent = sel.qty;
    return;
  }
  if (event.target.closest("[data-add]")) {
    if (!sel.size) return needSize(card);
    addToCart(p, sel.size, sel.qty);
    showToast(`${p.name} agregada al carrito`);
    openCart();
    return;
  }
  if (event.target.closest("[data-ask]")) {
    const talle = sel.size ? ` (talle ${sel.size})` : "";
    const precio = p.price === null ? " Quería saber el precio y la disponibilidad." : "";
    openWhatsApp(`¡Hola DOHA STORE! Quería consultar por: ${p.name}${talle}.${precio}`);
  }
}

function needSize(card) {
  const row = $(".size-row", card);
  row.classList.remove("shake");
  void row.offsetWidth;
  row.classList.add("shake");
  showToast("Elegí un talle primero");
}

/* ---------- Galería de producto ---------- */
const viewer = $("[data-photo-viewer]");
function currentPhotos() { return state.photoProduct.gallery || [state.photoProduct.image]; }
function photoSourceLabel(source, realFallback = true) {
  return source === "retouched" ? "Foto retocada con IA" : source === "referential" ? "Imagen referencial con IA" : source === "campaign" ? "Imagen de campaña" : realFallback ? "Foto real" : "";
}
function viewLabel(p, index, src) {
  if (p.galleryLabels?.[index]) return p.galleryLabels[index];
  if (src.includes("-frente.")) return "Frente";
  if (src.includes("-espalda.")) return "Espalda";
  if (src.includes("-lateral.")) return "Lateral";
  if (src.includes("-detalle.")) return "Detalle";
  if (src.includes("-percha.")) return "En percha";
  return "Vista de la prenda";
}
function syncPhotos() {
  if (!state.photoProduct) return;
  const p = state.photoProduct;
  const list = currentPhotos();
  const index = state.photoIndex;
  $("[data-photo-title]").textContent = p.name;
  const source = photoSourceLabel(p.gallerySources?.[index] || p.imageSource);
  const view = viewLabel(p, index, list[index]);
  $("[data-photo-count]").textContent = [view, source, `Foto ${index + 1} de ${list.length}`].join(" · ");
  const image = $("[data-photo-image]");
  image.src = list[index];
  image.alt = `${p.name} · ${view}`;
  $("[data-photo-prev]").hidden = $("[data-photo-next]").hidden = list.length < 2;
  $("[data-photo-thumbs]").innerHTML = list.length > 1 ? list.map((src, i) =>
    `<button type="button" data-photo-index="${i}" aria-label="Ver ${esc(viewLabel(p, i, src))}" aria-pressed="${i === index}"><img src="${esc(src)}" alt="" width="64" height="64"><span>${esc(viewLabel(p, i, src))}</span></button>`).join("") : "";
}
function openPhotos(p) {
  state.photoProduct = p;
  state.photoIndex = 0;
  syncPhotos();
  viewer.showModal();
  document.body.classList.add("photo-open");
}
function stepPhoto(delta) {
  if (!viewer.open || !state.photoProduct) return;
  const count = currentPhotos().length;
  state.photoIndex = (state.photoIndex + delta + count) % count;
  syncPhotos();
}
function setupPhotos() {
  $("[data-photo-close]").addEventListener("click", () => viewer.close());
  $("[data-photo-prev]").addEventListener("click", () => stepPhoto(-1));
  $("[data-photo-next]").addEventListener("click", () => stepPhoto(1));
  $("[data-photo-thumbs]").addEventListener("click", event => {
    const target = event.target.closest("[data-photo-index]");
    if (target) { state.photoIndex = Number(target.dataset.photoIndex); syncPhotos(); }
  });
  viewer.addEventListener("close", () => { document.body.classList.remove("photo-open"); state.photoProduct = null; });
  viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); stepPhoto(e.key === "ArrowLeft" ? -1 : 1); }
  });
}

/* ---------- Carrusel ---------- */
function renderCarousel() {
  $("[data-carousel]").innerHTML = CATEGORIES.map(
    (c) => `
      <a class="cat-card" href="#productos" data-filter-link="${esc(c.name)}" draggable="false" aria-label="Ver ${esc(c.name)}">
        <img src="${esc(c.image)}" alt="${esc(c.alt)}" width="800" height="800" loading="lazy" draggable="false">
        <span class="cat-card__cta">Ver ${esc(c.name.toLowerCase())}<i aria-hidden="true">→</i></span>
      </a>`
  ).join("");
}

function setupCarousel() {
  const track = $("[data-carousel]");
  const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 18;
  $("[data-carousel-prev]").addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  $("[data-carousel-next]").addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));

  // Arrastrar con el mouse (en el celu ya se desliza con el dedo).
  let down = false, startX = 0, startLeft = 0, moved = false;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) { moved = true; track.classList.add("is-dragging"); }
    track.scrollLeft = startLeft - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    track.classList.remove("is-dragging");
  });
  track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") track.scrollBy({ left: step(), behavior: "smooth" });
    if (e.key === "ArrowLeft") track.scrollBy({ left: -step(), behavior: "smooth" });
  });
}

/* ---------- Efectos ---------- */
function setupTilt() {
  const stage = $("[data-tilt]");
  const card = $("[data-tilt-card]");
  if (!stage || !card || matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.classList.add("is-tilting");
    card.style.setProperty("--ry", `${x * 14}deg`);
    card.style.setProperty("--rx", `${-y * 12}deg`);
  });
  stage.addEventListener("pointerleave", () => {
    card.classList.remove("is-tilting");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--rx", "0deg");
  });
}

function setupReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) return items.forEach((el) => el.classList.add("is-in"));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  items.forEach((el) => io.observe(el));
}

function setupActiveNav() {
  const links = $$(".main-nav a");
  const targets = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  targets.forEach((t) => io.observe(t));
}

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function setFilter(name) {
  state.filter = name || "Todos";
  renderFilters();
  renderProducts();
}

/* ---------- Inicio ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderCarousel();
  renderFilters();
  renderProducts();
  renderCart();
  setupCarousel();
  setupPhotos();
  setupTilt();
  setupReveal();
  setupActiveNav();
  $("[data-year]").textContent = new Date().getFullYear();

  const header = $("[data-header]");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Delegación de eventos
  grid.addEventListener("click", onGridClick);
  grid.addEventListener("change", (e) => {
    if (e.target.matches('input[type="radio"]')) pick(e.target.closest("[data-product]").dataset.product).size = e.target.value;
  });
  $("[data-filters]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (b) setFilter(b.dataset.filter);
  });
  $("[data-search]").addEventListener("input", e => { state.query = e.target.value; renderProducts(); });
  $$("[data-filter-link]").forEach(l => l.addEventListener("click", () => {
    state.query = "";
    $("[data-search]").value = "";
    setFilter(l.dataset.filterLink);
  }));

  $$("[data-cart-open]").forEach((b) => b.addEventListener("click", openCart));
  $("[data-cart-close]").addEventListener("click", closeCart);
  $("[data-cart-overlay]").addEventListener("click", closeCart);
  $("[data-cart-clear]").addEventListener("click", () => { state.cart = []; persistCart(); renderCart(); showToast("Carrito vaciado"); });
  $("[data-cart-items]").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-cart-inc]"), dec = e.target.closest("[data-cart-dec]"), rm = e.target.closest("[data-cart-remove]");
    if (inc) changeQty(inc.dataset.cartInc, 1);
    if (dec) changeQty(dec.dataset.cartDec, -1);
    if (rm) { const i = state.cart.find((x) => cartKey(x) === rm.dataset.cartRemove); if (i) changeQty(cartKey(i), -i.quantity); }
  });
  $("[data-cart-form]").addEventListener("submit", checkout);

  $$("[data-whatsapp-general]").forEach((a) =>
    a.addEventListener("click", (e) => { e.preventDefault(); openWhatsApp(CONFIG.mensajeConsulta); })
  );

  const nav = $("[data-nav]"), toggle = $("[data-nav-toggle]");
  const closeNav = () => { document.body.classList.remove("nav-open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", String(document.body.classList.toggle("nav-open"))));
  $$("a", nav).forEach((a) => a.addEventListener("click", closeNav));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeCart(); closeNav(); } });
});
