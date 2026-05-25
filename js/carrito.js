let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function crearCardCarrito(producto) {
    const fila = document.createElement("div");
    fila.className = "row mb-4 align-items-center";

    const colImg = document.createElement("div");
    colImg.className = "col-md-3";
    
    const img = document.createElement("img");
    img.src = "../" + producto.img; // Sale de pages/ y busca assets/
    img.className = "img-fluid rounded";
    img.alt = producto.nombre;
    colImg.appendChild(img);

    const colInfo = document.createElement("div");
    colInfo.className = "col-md-6";

    const titulo = document.createElement("h6");
    titulo.className = "text-primary mb-1";
    titulo.innerText = producto.nombre;

    const categoria = document.createElement("p");
    categoria.className = "small text-muted mb-2";
    categoria.innerText = `Categoría: ${producto.categoria}`;

    const btnQuitar = document.createElement("button");
    btnQuitar.className = "btn btn-sm btn-outline-danger border-0 p-0 me-3";
    btnQuitar.innerHTML = '<i class="bi bi-trash"></i> quitar';
    btnQuitar.onclick = () => eliminarDelCarrito(producto.id);

    colInfo.appendChild(titulo);
    colInfo.appendChild(categoria);
    colInfo.appendChild(btnQuitar);

    const colControles = document.createElement("div");
    colControles.className = "col-md-3 text-end";

    const inputGroup = document.createElement("div");
    inputGroup.className = "input-group input-group-sm mb-2";
    inputGroup.style.width = "100px";
    inputGroup.style.marginLeft = "auto";

    const btnMenos = document.createElement("button");
    btnMenos.className = "btn btn-outline-secondary";
    btnMenos.type = "button";
    btnMenos.innerText = "-";

    btnMenos.onclick = () => {
    if (producto.cantidad > 1) {
        producto.cantidad--;
        localStorage.setItem("carrito", JSON.stringify(carrito));
        renderizarCarrito();
    } else {
        eliminarDelCarrito(producto.id);
    }
    };

    const inputCantidad = document.createElement("input");
    inputCantidad.type = "text";
    inputCantidad.className = "form-control text-center";
    inputCantidad.value = producto.cantidad;

    const btnMas = document.createElement("button");
    btnMas.className = "btn btn-outline-secondary";
    btnMas.type = "button";
    btnMas.innerText = "+";

    btnMas.onclick = () => {
    producto.cantidad++;
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderizarCarrito();
    };

    inputGroup.appendChild(btnMenos);
    inputGroup.appendChild(inputCantidad);
    inputGroup.appendChild(btnMas);

    const precioTotalItem = document.createElement("p");
    precioTotalItem.className = "fw-bold mb-0";
    precioTotalItem.innerText = `$${producto.precio * producto.cantidad}.00`;

    colControles.appendChild(inputGroup);
    colControles.appendChild(precioTotalItem);

    const separador = document.createElement("hr");
    separador.className = "text-muted";

    fila.appendChild(colImg);
    fila.appendChild(colInfo);
    fila.appendChild(colControles);

    const contenedorCarrito = document.getElementById("container-carrito");
    if (contenedorCarrito) {
        contenedorCarrito.appendChild(fila);
        contenedorCarrito.appendChild(separador);
    }
}

function renderizarCarrito() {
    const contenedorCarrito = document.getElementById("container-carrito");
    
    if (contenedorCarrito) {
        contenedorCarrito.innerHTML = ""; 
        
        if (carrito.length === 0) {
            contenedorCarrito.innerHTML = `<p class="text-muted text-center py-4">Tu carrito está vacío.</p>`;
        } else {
            carrito.forEach(el => crearCardCarrito(el));
        }
        actualizarPrecioFinal();
    }
}

function eliminarDelCarrito(idElegido) {
    carrito = carrito.filter(el => el.id !== idElegido);

    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderizarCarrito();
}

function actualizarPrecioFinal() {

    const subtotal = carrito.reduce((acc, el) => acc + (el.precio * el.cantidad), 0);
    const costoEnvio = subtotal * 0.10;
    const totalFinal = subtotal + costoEnvio;

    const txtSubtotal = document.getElementById("subtotal-compra");
    const txtEnvio = document.getElementById("envio-compra");
    const txtTotal = document.getElementById("total-compra");

    if (txtSubtotal && txtEnvio && txtTotal) {
        txtSubtotal.innerText = `$${subtotal.toFixed(2)}`;
        txtEnvio.innerText = `$${costoEnvio.toFixed(2)}`;
        txtTotal.innerText = `$${totalFinal.toFixed(2)}`;
    }
}

function vaciarCarrito() {
    if (carrito.length > 0) {
        
        Swal.fire({
            title: "¿Estás seguro?",
            text: "Se eliminarán todos los muebles de melamina que tienes guardados.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33", // Color rojo para advertir que va a borrar
            cancelButtonColor: "#6e7881",
            confirmButtonText: "Sí, vaciar",
            cancelButtonText: "Cancelar"
        }).then((result) => {

            if (result.isConfirmed) {
                carrito = [];
                localStorage.setItem("carrito", JSON.stringify(carrito));
                renderizarCarrito();
                
                Swal.fire({
                    title: "¡Vaciado!",
                    text: "Tu carrito ahora está completamente limpio.",
                    icon: "success",
                    confirmButtonColor: "#59cb57"
                });
            }
        });

    } else {
        Swal.fire({
            title: "Carrito ya vacío",
            text: "No hay productos para eliminar.",
            icon: "info",
            confirmButtonColor: "#59cb57"
        });
    }
}

const btnLimpiarCarrito = document.getElementById("limpiar-carrito");
if (btnLimpiarCarrito) {
    btnLimpiarCarrito.onclick = () => vaciarCarrito();
}

//----PROCESAR PAGO
function procesarPago() {
    // 1. Validación: Si el carrito está vacío, frenamos el proceso
    if (carrito.length === 0) {
        Swal.fire({
            title: "Carrito vacío",
            text: "No tienes productos para procesar el pago.",
            icon: "warning",
            confirmButtonColor: "#59cb57"
        });
        return;
    }

    Swal.fire({
        title: "Datos de Pago",
        text: "Por favor, ingresa el nombre del titular de la tarjeta:",
        input: "text",
        inputPlaceholder: "Nombre Completo",
        showCancelButton: true,
        confirmButtonText: "Siguiente",
        cancelButtonText: "Cancelar",
        confirmButtonColor: "#59cb57",
        inputValidator: (value) => {
            if (!value) {
                return "¡Necesitas escribir un nombre para continuar!";
            }
        }
    }).then((result) => {
        if (!result.isConfirmed) return;

        const nombreTitular = result.value;

        Swal.fire({
            title: "¿Confirmar Compra?",
            text: `Titular: ${nombreTitular}. ¿Estás seguro de finalizar tu pedido de muebles?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, pagar",
            cancelButtonText: "Revisar",
            confirmButtonColor: "#59cb57",
            cancelButtonColor: "#d33"
        }).then((confirmacion) => {
            if (confirmacion.isConfirmed) {
                Swal.fire({
                    title: "¡Pago Exitoso!",
                    text: `Muchas gracias por tu compra, ${nombreTitular}. Tu pedido de Mas Melamine está en camino.`,
                    icon: "success",
                    confirmButtonColor: "#59cb57"
                });

                carrito = [];
                localStorage.setItem("carrito", JSON.stringify(carrito));
                renderizarCarrito();
            }
        });
    });
}

const btnPagar = document.getElementById("btn-pagar");
if (btnPagar) {
    btnPagar.onclick = () => procesarPago();
}

renderizarCarrito();