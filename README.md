# Debak Dogs · Prototipo funcional

Abre `index.html` en el navegador (doble clic). No necesita instalación ni servidor.

## Estructura
- `index.html` – página principal; carga los archivos en orden.
- `css/estilos.css` – estilos y paleta (modo claro y oscuro).
- `js/utilidades.js` – formato de dinero/hora, cálculo de totales, stock, bitácora, avisos y ventanas.
- `js/datos.js` – datos de ejemplo (insumos, productos, modificadores, permisos por rol) y estado global.
- `js/vistas/` – una pantalla por archivo: `pedido`, `cocina`, `caja`, `inventario`, `menu`, `reportes`, `bitacora`.
- `js/acciones/` – la lógica de cada módulo: `pedido` (cobro y ticket), `cocina`, `caja` (apertura y corte), `inventario`, `menu`.
- `js/app.js` – navegación, cambio de rol y arranque. Debe cargarse al final.

## Notas
- Los datos viven en memoria: al recargar la página se reinician.
- Clave de autorización del Dueño para cancelaciones (demo): `1234`.
- Para agregar una pantalla: crea `js/vistas/x.js` con `V.x=function(){...}`, agrégala a `NAV` y `R` en `datos.js` y añade su `<script>` en `index.html`.
