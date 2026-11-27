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

// Categorías del carrusel (la imagen vive en assets/imagenes-productos/).
const CATEGORIES = [
  { name: "Remeras", image: "assets/imagenes-productos/category-remeras.webp", alt: "Remeras DOHA" },
  { name: "Musculosas", image: "assets/imagenes-productos/category-musculosas.webp", alt: "Musculosas DOHA" },
  { name: "Pilusos", image: "assets/imagenes-productos/category-pilusos.webp", alt: "Pilusos DOHA" },
  { name: "Mujer", image: "assets/imagenes-productos/category-mujer.webp", alt: "Ropa de mujer DOHA" },
  { name: "Camisas", image: "assets/imagenes-productos/category-camisas.webp", alt: "Camisas DOHA" },
  { name: "Shorts", image: "assets/imagenes-productos/category-shorts.webp", alt: "Shorts DOHA" },
];

// Para reemplazar una foto: guardá la nueva en assets/imagenes-productos/ (sin tildes ni espacios) y cambiá "image".
const PRODUCTS = [
  { id: "remera-doha-black", name: "Remera DOHA Black", price: 30000, category: "Remeras", promo: true,
    image: "assets/imagenes-productos/product-remera-black.webp", sizes: ["S", "M", "L", "XL"] },
  { id: "remera-doha-white", name: "Remera DOHA White", price: 30000, category: "Remeras", promo: true,
    image: "assets/imagenes-productos/product-remera-white.webp", sizes: ["S", "M", "L", "XL"] },
  { id: "remera-mujer-doha", name: "Remera Mujer DOHA", price: 30000, category: "Mujer", promo: true,
    image: "assets/imagenes-productos/product-mujer.webp", sizes: ["XS", "S", "M", "L"] },
  { id: "musculosa-doha", name: "Musculosa DOHA", price: 24000, category: "Musculosas",
    image: "assets/imagenes-productos/product-musculosa.webp", sizes: ["S", "M", "L", "XL"] },
  { id: "piluso-doha", name: "Piluso DOHA", price: 22000, category: "Pilusos",
    image: "assets/imagenes-productos/product-piluso.webp", sizes: ["Único"] },
  // PENDIENTE CLIENTE: reemplazar estas dos imágenes por las fotos reales.
  { id: "camisa-doha", name: "Camisa DOHA", price: 70000, category: "Camisas",
    image: "assets/imagenes-productos/product-camisa.webp", sizes: ["S", "M", "L", "XL"] },
  { id: "short-doha", name: "Short DOHA", price: 20000, category: "Shorts",
    image: "assets/imagenes-productos/product-short.webp", sizes: ["S", "M", "L", "XL"] },
];
