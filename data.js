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
const GARMENT = IMG + "prendas/";
const photos = (...names) => names.map(name => REAL + name + ".webp");

// Categorías del carrusel: usan la foto de un producto como portada.
const CATEGORIES = [
  { name: "Remeras", image: REAL + "remera-negra-box-frente.webp", alt: "Remeras DOHA" },
  { name: "Mujer", image: "assets/campana/categorias-mujer.webp", alt: "Ropa de DOHA en modelo" },
  { name: "Camisas", image: GARMENT + "camisa-cuadros-corta.webp", alt: "Camisas DOHA" },
  { name: "Pantalones", image: "assets/campana/categorias-pantalones.webp", alt: "Pantalones DOHA" },
  { name: "Shorts", image: GARMENT + "short-blanco.webp", alt: "Shorts DOHA" },
  { name: "Musculosas", image: GARMENT + "musculosa-gris.webp", alt: "Musculosas DOHA" },
  { name: "Pilusos", image: GARMENT + "piluso-doha.webp", alt: "Pilusos DOHA" },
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
  { id: "remera-blanca-basica", name: "Remera Blanca Básica", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-blanca-basica.webp", imageSource: "referential", gallery: [GARMENT + "remera-blanca-basica.webp"], galleryLabels: ["Vista de la prenda"], sizes: S4 },
  { id: "remera-blanca-logo", name: "Remera Blanca Logo DOHA", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-blanca-logo.webp", imageSource: "retouched", gallery: [GARMENT + "remera-blanca-logo.webp", GARMENT + "remera-blanca-logo-espalda.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  { id: "remera-blanca-palmeras", name: "Remera Blanca Palmeras", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-blanca-palmeras-frente.webp", imageSource: "retouched", gallery: [GARMENT + "remera-blanca-palmeras-frente.webp", GARMENT + "remera-blanca-palmeras-espalda.webp"], galleryLabels: ["Frente", "Espalda"], gallerySources: ["referential", "retouched"], sizes: S4 },
  { id: "henley-blanca", name: "Remera Henley Blanca", price: 25000, category: "Remeras", promo: true, image: GARMENT + "henley-blanca.webp", imageSource: "retouched", gallery: [GARMENT + "henley-blanca.webp", GARMENT + "henley-blanca-espalda.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  { id: "henley-verde", name: "Remera Henley Verde", price: 25000, category: "Remeras", promo: true, image: GARMENT + "henley-verde.webp", imageSource: "retouched", gallery: [GARMENT + "henley-verde.webp", GARMENT + "henley-verde-espalda.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  { id: "remera-negra", name: "Remera Negra Logo DOHA", price: 25000, category: "Remeras", alsoCategories: ["Mujer"], promo: true, image: REAL + "remera-negra-logo-frente.webp", gallery: photos("remera-negra-logo-frente", "remera-negra-logo-lateral", "remera-negra-logo-detalle"), sizes: S4 },
  { id: "remera-gris-melange", name: "Remera Gris Melange", price: 25000, category: "Remeras", promo: true, image: REAL + "remera-gris-melange-frente.webp", gallery: photos("remera-gris-melange-frente", "remera-gris-melange-espalda", "remera-gris-melange-detalle", "remera-gris-melange-percha"), sizes: S4 },
  { id: "remera-azul-marino", name: "Remera Azul Marino", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-azul-marino.webp", imageSource: "retouched", gallery: [GARMENT + "remera-azul-marino.webp", GARMENT + "remera-azul-marino-espalda.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  { id: "remera-azul-box", name: "Remera Azul Marino Box", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-azul-box-frente.webp", imageSource: "retouched", gallery: [GARMENT + "remera-azul-box-frente.webp", GARMENT + "remera-azul-box.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  { id: "remera-azul-palmeras", name: "Remera Azul Marino Palmeras", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-azul-palmeras-frente.webp", imageSource: "retouched", gallery: [GARMENT + "remera-azul-palmeras-frente.webp", GARMENT + "remera-azul-palmeras.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  { id: "remera-celeste", name: "Remera Celeste", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-celeste-frente.webp", imageSource: "retouched", gallery: [GARMENT + "remera-celeste-frente.webp", GARMENT + "remera-celeste.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  { id: "remera-verde-oliva", name: "Remera Verde Oliva", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-verde-oliva-frente.webp", imageSource: "retouched", gallery: [GARMENT + "remera-verde-oliva-frente.webp", GARMENT + "remera-verde-oliva.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  { id: "remera-bordo", name: "Remera Bordó", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-bordo-frente.webp", imageSource: "retouched", gallery: [GARMENT + "remera-bordo-frente.webp", GARMENT + "remera-bordo.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  { id: "remera-beige-palmeras", name: "Remera Beige Palmeras", price: 25000, category: "Remeras", promo: true, image: GARMENT + "remera-beige-palmeras-frente.webp", imageSource: "retouched", gallery: [GARMENT + "remera-beige-palmeras-frente.webp", GARMENT + "remera-beige-palmeras.webp"], galleryLabels: ["Frente", "Espalda"], sizes: S4 },
  // Todas las remeras, incluida la manga larga, participan de la promo.
  { id: "manga-larga-azul", name: "Remera Manga Larga Azul Marino", price: 25000, category: "Remeras", promo: true, image: GARMENT + "manga-larga-azul.webp", imageSource: "referential", gallery: [GARMENT + "manga-larga-azul.webp"], galleryLabels: ["Vista de la prenda"], sizes: S4 },

  // Mujer
  { id: "remera-mujer-blanca", name: "Remera Mujer Blanca", price: 25000, category: "Mujer", promo: true, image: GARMENT + "remera-mujer-blanca.webp", imageSource: "referential", gallery: [GARMENT + "remera-mujer-blanca.webp"], galleryLabels: ["Vista de la prenda"], sizes: ["XS", "S", "M", "L"] },
  // PENDIENTE CLIENTE: confirmar precio de los tops crop.
  { id: "crop-celeste-palmeras", name: "Top Crop Celeste Palmeras", price: null, category: "Mujer", image: GARMENT + "crop-celeste-palmeras.webp", imageSource: "referential", gallery: [GARMENT + "crop-celeste-palmeras.webp", GARMENT + "crop-celeste-palmeras-espalda.webp"], galleryLabels: ["Frente", "Espalda"], sizes: ["XS", "S", "M", "L"] },
  { id: "crop-blanco", name: "Top Crop Blanco", price: null, category: "Mujer", image: GARMENT + "crop-blanco.webp", imageSource: "retouched", gallery: [GARMENT + "crop-blanco.webp", GARMENT + "crop-blanco-espalda.webp"], galleryLabels: ["Frente", "Espalda"], sizes: ["XS", "S", "M", "L"] },

  // Camisas
  { id: "camisa-cuadros-corta", name: "Camisa a Cuadros Manga Corta", price: 70000, category: "Camisas", image: GARMENT + "camisa-cuadros-corta.webp", imageSource: "retouched", gallery: [GARMENT + "camisa-cuadros-corta.webp"], galleryLabels: ["Frente"], sizes: S4 },
  { id: "camisa-cuadros-larga", name: "Camisa a Cuadros Manga Larga", price: 70000, category: "Camisas", image: GARMENT + "camisa-cuadros-larga.webp", imageSource: "referential", gallery: [GARMENT + "camisa-cuadros-larga.webp"], galleryLabels: ["Vista de la prenda"], sizes: S4 },

  // Pantalones — PENDIENTE CLIENTE: confirmar precios.
  { id: "pantalon-cargo-beige", name: "Pantalón Cargo Jogger Beige", price: null, category: "Pantalones", image: REAL + "pantalon-cargo-beige-frente.webp", gallery: photos("pantalon-cargo-beige-frente", "pantalon-cargo-beige-lateral", "pantalon-cargo-beige-espalda"), sizes: ["S", "M", "L", "XL"] },
  { id: "pantalon-cargo-jean", name: "Pantalón Cargo Jogger Jean", price: null, category: "Pantalones", image: REAL + "pantalon-cargo-jean-frente.webp", gallery: photos("pantalon-cargo-jean-frente", "pantalon-cargo-jean-look"), sizes: ["S", "M", "L", "XL"] },

  { id: "pantalon-cargo-crema", name: "Pantalón Cargo Beige Claro", price: null, category: "Pantalones", image: REAL + "pantalon-cargo-crema-frente.webp", gallery: photos("pantalon-cargo-crema-frente", "pantalon-cargo-crema-look"), sizes: S4 },

  { id: "pantalon-cargo-negro", name: "Pantalón Cargo Negro", price: null, category: "Pantalones", image: REAL + "pantalon-cargo-negro-frente.webp", gallery: photos("pantalon-cargo-negro-frente", "pantalon-cargo-negro-espalda"), sizes: S4 },
  { id: "pantalon-oscuro-estampado", name: "Pantalón Oscuro Estampado", price: null, category: "Pantalones", image: REAL + "pantalon-oscuro-estampado-frente.webp", gallery: photos("pantalon-oscuro-estampado-frente", "pantalon-oscuro-estampado-espalda"), sizes: S4 },

  // Shorts
  { id: "short-blanco", name: "Short Blanco", price: 20000, category: "Shorts", image: GARMENT + "short-blanco.webp", imageSource: "retouched", gallery: [GARMENT + "short-blanco.webp"], galleryLabels: ["Frente"], sizes: S4 },

  // Musculosas
  { id: "musculosa-gris", name: "Musculosa Gris", price: 24000, category: "Musculosas", image: GARMENT + "musculosa-gris.webp", imageSource: "retouched", gallery: [GARMENT + "musculosa-gris.webp"], galleryLabels: ["Frente"], sizes: S4 },

  { id: "piluso-doha", name: "Piluso DOHA", price: 22000, category: "Pilusos", image: GARMENT + "piluso-doha.webp", imageSource: "campaign", gallery: [GARMENT + "piluso-doha.webp"], galleryLabels: ["Vista de la prenda"], sizes: ["Único"] },
];

// Priorizar las prendas de la sesión de fotos en el catálogo general.
const imageRank = p => !p.imageSource ? 0 : p.imageSource === "retouched" ? 1 : 2;
PRODUCTS.sort((a, b) => imageRank(a) - imageRank(b));
