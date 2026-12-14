//=======Nombre:Valentina =================================//
//=======Asignatura: =================================//

// Este archivo contiene el código de Javaascript del
// proyecto maiajewerly, que es un desarrollo web
//para una venta de alta joyería.


//primero vamos a darle movimiento al carousel

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%) `;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

//Clasificador de productos.
const accesoriosmaiajewerly= [
    {
      id: 1,
      nombre: "Reloj Maia Aurelia Doré",
      categoria: "Relojes",
      image:"img/Reloj Maia Aurelia Doré.png",
      etiqueta: "Nuevos Productos",
      descripcion: "Acabado en tono dorado, Brazalete de malla con cristales",
      precio: 9500
    },
    {
      id: 2,
      nombre: "Maia Lumière Bangle",
      categoria: "Relojes",
      image:"img/Lumière Bangle.png",
      etiqueta: "Nuevos Productos",
      descripcion: "Movimiento de cuarzo, Acabado en tono plateado, Brazalete rígido escultural con pavé de cristales.",
      precio: 10200
    },
    {
      id: 3,
      nombre: "Étoile Bicolor",
      categoria: "Relojes",
      etiqueta: "Nuevos Productos",
      image:"img/Étoile Bicolor.png",
      descripcion: "Acero y tono oro rosa, Bisel y eslabones con cristales talla baguette",
      precio: 11500 
    },
    {
      id: 4,
      nombre: "Céleste Oval",
      categoria: "Relojes",
      etiqueta: "Nuevos Productos",
      image:"img/Céleste Oval.png",
      descripcion: "Tono plateado, Brazalete con cristales en tonos azul y lila",
      precio: 10800 
    },
    {
      id: 5,
      nombre: "Borgoña Royal",
      categoria: "Relojes",
      etiqueta: "Nuevos Productos",
      image:"img/Borgoña Royal.png",
      descripcion: "Caja octogonal en oro rosa con doble halo de cristales, Correa de piel vino",
      precio: 12000 
    },
    {
      id: 6,
      nombre: "Majesty Rectangular",
      categoria: "Relojes",
      etiqueta: "Nuevos Productos",
      image:"img/-Reloj Majesty Rectangular.png",
      descripcion: "Tono plateado con bisel de cristales, Brazalete de eslabones",
      precio: 9800 
    },
    
    {
      id: 7,
      nombre: "Conjunto Gala Rosa",
      categoria: "Alta Joyería",
      etiqueta: "Edcición Limitada",
      image:"img/-Reloj Majesty Rectangular.png",
      descripcion: "Brillo cálido, ideal para ocasiones especiales.",
      precio: 7900
    },
     {
      id: 8,
      nombre: "Gargantilla Lucero",
      categoria: "Alta Joyería",
      etiqueta: "Edcición Limitada",
      image:"img/Gargantilla Lucero.png",
      descripcion: "Caída delicada y destellos suaves que iluminan escotes abiertos.",
      precio: 8400
    },
     {
      id: 9,
      nombre: "Aretes Largos Hojas",
      categoria: "Alta Joyería",
      etiqueta: "Edcición Limitada",
      image:"img/Aretes Largos Hojas.png",
      descripcion: "Aretes largos con hojas plateadas y brillo sutil, ideales para noches de gala.",
      precio: 1650
    },
      {
      id: 10,
      nombre: "Dúo Imperial Maia",
      categoria: "Alta Joyería",
      etiqueta: "Edcición Limitada",
      image:"img/Dúo Imperial Maia.png",
      descripcion: "Gargantilla y aretes a juego, elegantes y equilibrados.",
      precio: 6400
    },
       {
      id: 11,
      nombre: "Collar Bruma de Oro",
      categoria: "Alta Joyería",
      etiqueta: "Edcición Limitada",
      image:"img/Collar Bruma de Oro.png",
      descripcion: "Cadena delicada con un punto de luz central que realza conjuntos sencillos.",
      precio: 1000
    },
         {
      id: 12,
      nombre: "Par Eclipse",
      categoria: "Alta Joyería",
      etiqueta: "Edcición Limitada",
      image:"img/Par Eclipse.png",
      descripcion: "Aretes exclusivos, destellos brillantes y broche firme para momentos especiales.",
      precio: 3850
    },
        {
      id: 13,
      nombre: "Brazalete Amour",
      categoria: "Pulseras y Brazaletes",
      etiqueta: "Más vendido",
      image:"img/Brazalete Amour.png",
      descripcion: "Trío de brazaletes con dijes y acabado brillante, ideal para regalar. ",
      precio: 1490 
    },
        {
      id: 14,
      nombre: "Pulsera Douceur",
      categoria: "Pulseras y Brazaletes",
      etiqueta: "Más vendido",
      image:"img/Pulsera Douceur.png",
      descripcion: "Pulsera de cadena fina con detalles brillantes.",
      precio: 2950
    },
       {
      id: 15,
      nombre: "Brazalete Belle",
      categoria: "Pulseras y Brazaletes",
      etiqueta: "Más vendido",
      image:"img/Brazalete Belle.png",
      descripcion: "Elegante, con dije de rosa y acabado brillante.",
      precio: 280
      },
       {
      id: 16,
      nombre: "Pulsera Perla",
      categoria: "Pulseras y Brazaletes",
      etiqueta: "Más vendido",
      image:"img/Pulsera Perla.png",
      descripcion: "Brazalete elegante con perla y fácil de combinar.",
      precio: 1500 
    },
     {
      id: 17,
      nombre: "Esencia Dorada",
      categoria: "Pulseras y Brazaletes",
      etiqueta: "Más vendido",
      image:"img/Esencia Dorada.png",
      descripcion: "Brillo dorado y detalles delicados.",
      precio: 150
    },
     {
      id: 18,
      nombre: "Pulsera Celeste",
      categoria: "Pulseras y Brazaletes",
      etiqueta: "Más vendido",
      image:"img/Pulsera Celeste.png",
      descripcion: "Brillos sutiles, cadena fina luminosa y toque celeste. ",
      precio: 250
    },
  ];

  //Filtro para los productos, etc, menu
  const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";
const formatoPrecio = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0
});


function formatearPrecio(precio) {
  return formatoPrecio.format(precio);
}


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? accesoriosmaiajewerly
      : accesoriosmaiajewerly.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/remolacha_hamburger.jpg";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">${formatearPrecio(producto.precio)}</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartTrigger.setAttribute("aria-expanded", "true");
  cartBackdrop.hidden = false;
  document.body.classList.add("cart-open");
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartTrigger.setAttribute("aria-expanded", "false");
  cartBackdrop.hidden = true;
  document.body.classList.remove("cart-open");
}


function agregarAlCarrito(idProducto) {
  const producto = accesoriosmaiajewerly.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/remolacha_hamburger.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = formatearPrecio(totalPrecio);
  cartClear.disabled = carrito.length === 0;
  cartCheckout.disabled = carrito.length === 0;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>${formatearPrecio(item.precio)} c/u &middot; Subtotal: ${formatearPrecio(item.precio * item.cantidad)}</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    const compra = {
      fecha: new Date().toISOString(),
      productos: carrito.map(({ id, nombre, precio, cantidad }) => ({
        id,
        nombre,
        precio,
        cantidad
      })),
      total: carrito.reduce((total, item) => total + item.precio * item.cantidad, 0)
    };

    try {
      const comprasRegistradas = JSON.parse(localStorage.getItem("comprasMaia") || "[]");
      comprasRegistradas.push(compra);
      localStorage.setItem("comprasMaia", JSON.stringify(comprasRegistradas));
    } catch (error) {
      alert("No se pudo registrar la compra en este navegador. El carrito sigue intacto.");
      return;
    }

    alert(`¡Compra registrada! Total: ${formatearPrecio(compra.total)}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);
actualizarCarritoUI();