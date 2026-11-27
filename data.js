// ===== DOHA STORE — todo el contenido editable está acá =====
// Para cambiar precios, talles o fotos tocá solo este archivo.
const CONFIG = {
  nombre: "DOHA STORE",
  // PENDIENTE CLIENTE: confirmar que este es el WhatsApp de ventas (formato 549 + área + número).
  whatsapp: "5491128074105",
  instagram: "https://www.instagram.com/doha.storeok/",
  instagramUser: "@doha.storeok",
  // Promo: cada 2 prendas con "promo: true" se descuentan $ 10.000 (2 por $ 50.000).
  promo: { cantidad: 2, precio: 50000, descuentoPorPar: 10000 },
  mensajeConsulta: "¡Hola DOHA STORE! Vi la web y quería hacerles una consulta sobre la colección.",
};

const IMG = "assets/imagenes-productos/";

// Categorías del carrusel: usan la foto de un producto como portada.
const CATEGORIES = [
  { name: "Remeras", image: IMG + "remera-azul-box.webp", alt: "Remeras DOHA" },
  { name: "Mujer", image: IMG + "crop-celeste-palmeras.webp", alt: "Ropa de mujer DOHA" },
  { name: "Camisas", image: IMG + "camisa-cuadros-larga.webp", alt: "Camisas DOHA" },
  { name: "Pantalones", image: IMG + "pantalon-cargo-beige.webp", alt: "Pantalones DOHA" },
  { name: "Shorts", image: IMG + "short-blanco.webp", alt: "Shorts DOHA" },
  { name: "Musculosas", image: IMG + "musculosa-gris.webp", alt: "Musculosas DOHA" },
  { name: "Pilusos", image: IMG + "product-piluso.webp", alt: "Pilusos DOHA" },
];

// price: null => se muestra "Consultar" y se pide por WhatsApp (sin carrito).
// promo: true => entra en la promo 2 por $ 50.000.
// Para reemplazar una foto: guardá la nueva en assets/imagenes-productos/ (sin tildes ni espacios) y cambiá "image".
const S4 = ["S", "M", "L", "XL"];
const PRODUCTS = [
  // Remeras
  { id: "remera-blanca-basica", name: "Remera Blanca Básica", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-blanca-basica.webp", sizes: S4 },
  { id: "remera-blanca-logo", name: "Remera Blanca Logo DOHA", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-blanca-logo.webp", sizes: S4 },
  { id: "remera-blanca-palmeras", name: "Remera Blanca Palmeras", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-blanca-palmeras.webp", sizes: S4 },
  { id: "remera-blanca-lampara", name: "Remera Blanca Lámpara", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-blanca-lampara.webp", sizes: S4 },
  { id: "henley-blanca", name: "Remera Henley Blanca", price: 30000, category: "Remeras", promo: true, image: IMG + "henley-blanca.webp", sizes: S4 },
  { id: "henley-verde", name: "Remera Henley Verde", price: 30000, category: "Remeras", promo: true, image: IMG + "henley-verde.webp", sizes: S4 },
  { id: "remera-negra", name: "Remera Negra", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-negra.webp", sizes: S4 },
  { id: "remera-gris-melange", name: "Remera Gris Melange", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-gris-melange.webp", sizes: S4 },
  { id: "remera-azul-marino", name: "Remera Azul Marino", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-azul-marino.webp", sizes: S4 },
  { id: "remera-azul-box", name: "Remera Azul Marino Box", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-azul-box.webp", sizes: S4 },
  { id: "remera-azul-palmeras", name: "Remera Azul Marino Palmeras", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-azul-palmeras.webp", sizes: S4 },
  { id: "remera-celeste", name: "Remera Celeste", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-celeste.webp", sizes: S4 },
  { id: "remera-verde-oliva", name: "Remera Verde Oliva", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-verde-oliva.webp", sizes: S4 },
  { id: "remera-bordo", name: "Remera Bordó", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-bordo.webp", sizes: S4 },
  { id: "remera-beige-palmeras", name: "Remera Beige Palmeras", price: 30000, category: "Remeras", promo: true, image: IMG + "remera-beige-palmeras.webp", sizes: S4 },
  // PENDIENTE CLIENTE: confirmar precio de la manga larga.
  { id: "manga-larga-azul", name: "Remera Manga Larga Azul Marino", price: null, category: "Remeras", image: IMG + "manga-larga-azul.webp", sizes: S4 },

  // Mujer
  { id: "remera-mujer-blanca", name: "Remera Mujer Blanca", price: 30000, category: "Mujer", promo: true, image: IMG + "remera-mujer-blanca.webp", sizes: ["XS", "S", "M", "L"] },
  // PENDIENTE CLIENTE: confirmar precio de los tops crop.
  { id: "crop-celeste-palmeras", name: "Top Crop Celeste Palmeras", price: null, category: "Mujer", image: IMG + "crop-celeste-palmeras.webp", sizes: ["XS", "S", "M", "L"] },
  { id: "crop-blanco", name: "Top Crop Blanco", price: null, category: "Mujer", image: IMG + "crop-blanco.webp", sizes: ["XS", "S", "M", "L"] },

  // Camisas
  { id: "camisa-cuadros-corta", name: "Camisa a Cuadros Manga Corta", price: 70000, category: "Camisas", image: IMG + "camisa-cuadros-corta.webp", sizes: S4 },
  { id: "camisa-cuadros-larga", name: "Camisa a Cuadros Manga Larga", price: 70000, category: "Camisas", image: IMG + "camisa-cuadros-larga.webp", sizes: S4 },

  // Pantalones — PENDIENTE CLIENTE: confirmar precios.
  { id: "pantalon-cargo-beige", name: "Pantalón Cargo Jogger Beige", price: null, category: "Pantalones", image: IMG + "pantalon-cargo-beige.webp", sizes: ["S", "M", "L", "XL"] },
  { id: "pantalon-cargo-jean", name: "Pantalón Cargo Jogger Jean", price: null, category: "Pantalones", image: IMG + "pantalon-cargo-jean.webp", sizes: ["S", "M", "L", "XL"] },

  // Shorts
  { id: "short-blanco", name: "Short Blanco", price: 20000, category: "Shorts", image: IMG + "short-blanco.webp", sizes: S4 },

  // Musculosas
  { id: "musculosa-gris", name: "Musculosa Gris", price: 24000, category: "Musculosas", image: IMG + "musculosa-gris.webp", sizes: S4 },

  // Pilusos — PENDIENTE CLIENTE: reemplazar por foto real.
  { id: "piluso-doha", name: "Piluso DOHA", price: 22000, category: "Pilusos", image: IMG + "product-piluso.webp", sizes: ["Único"] },
];
