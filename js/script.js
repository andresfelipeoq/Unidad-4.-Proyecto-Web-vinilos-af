// ===== 1. Datos: un arreglo de objetos (aquí agregas más discos) =====
const discos = [
  { id: 1,  artista: "Metallica",        titulo: "Master of Puppets",        anio: 1986, precio: 189000, c1: "#7a1f1f", c2: "#1a0a0a" },
  { id: 2,  artista: "Bon Jovi",         titulo: "Slippery When Wet",        anio: 1986, precio: 165000, c1: "#1f6f8b", c2: "#0b1d26" },
  { id: 3,  artista: "The Beatles",      titulo: "Abbey Road",               anio: 1969, precio: 210000, c1: "#3b82c4", c2: "#14283d" },
  { id: 4,  artista: "Led Zeppelin",     titulo: "Led Zeppelin IV",          anio: 1971, precio: 195000, c1: "#8a6d3b", c2: "#2a1f0d" },
  { id: 5,  artista: "Pink Floyd",       titulo: "The Dark Side of the Moon",anio: 1973, precio: 220000, c1: "#5b3fa0", c2: "#120a24" },
  { id: 6,  artista: "Queen",            titulo: "A Night at the Opera",     anio: 1975, precio: 185000, c1: "#b8860b", c2: "#2b1c00" },
  { id: 7,  artista: "AC/DC",            titulo: "Back in Black",            anio: 1980, precio: 175000, c1: "#2b2b2b", c2: "#000000" },
  { id: 8,  artista: "Nirvana",          titulo: "Nevermind",                anio: 1991, precio: 170000, c1: "#2a9d8f", c2: "#0a2a27" },
  { id: 9,  artista: "Guns N' Roses",    titulo: "Appetite for Destruction", anio: 1987, precio: 180000, c1: "#a3301f", c2: "#2b0d08" },
  { id: 10, artista: "Deep Purple",      titulo: "Machine Head",             anio: 1972, precio: 168000, c1: "#7b3fa0", c2: "#1d0a2b" },
  { id: 11, artista: "The Rolling Stones",titulo: "Exile on Main St.",       anio: 1972, precio: 190000, c1: "#c4572b", c2: "#2e1208" },
  { id: 12, artista: "Iron Maiden",      titulo: "The Number of the Beast",  anio: 1982, precio: 178000, c1: "#a31f3b", c2: "#26080f" }
];

// ===== 2. Referencias al HTML =====
const grid = document.getElementById("grid");
const filtros = document.getElementById("filtros");
const items = document.getElementById("items");
const contador = document.getElementById("contador");
const totalEl = document.getElementById("total");
const mensaje = document.getElementById("mensaje");

// Formatea un número como pesos colombianos: 189000 -> $189.000
function pesos(n) { return "$" + n.toLocaleString("es-CO"); }

// ===== 3. Mostrar los discos =====
function mostrarDiscos(lista) {
  grid.innerHTML = "";
  lista.forEach(function (d) {
    const art = document.createElement("article");
    art.className = "disco";
    art.style.setProperty("--c1", d.c1);
    art.style.setProperty("--c2", d.c2);
    art.innerHTML =
      '<button class="portada" aria-expanded="false" aria-label="Ver precio de ' + d.titulo + '">' +
        '<span class="vinilo"><span class="giro"></span></span>' +
        '<span class="funda"><small>' + d.artista + "</small><strong>" + d.titulo + "</strong><small>" + d.anio + "</small></span>" +
      "</button>" +
      '<div class="info"><h3>' + d.titulo + "</h3><p>" + d.artista + " · " + d.anio + "</p>" +
        '<p class="pista">Toca el disco para ver el precio</p>' +
        '<div class="compra"><span class="precio">' + pesos(d.precio) + '</span>' +
        '<button class="agregar">Agregar</button></div></div>';

    // Clic en el disco: abre o cierra la funda y muestra el precio
    const portada = art.querySelector(".portada");
    portada.addEventListener("click", function () {
      const abierto = art.classList.toggle("abierto");
      portada.setAttribute("aria-expanded", abierto);
    });
    art.querySelector(".agregar").addEventListener("click", function () { agregarAlCarrito(d.id); });
    grid.appendChild(art);
  });
}

