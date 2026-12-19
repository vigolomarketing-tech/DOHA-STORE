// ===== DOHA STORE — todo el contenido editable está acá =====
// Para cambiar precios, talles o fotos tocá solo este archivo.
const CONFIG = {
  nombre: "DOHA STORE",
  // PENDIENTE CLIENTE: confirmar que este es el WhatsApp de ventas (formato 549 + área + número).
  whatsapp: "5491128074105",
  instagram: "https://www.instagram.com/doha.storeok/",
  instagramUser: "@doha.storeok",
  // Promo: cada 2 prendas con "promo: true" se descuentan $ 10.000 (2 por $ 40.000).
  promo: { cantidad: 2, precio: 40000, descuentoPorPar: 10000 },
  mensajeConsulta: "¡Hola DOHA STORE! Vi la web y quería hacerles una consulta sobre la colección.",
};

const IMG = "assets/imagenes-productos/";
const REAL = IMG + "real/";
const photos = (...names) => names.map(name => REAL + name + ".webp");

// Categorías del carrusel: usan la foto de un producto como portada.
const CATEGORIES = [
  { name: "Remeras", image: "assets/campana/categorias-remeras.webp", alt: "Remeras DOHA" },
  { name: "Mujer", image: "assets/campana/categorias-mujer.webp", alt: "Ropa de DOHA en modelo" },
  { name: "Camisas", image: IMG + "camisa-cuadros-larga.webp", alt: "Camisas DOHA" },
  { name: "Pantalones", image: "assets/campana/categorias-pantalones.webp", alt: "Pantalones DOHA" },
  { name: "Shorts", image: IMG + "short-blanco.webp", alt: "Shorts DOHA" },
  { name: "Musculosas", image: IMG + "musculosa-gris.webp", alt: "Musculosas DOHA" },
  { name: "Pilusos", image: IMG + "piluso-doha.webp", alt: "Pilusos DOHA" },
];

