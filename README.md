# 🎸 Vinilos AF

Tienda web de discos de vinilo de rock clásico, hecha con **HTML, CSS y JavaScript puros** (sin librerías ni frameworks).

🔗 **Ver en línea:** https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/

## Qué incluye

- Portadas y vinilos dibujados solo con **CSS**
- **Clic en el disco**: el vinilo sale de la funda, gira y muestra el precio
- **Carrito de compras** lateral con cantidades, total y botón de vaciar
- El carrito se **conserva al recargar** (`localStorage`)
- **Filtros por artista** generados automáticamente
- Diseño **responsive** (celular, tablet y computador)
- Accesible con teclado (Tab, Enter y Escape para cerrar el carrito)

## Estructura

```
vinilos-af/
├── index.html
├── css/style.css
├── js/script.js
└── README.md
```

## Cómo agregar más discos

Abre `js/script.js` y agrega un objeto al arreglo `discos`:

```js
{ id: 13, artista: "Artista", titulo: "Álbum", anio: 1990, precio: 180000, c1: "#336699", c2: "#001122" }
```

El `id` no se puede repetir. `c1` y `c2` son los colores de la portada.

## Conceptos que se practican

| Archivo | Conceptos |
|---|---|
| `index.html` | Estructura semántica, accesibilidad básica |
| `style.css` | Variables, Grid, Flexbox, animaciones, transiciones, responsive |
| `script.js` | Arreglos de objetos, DOM, eventos, `find`/`filter`, `localStorage` |

## ¿Y una base de datos (SQL)?

Esta versión no usa SQL porque GitHub Pages solo publica páginas estáticas. Para guardar discos, usuarios o pedidos reales se necesita un **servidor** (por ejemplo Node.js + MySQL/PostgreSQL), que sería la siguiente etapa del proyecto.

## Autor

Nombre del estudiante o docente · Curso de Programación Web