// ===== 4. Filtros por artista (se crean solos desde los datos) =====
function crearFiltros() {
  const nombres = ["Todos"].concat(discos.map(function (d) { return d.artista; }));
  nombres.forEach(function (n, i) {
    const b = document.createElement("button");
    b.className = "filtro" + (i === 0 ? " activo" : "");
    b.textContent = n;
    b.addEventListener("click", function () {
      document.querySelectorAll(".filtro").forEach(function (x) { x.classList.remove("activo"); });
      b.classList.add("activo");
      mostrarDiscos(n === "Todos" ? discos : discos.filter(function (d) { return d.artista === n; }));
    });
    filtros.appendChild(b);
  });
}

// ===== 5. Carrito (se guarda en localStorage) =====
let carrito = [];
try { carrito = JSON.parse(localStorage.getItem("carritoAF")) || []; } catch (e) { carrito = []; }

function guardar() {
  try { localStorage.setItem("carritoAF", JSON.stringify(carrito)); } catch (e) {}
}

function agregarAlCarrito(id) {
  const existente = carrito.find(function (x) { return x.id === id; });
  if (existente) { existente.cant++; } else { carrito.push({ id: id, cant: 1 }); }
  guardar();
  pintarCarrito();
  const btn = document.getElementById("abrirCarrito");
  btn.classList.remove("salto");
  void btn.offsetWidth;            // reinicia la animación
  btn.classList.add("salto");
}

function cambiarCantidad(id, cambio) {
  const x = carrito.find(function (i) { return i.id === id; });
  x.cant += cambio;
  if (x.cant <= 0) { carrito = carrito.filter(function (i) { return i.id !== id; }); }
  guardar();
  pintarCarrito();
}

function pintarCarrito() {
  items.innerHTML = "";
  let total = 0, cantidad = 0;
  if (carrito.length === 0) {
    items.innerHTML = '<li class="vacio">Tu carrito está vacío.</li>';
  }
  carrito.forEach(function (c) {
    const d = discos.find(function (x) { return x.id === c.id; });
    total += d.precio * c.cant;
    cantidad += c.cant;
    const li = document.createElement("li");
    li.innerHTML =
      "<div><strong>" + d.titulo + "</strong><br><small>" + d.artista + " · " + pesos(d.precio) + "</small></div>" +
      "<b>" + pesos(d.precio * c.cant) + "</b>" +
      '<div class="cantidad"><button aria-label="Quitar uno">−</button><span>' + c.cant + '</span><button aria-label="Agregar uno">+</button></div>';
    const botones = li.querySelectorAll("button");
    botones[0].addEventListener("click", function () { cambiarCantidad(c.id, -1); });
    botones[1].addEventListener("click", function () { cambiarCantidad(c.id, 1); });
    items.appendChild(li);
  });
  contador.textContent = cantidad;
  totalEl.textContent = pesos(total);
}

// ===== 6. Abrir y cerrar el carrito =====
function abrirCarrito() { document.body.classList.add("carrito-abierto"); }
function cerrarCarrito() { document.body.classList.remove("carrito-abierto"); }
document.getElementById("abrirCarrito").addEventListener("click", abrirCarrito);
document.getElementById("cerrarCarrito").addEventListener("click", cerrarCarrito);
document.getElementById("fondo").addEventListener("click", cerrarCarrito);
document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrarCarrito(); });

document.getElementById("vaciar").addEventListener("click", function () {
  carrito = [];
  guardar();
  pintarCarrito();
  mensaje.textContent = "";
});
document.getElementById("comprar").addEventListener("click", function () {
  if (carrito.length === 0) { mensaje.textContent = "Agrega un disco primero."; return; }
  carrito = [];
  guardar();
  pintarCarrito();
  mensaje.textContent = "¡Gracias por tu compra! (simulada)";
});

// ===== 7. Iniciar la página =====
crearFiltros();
mostrarDiscos(discos);
pintarCarrito();
document.getElementById("anio").textContent = new Date().getFullYear();