// Los talles son opciones de consulta; se confirma disponibilidad con DOHA por WhatsApp.
// price: null => se muestra "Consultar" y se pide por WhatsApp (sin carrito).
// promo: true => entra en la promo 2 por $ 40.000.
// Para reemplazar una foto: guardá la nueva en assets/imagenes-productos/ (sin tildes ni espacios) y cambiá "image".
const S4 = ["S", "M", "L", "XL"];
const PRODUCTS = [
  // Drop fotografiado: cada modelo tiene una galería propia, sin repetir tomas.
  { id: "remera-negra-box", name: "Remera Negra Box DOHA", price: 25000, category: "Remeras", promo: true, image: REAL + "remera-negra-box-frente.webp", gallery: photos("remera-negra-box-frente", "remera-negra-box-espalda", "remera-negra-box-detalle"), sizes: S4 },
  { id: "remera-blanca-box", name: "Remera Blanca Box · Lámpara DOHA", price: 25000, category: "Mujer", promo: true, image: REAL + "remera-blanca-box-frente.webp", gallery: photos("remera-blanca-box-frente", "remera-blanca-box-espalda"), sizes: ["XS", "S", "M", "L", "XL"] },
  { id: "henley-negra", name: "Remera Henley Negra", price: 25000, category: "Remeras", promo: true, image: REAL + "henley-negra-frente.webp", gallery: photos("henley-negra-frente", "henley-negra-espalda", "henley-negra-detalle"), sizes: S4 },
  { id: "remera-negra-oversize", name: "Remera Negra Oversize Lisa", price: 25000, category: "Remeras", promo: true, image: REAL + "remera-negra-oversize-frente.webp", gallery: photos("remera-negra-oversize-frente", "remera-negra-oversize-lateral"), sizes: S4 },

  // Remeras
  { id: "remera-blanca-basica", name: "Remera Blanca Básica", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-blanca-basica.webp", sizes: S4 },
  { id: "remera-blanca-logo", name: "Remera Blanca Logo DOHA", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-blanca-logo.webp", sizes: S4 },
  { id: "remera-blanca-palmeras", name: "Remera Blanca Palmeras", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-blanca-palmeras.webp", sizes: S4 },
  { id: "henley-blanca", name: "Remera Henley Blanca", price: 25000, category: "Remeras", promo: true, image: IMG + "henley-blanca.webp", sizes: S4 },
  { id: "henley-verde", name: "Remera Henley Verde", price: 25000, category: "Remeras", promo: true, image: IMG + "henley-verde.webp", sizes: S4 },
  { id: "remera-negra", name: "Remera Negra Logo DOHA", price: 25000, category: "Remeras", alsoCategories: ["Mujer"], promo: true, image: REAL + "remera-negra-logo-frente.webp", gallery: photos("remera-negra-logo-frente", "remera-negra-logo-lateral", "remera-negra-logo-detalle"), sizes: S4 },
  { id: "remera-gris-melange", name: "Remera Gris Melange", price: 25000, category: "Remeras", promo: true, image: REAL + "remera-gris-melange-frente.webp", gallery: photos("remera-gris-melange-frente", "remera-gris-melange-espalda", "remera-gris-melange-detalle", "remera-gris-melange-percha"), sizes: S4 },
  { id: "remera-azul-marino", name: "Remera Azul Marino", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-azul-marino.webp", sizes: S4 },
  { id: "remera-azul-box", name: "Remera Azul Marino Box", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-azul-box.webp", sizes: S4 },
  { id: "remera-azul-palmeras", name: "Remera Azul Marino Palmeras", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-azul-palmeras.webp", sizes: S4 },
  { id: "remera-celeste", name: "Remera Celeste", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-celeste.webp", sizes: S4 },
  { id: "remera-verde-oliva", name: "Remera Verde Oliva", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-verde-oliva.webp", sizes: S4 },
  { id: "remera-bordo", name: "Remera Bordó", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-bordo.webp", sizes: S4 },
  { id: "remera-beige-palmeras", name: "Remera Beige Palmeras", price: 25000, category: "Remeras", promo: true, image: IMG + "remera-beige-palmeras.webp", sizes: S4 },
  // Todas las remeras, incluida la manga larga, participan de la promo.
  { id: "manga-larga-azul", name: "Remera Manga Larga Azul Marino", price: 25000, category: "Remeras", promo: true, image: IMG + "manga-larga-azul.webp", sizes: S4 },

  // Mujer
  { id: "remera-mujer-blanca", name: "Remera Mujer Blanca", price: 25000, category: "Mujer", promo: true, image: IMG + "remera-mujer-blanca.webp", sizes: ["XS", "S", "M", "L"] },
  // PENDIENTE CLIENTE: confirmar precio de los tops crop.
  { id: "crop-celeste-palmeras", name: "Top Crop Celeste Palmeras", price: null, category: "Mujer", image: IMG + "crop-celeste-palmeras.webp", sizes: ["XS", "S", "M", "L"] },
  { id: "crop-blanco", name: "Top Crop Blanco", price: null, category: "Mujer", image: IMG + "crop-blanco.webp", sizes: ["XS", "S", "M", "L"] },

  // Camisas
  { id: "camisa-cuadros-corta", name: "Camisa a Cuadros Manga Corta", price: 70000, category: "Camisas", image: IMG + "camisa-cuadros-corta.webp", sizes: S4 },
  { id: "camisa-cuadros-larga", name: "Camisa a Cuadros Manga Larga", price: 70000, category: "Camisas", image: IMG + "camisa-cuadros-larga.webp", sizes: S4 },

  // Pantalones — PENDIENTE CLIENTE: confirmar precios.
  { id: "pantalon-cargo-beige", name: "Pantalón Cargo Jogger Beige", price: null, category: "Pantalones", image: REAL + "pantalon-cargo-beige-frente.webp", gallery: photos("pantalon-cargo-beige-frente", "pantalon-cargo-beige-lateral", "pantalon-cargo-beige-espalda"), sizes: ["S", "M", "L", "XL"] },
  { id: "pantalon-cargo-jean", name: "Pantalón Cargo Jogger Jean", price: null, category: "Pantalones", image: REAL + "pantalon-cargo-jean-frente.webp", gallery: photos("pantalon-cargo-jean-frente", "pantalon-cargo-jean-look"), sizes: ["S", "M", "L", "XL"] },

  { id: "pantalon-cargo-crema", name: "Pantalón Cargo Beige Claro", price: null, category: "Pantalones", image: REAL + "pantalon-cargo-crema-frente.webp", gallery: photos("pantalon-cargo-crema-frente", "pantalon-cargo-crema-look"), sizes: S4 },

  { id: "pantalon-cargo-negro", name: "Pantalón Cargo Negro", price: null, category: "Pantalones", image: REAL + "pantalon-cargo-negro-frente.webp", gallery: photos("pantalon-cargo-negro-frente", "pantalon-cargo-negro-espalda"), sizes: S4 },
  { id: "pantalon-oscuro-estampado", name: "Pantalón Oscuro Estampado", price: null, category: "Pantalones", image: REAL + "pantalon-oscuro-estampado-frente.webp", gallery: photos("pantalon-oscuro-estampado-frente", "pantalon-oscuro-estampado-espalda"), sizes: S4 },

  // Shorts
  { id: "short-blanco", name: "Short Blanco", price: 20000, category: "Shorts", image: IMG + "short-blanco.webp", sizes: S4 },

  // Musculosas
  { id: "musculosa-gris", name: "Musculosa Gris", price: 24000, category: "Musculosas", image: IMG + "musculosa-gris.webp", sizes: S4 },

  { id: "piluso-doha", name: "Piluso DOHA", price: 22000, category: "Pilusos", image: IMG + "piluso-doha.webp", sizes: ["Único"] },
];

// Priorizar las prendas de la sesión de fotos en el catálogo general.
PRODUCTS.sort((a, b) => Number(Boolean(b.gallery)) - Number(Boolean(a.gallery)));
