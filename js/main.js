let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

let productos = [];

async function obtenerProductos() {
    const response = await fetch("./data/productos.json");
    const data = await response.json();
    productos = data;
    setTimeout(() => {
        document.getElementById("container").innerHTML = ""
        data.forEach(el => crearCard(el));
    }, 1000);
};

function agregarAlCarrito(idElegido, botonElemento) {
    const productoFinal = productos.find(el => el.id === idElegido);
    
    if (productoFinal) {
        carrito.push({ ...productoFinal, cantidad: 1 });
        
        localStorage.setItem("carrito", JSON.stringify(carrito));
        Swal.fire({
            title: "¡Producto Añadido!",
            text: `Agregaste correctamente ${productoFinal.nombre} al carrito.`,
            icon: "success",
            timer: 2000,
            showConfirmButton: false
        });

        if (botonElemento) {
            botonElemento.innerText = "En Carrito";
            botonElemento.disabled = true;
            botonElemento.className = "btn btn-secondary w-100";
        }
    } else {
        Swal.fire("Ese producto no está en tu catálogo");
    }
}

function crearCard(producto) {
    const card = document.createElement("div");
    card.className = "card card MD-shadow-box";

    const nombre = document.createElement("h3");
    nombre.innerText = producto.nombre;
    nombre.className = "h5 card-title p-4 mt-2 ms-2"

    const img = document.createElement("img");
    img.src = "./" + producto.img;
    img.alt = "NOIMG";
    img.className = "img card-img-top";

    const precio = document.createElement("p");
    precio.innerText = `$${producto.precio}`
    precio.className =  "h3 card-text p-3 mt-2 ms-3"

    const btn = document.createElement("btn");
    btn.innerText = "Agregar al carrito";
    btn.className = "btn btn-primary w-50 mx-auto MD-btn-primary mb-4";

    const yaExiste = carrito.some(el => el.id === producto.id);

    if (yaExiste) {
        btn.innerText = "En Carrito";
        btn.disabled = true;
        btn.className = "btn btn-secondary w-50 mx-auto";
    } else {
        btn.onclick = (e) => agregarAlCarrito(producto.id, e.target); 
    }

    card.appendChild(nombre);
    card.appendChild(img);
    card.appendChild(precio);
    card.appendChild(btn);

    document.getElementById("container").appendChild(card);
};

function crearCardCarrito(producto) {
    const card = document.createElement("div");
    card.className = "card";

    const nombre = document.createElement("h3");
    nombre.innerText = producto.nombre;

    const img = document.createElement("img");
    img.src = "../" + producto.img;
    img.alt = "NOIMG";
    img.className = "img";

    const cantidad = document.createElement("p");
    cantidad.innerText = `Cantidad: ${producto.cantidad}`
    
    const precio = document.createElement("p");
    precio.innerText = `$${producto.precio}`

    const btn = document.createElement("btn");
    btn.innerText = "Quitar del carrito";
    btn.className = "btn";

    card.appendChild(nombre);
    card.appendChild(img);
    card.appendChild(cantidad);
    card.appendChild(precio);
    card.appendChild(btn);

    document.getElementById("container-carrito").appendChild(card);
};

const btnVerCarrito = document.getElementById("ver-carrito");
const btnLimpiarCarrito = document.getElementById("limpar-carrito");

if (btnVerCarrito) {
    btnVerCarrito.onclick = () => {
        const containerCarrito = document.getElementById("container-carrito");
        if (containerCarrito) {
            containerCarrito.innerHTML = "";
            carrito.forEach(el => crearCardCarrito(el));
        }
    }
}

if (btnLimpiarCarrito) {
    btnLimpiarCarrito.onclick = () => vaciarCarrito();
}

obtenerProductos();