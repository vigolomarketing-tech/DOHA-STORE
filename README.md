# DOHA STORE

Tienda web de streetwear argentino. HTML + CSS + JavaScript, sin build: se abre con doble clic y se publica en GitHub Pages.

## Dónde se edita todo
- `data.js`: WhatsApp, promo, categorías, productos, precios, talles y fotos.
- Fotos: `assets/imagenes-productos/` (nombres sin tildes ni espacios, de preferencia `.webp`).
- Productos con `price: null` se muestran como "Consultar" y se piden por WhatsApp (sin carrito).
- `PENDIENTE`: precios de tops crop y pantalones; confirmar el WhatsApp de ventas.

## Funciones
Catálogo con filtros, carrusel de categorías, carrito con promo automática (2 remeras por $ 40.000) y pedido por WhatsApp con nombre y localidad.

## Catálogo y promoción
- Todas las remeras: $25.000 ARS. Cada par de remeras, incluso si son modelos o talles diferentes, cuesta $40.000.
- Las demás categorías conservan sus propios precios o consulta. Los talles y stock se confirman por WhatsApp.
- Las fotos reales seleccionadas están optimizadas en WebP, sin metadatos EXIF, en `assets/imagenes-productos/real/`; sus galerías se declaran en `data.js`. La campaña usa fotos distintas en `assets/campana/`. Se unificó Blanca Box/Lámpara, que mostraba el mismo diseño, y se sumaron pantalones negro y oscuro estampado de la sesión.

## Dominio propio
Cuando esté comprado, configurar el dominio personalizado en GitHub Pages (Settings → Pages) y los registros DNS según la guía oficial de GitHub. Actualizar canonical/URL y OG URL en `index.html`, comprobar HTTPS y confirmar el WhatsApp de ventas y la disponibilidad de las prendas antes de lanzar. No incluye pago online integrado: el pedido se cierra por WhatsApp.

### Imágenes de catálogo
- Sesión de fotos real: `assets/imagenes-productos/real/` (prioritaria).
- Prendas aisladas: `assets/imagenes-productos/prendas/`, con retoque IA de fotos de producto originales o vista referencial recortada de diseños anteriores. Las fichas indican la fuente.
- Se mantuvieron precios, categorías, talles de consulta y promo.

- La portada editorial prioriza la colección y la identidad de la marca; la promoción aparece en el catálogo y se aplica en el carrito.
- Las remeras Palmeras, Celeste, Verde Oliva, Bordó y Box Azul muestran primero su frente y después su espalda. Los frentes se retocaron desde las fotos originales; en la Blanca Palmeras se reconstruyó la vista desplegada desde la referencia de la prenda doblada, marcada como referencial.
