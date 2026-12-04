const boton = document.getElementById("explorar");
const contenedor = document.getElementById("contenedor-recetas");
const buscador = document.getElementById("buscador");
const ventana = document.getElementById("ventana-receta");
const botonHistoria = document.getElementById("boton-historia");
const historiaContenido = document.getElementById("historia-contenido");
const seguridad = document.getElementById("seguridad-receta");
const textoSeguridad = document.getElementById("texto-seguridad");

console.log("Botón de historia:", botonHistoria);
console.log("Contenido de historia:", historiaContenido);

let categoriaSeleccionada = "";

boton.addEventListener("click", function () {
    alert("¡Bienvenido a What's Cooking!");
});

console.log("What's Cooking está funcionando");
console.log(window.recetas);


// MOSTRAR Y FILTRAR RECETAS

function mostrarRecetas() {

    const texto = normalizar(buscador.value);

    const resultados = window.recetas.filter(function (receta) {

        const nombre = normalizar(receta.nombre);
        const categoria = normalizar(receta.categoria);
        const descripcion = normalizar(receta.descripcion);

        const ingredientes = receta.ingredientes
            .map(function (i) {
                return normalizar(i.nombre);
            })
            .join(" ");

        const coincideCategoria = categoriaSeleccionada === "" ||
            categoria === normalizar(categoriaSeleccionada);

        const coincideBusqueda = nombre.includes(texto) ||
            categoria.includes(texto) ||
            descripcion.includes(texto) ||
            ingredientes.includes(texto);

        return coincideCategoria && coincideBusqueda;

    });

    contenedor.innerHTML = "";

    resultados.forEach(function (receta) {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta-receta");

        tarjeta.innerHTML = `
            <img src="${receta.imagen}" alt="${receta.nombre}">
            <h3>${receta.nombre}</h3>
            <p>${receta.descripcion}</p>
            <p>Categoría: ${receta.categoria}</p>
            <p>Origen: ${receta.origen}</p>
            <p>Tipo: ${receta.tipo}</p>
            <p>Tiempo: ${receta.tiempo} minutos</p>

            <button onclick="verReceta(${receta.id})">
                Ver receta
            </button>
        `;

        contenedor.appendChild(tarjeta);

    });

    if (resultados.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron recetas.</p>";
    }

}


// MOSTRAR DETALLES DE UNA RECETA

function verReceta(id) {

    const receta = window.recetas.find(function (r) {
        return r.id === id;
    });

    if (!receta) return;

    const nombre = document.getElementById("nombre-receta");
    const ingredientes = document.getElementById("lista-ingredientes");
    const preparacion = document.getElementById("lista-preparacion");
    const historia = document.getElementById("historia-receta");
    const dato = document.getElementById("dato-receta");

    nombre.textContent = receta.nombre;
    historia.textContent = receta.historia;
    dato.textContent = receta.dato;

    // MOSTRAR CONSEJO DE SEGURIDAD

    if (receta.seguridad) {
        textoSeguridad.textContent = receta.seguridad;
        seguridad.classList.remove("oculto");
    } else {
        seguridad.classList.add("oculto");
    }

    // CERRAR HISTORIA AL ABRIR OTRA RECETA
    historiaContenido.classList.add("oculto");

    botonHistoria.textContent =
        "¿Te interesa conocer la historia de este platillo? Leer más";

    ingredientes.innerHTML = "";
    preparacion.innerHTML = "";

    receta.ingredientes.forEach(function (ingrediente) {

        const elemento = document.createElement("li");
        elemento.textContent = ingrediente.nombre + ": " + ingrediente.cantidad;

        ingredientes.appendChild(elemento);

    });

    receta.preparacion.forEach(function (paso) {

        const elemento = document.createElement("li");
        elemento.textContent = paso;

        preparacion.appendChild(elemento);

    });

    ventana.classList.remove("oculto");
}

// MOSTRAR Y OCULTAR HISTORIA

botonHistoria.addEventListener("click", function () {

    historiaContenido.classList.toggle("oculto");

    if (historiaContenido.classList.contains("oculto")) {

        botonHistoria.textContent =
            "¿Te interesa conocer la historia de este platillo? Leer más";

    } else {

        botonHistoria.textContent = "Cerrar historia";

    }

});

// CERRAR VENTANA

document.getElementById("cerrar-receta").addEventListener("click", function () {
    ventana.classList.add("oculto");
});


// BUSCADOR

buscador.addEventListener("input", function () {
    mostrarRecetas();
});


// FILTROS DE CATEGORÍAS

document.querySelectorAll(".categoria").forEach(function (elemento) {

    elemento.addEventListener("click", function () {

        console.log("Hiciste clic en:", elemento.dataset.categoria);

        const categoria = elemento.dataset.categoria;

        if (categoriaSeleccionada === categoria) {
            categoriaSeleccionada = "";
        } else {
            categoriaSeleccionada = categoria;
        }

        document.querySelectorAll(".categoria").forEach(function (c) {
            console.log("Categoría detectada:", elemento.dataset.categoria);
            c.classList.remove("seleccionada");
        });

        if (categoriaSeleccionada !== "") {
            elemento.classList.add("seleccionada");
            console.log("Clases actuales:", elemento.className);
            console.log(elemento.className);
        }

        mostrarRecetas();

    });

});


// NORMALIZAR TEXTO

function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}


// CARGAR RECETAS AL INICIAR

mostrarRecetas();