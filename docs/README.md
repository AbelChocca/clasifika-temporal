# Clasifika

Sitio web responsive (HTML, CSS y JavaScript) de **Clasifika**, una solución que ayuda a clasificar residuos domésticos a partir de una foto e indica en qué contenedor desecharlos y cómo prepararlos.
Proyecto del curso HCI for UX Design (UPC, ciclo 2026-20) · Grupo 03.

## Cómo ejecutarlo
- En línea: abre la URL de GitHub Pages indicada en el informe (Capítulo V, sección 5.6).
- Local: abre la carpeta en Visual Studio Code y ejecuta `pages/index.html` con la extensión Live Server (o abre `index.html` de la raíz).

## Estructura
| Carpeta / archivo | Contenido |
|---|---|
| `index.html` | Redirige a `pages/index.html` (necesario para GitHub Pages) |
| `pages/` | Páginas HTML: index, escanear, resultado, corregir, historial, detalle, puntos y ayuda |
| `css/styles.css` | Estilos (variables de color de la guía de estilos al inicio) |
| `js/main.js` | Menú móvil, datos de ejemplo y la lógica de cada pantalla |
| `assets/images/` | Imágenes de la solución |
| `assets/icons/` | Íconos |
| `docs/` | Documentación |
| `favicon.ico` | Ícono del sitio |

## Notas de la versión
- El reconocimiento de imagen está **simulado** (modo demostración): el modelo real aún no está conectado.
- Los puntos de reciclaje y los escaneos de ejemplo son **datos de prueba**.
- El historial se guarda solo en el navegador del usuario (`localStorage`); no se envía a ningún servidor.
- No requiere registro ni instalación.

## Créditos
Equipo Clasifika · Grupo 03 · UPC 2026-20.
