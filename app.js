
// ========================================
// ELEMENTOS PRINCIPALES
// ========================================

// Menú lateral
const botonAbrirMenu = document.getElementById("abrir-menu");
const botonCerrarMenu = document.getElementById("cerrar-menu");
const menuLateral = document.getElementById("menu-lateral");
const fondoMenu = document.getElementById("fondo-menu");

// Buscador
const buscador = document.getElementById("buscador");
const sugerencias = document.getElementById("sugerencias-busqueda");

// Pantallas
const pantallas = document.querySelectorAll(".pantalla");

// Recetas
const listaRecetas = recetas;

console.log("What's Cooking está iniciando...");
console.log("Recetas encontradas:", listaRecetas.length);

// Mostrar receta del día
mostrarRecetaDelDia();

// Mostrar recetas destacadas
mostrarRecetasDestacadas();

// Mostrar recetas recomendadas
mostrarRecomendaciones();

// ========================================
// VARIABLES GENERALES
// ========================================

let categoriaSeleccionada = "";
let recetaActual = null;
let pantallaAnterior = "explorar";
let textoBusqueda = "";

// ========================================
// ALMACENAMIENTO LOCAL
// ========================================

function obtenerGuardadas() {
    return JSON.parse(localStorage.getItem("wc_guardadas")) || [];
}

function obtenerRecientes() {
    return JSON.parse(localStorage.getItem("wc_recientes")) || [];
}

function guardarDatos(clave, datos) {
    localStorage.setItem(clave, JSON.stringify(datos));
}

// ========================================
// NORMALIZAR TEXTO
// ========================================

function normalizar(texto) {
    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

console.log("Primer bloque de app.js cargado correctamente.");


// ========================================
// NAVEGACIÓN ENTRE PANTALLAS
// ========================================

function cambiarPantalla(nombre) {

    pantallas.forEach(function (pantalla) {
        pantalla.classList.add("oculto");
    });

    const destino = document.getElementById("pantalla-" + nombre);

    if (destino) {
        destino.classList.remove("oculto");
    }

   // Mostrar el huevito en las pantallas principales

 const mascotaRecetas = document.querySelector(".mascota-recetas");

 if (mascotaRecetas) 
 {
    mascotaRecetas.classList.toggle
    (
        "oculto",
        !["inicio", "explorar", "recientes", "guardadas"].includes(nombre)
    );
 }

    if (nombre === "explorar") 
    {
        actualizarRecetas();
    }

    // Actualizar opción activa del menú

    document.querySelectorAll(".navegacion button").forEach(function (opcion) {

        opcion.classList.remove("menu-activo");

        if (opcion.dataset.pantalla === nombre) {
            opcion.classList.add("menu-activo");
        }

    });

    cerrarMenu();
}

// ========================================
// ABRIR Y CERRAR MENÚ
// ========================================


function abrirMenu() {

    // En computadora, plegar o desplegar la barra lateral

    if (window.matchMedia("(min-width: 901px)").matches) {

        const plegado = document.body.classList.toggle("menu-plegado");

        botonAbrirMenu.setAttribute("aria-expanded", String(!plegado));

        menuLateral.setAttribute("aria-hidden", String(plegado));

        return;
    }

    // En celulares, abrir el menú normal

    menuLateral.classList.add("abierto");
    fondoMenu.classList.add("visible");

    botonAbrirMenu.setAttribute("aria-expanded", "true");
    menuLateral.setAttribute("aria-hidden", "false");
}

function cerrarMenu() {

    menuLateral.classList.remove("abierto");
    fondoMenu.classList.remove("visible");

    botonAbrirMenu.setAttribute("aria-expanded", "false");
    menuLateral.setAttribute("aria-hidden", "true");
}

// Eventos del menú

botonAbrirMenu.addEventListener("click", abrirMenu);

botonCerrarMenu.addEventListener("click", cerrarMenu);

fondoMenu.addEventListener("click", cerrarMenu);

// Navegación de las opciones

document.querySelectorAll("[data-pantalla]").forEach(function (boton) {

    boton.addEventListener("click", function () {

        const destino = boton.dataset.pantalla;

        cambiarPantalla(destino);

    });

});

// Cerrar menú con Escape

document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {
        cerrarMenu();
    }

});

console.log("Navegación preparada.");


// ========================================
// MOSTRAR TARJETAS DE RECETAS
// ========================================

function crearTarjeta(receta, esRecetaDelDia = false) {

    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta-receta");

    if (esRecetaDelDia) {
        tarjeta.classList.add("tarjeta-del-dia");
    }

    // Imagen

    const imagen = document.createElement("img");
    imagen.src = receta.imagen;
    imagen.alt = receta.nombre;

    // Nombre

    const nombre = document.createElement("h3");
    nombre.textContent = receta.nombre;

    // Descripción

    const descripcion = document.createElement("p");
    descripcion.textContent = receta.descripcion;

    // Categoría

    const categoria = document.createElement("p");
    categoria.textContent = "Categoría: " + receta.categoria;
    categoria.classList.add("dato-categoria");

    // Origen

    const origen = document.createElement("p");
    origen.textContent = "Origen: " + receta.origen;
    origen.classList.add("dato-origen");

    // Etiquetas

    const etiquetas = document.createElement("div");
    etiquetas.classList.add("etiquetas-receta");

    (receta.etiquetas || []).forEach(function (etiqueta) {

        const elemento = document.createElement("span");
        elemento.textContent = etiqueta;
        etiquetas.appendChild(elemento);

    });

    // Ingredientes principales

    const ingredientesPrincipales = document.createElement("div");
    ingredientesPrincipales.classList.add("ingredientes-principales");

    (receta.etiquetasIngredientes || []).forEach(function (ingrediente) {

        const elemento = document.createElement("span");
        elemento.textContent = ingrediente;
        ingredientesPrincipales.appendChild(elemento);

    });

    // Tiempo

    const tiempo = document.createElement("p");
    tiempo.textContent = "Tiempo: " + receta.tiempo + " minutos";
    tiempo.classList.add("dato-tiempo");

    // Calorías

    const calorias = document.createElement("p");
    calorias.textContent =
        "Calorías: " + receta.calorias + " kcal por porción";

    // Botón

    const boton = document.createElement("button");
    boton.textContent = "Ver receta";

    boton.addEventListener("click", function () {
        verReceta(receta.id);
    });

    // Organizar el contenido

    if (receta.esRecetaDelDia) {

        const contenido = document.createElement("div");
        contenido.classList.add("contenido-tarjeta-del-dia");

        contenido.appendChild(nombre);
        contenido.appendChild(descripcion);
        contenido.appendChild(categoria);
        contenido.appendChild(origen);
        contenido.appendChild(tiempo);
        contenido.appendChild(calorias);
        contenido.appendChild(etiquetas);
        contenido.appendChild(ingredientesPrincipales);
        contenido.appendChild(boton);

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(contenido);

    } else {

        const contenido = document.createElement("div");
        contenido.classList.add("contenido-tarjeta");

        contenido.appendChild(nombre);
        contenido.appendChild(descripcion);
        contenido.appendChild(categoria);
        contenido.appendChild(origen);
        contenido.appendChild(tiempo);
        contenido.appendChild(calorias);
        contenido.appendChild(etiquetas);
        contenido.appendChild(ingredientesPrincipales);
        contenido.appendChild(boton);

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(contenido);

    }

    return tarjeta;
}

// ========================================
// MOSTRAR RECETAS EN UN CONTENEDOR
// ========================================

function mostrarListaRecetas(contenedor, lista, esRecetaDelDia = false) {

    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.textContent = "No se encontraron recetas.";
        return;
    }

    lista.forEach(function (receta) {
        contenedor.appendChild(crearTarjeta(receta, esRecetaDelDia));
    });

}

// ========================================
// MOSTRAR RECETAS DESTACADAS
// ========================================

function mostrarRecetasDestacadas() {

    const contenedor = document.getElementById("contenedor-destacadas");

    if (!contenedor || listaRecetas.length === 0) {
        return;
    }

    const recetasDestacadas = listaRecetas.slice(0, 3);

    mostrarListaRecetas(contenedor, recetasDestacadas);

}

// ========================================
// MOSTRAR RECOMENDACIONES
// ========================================

function mostrarRecomendaciones() {

    const contenedor = document.getElementById("contenedor-recomendaciones");

    if (!contenedor || listaRecetas.length <= 3) {
        return;
    }

    const recetasRecomendadas = listaRecetas.slice(3, 6);

    mostrarListaRecetas(contenedor, recetasRecomendadas);

}

// ========================================
// MOSTRAR RECETA DEL DÍA
// ========================================

function mostrarRecetaDelDia() {

    const contenedor = document.getElementById("contenedor-receta-dia");

    if (!contenedor || listaRecetas.length === 0) {
        return;
    }

    // Obtener la fecha actual

    const fecha = new Date();

    const claveFecha =
        fecha.getFullYear() + "-" +
        (fecha.getMonth() + 1) + "-" +
        fecha.getDate();

    // Seleccionar una receta según el día

    let suma = 0;

    for (let i = 0; i < claveFecha.length; i++) {
        suma += claveFecha.charCodeAt(i);
    }

    const indice = suma % listaRecetas.length;

    const recetaDelDia = listaRecetas[indice];

    // Mostrar la receta

    mostrarListaRecetas(contenedor, [recetaDelDia], true);

}

// ========================================
// FILTRAR RECETAS
// ========================================

function filtrarRecetas() {

    const filtro = normalizar(textoBusqueda);

    return listaRecetas.filter(function (receta) {

        const nombre = normalizar(receta.nombre);
        const categoria = normalizar(receta.categoria);
        const descripcion = normalizar(receta.descripcion);

        const ingredientes = receta.ingredientes
            .map(function (ingrediente) {
                return normalizar(ingrediente.nombre);
            })
            .join(" ");

        const coincideCategoria =
            categoriaSeleccionada === "" ||
            categoria === normalizar(categoriaSeleccionada);

        const coincideBusqueda =
            nombre.includes(filtro) ||
            categoria.includes(filtro) ||
            descripcion.includes(filtro) ||
            ingredientes.includes(filtro);

        return coincideCategoria && coincideBusqueda;

    });

}

// ========================================
// ACTUALIZAR LISTA DE EXPLORACIÓN
// ========================================
function actualizarRecetas
    () {

    const contenedor = document.getElementById("contenedor-recetas");

    const resultados = filtrarRecetas();

    mostrarListaRecetas(contenedor, resultados);

}

console.log("Funciones de tarjetas y filtros preparadas.");


// ========================================
// ABRIR RECETA INDIVIDUAL
// ========================================

function verReceta(id) {

    const receta = listaRecetas.find(function (r) {
        return r.id === id;
    });

    if (!receta) return;

    recetaActual = receta;

    // Información principal

    const imagenReceta = document.getElementById("imagen-receta");

    imagenReceta.src = receta.imagen;
    imagenReceta.alt = "Fotografía de " + receta.nombre;

    document.getElementById("nombre-receta").textContent = receta.nombre;

    document.getElementById("descripcion-receta").textContent =
        receta.descripcion;

    document.getElementById("origen-receta").textContent =
        "Origen: " + receta.origen;

    document.getElementById("tipo-receta").textContent =
        "Tipo: " + receta.tipo;

    document.getElementById("tiempo-receta").textContent =
        "Tiempo: " + receta.tiempo + " minutos";

    // Calorías aproximadas por porción

    document.getElementById("calorias-receta").textContent =
        "Calorías aproximadas: " + receta.calorias + " kcal por porción";

    // Ingredientes

    const ingredientes = document.getElementById("lista-ingredientes");

    ingredientes.innerHTML = "";

    receta.ingredientes.forEach(function (ingrediente) {

        const elemento = document.createElement("li");

        elemento.textContent =
            ingrediente.nombre + ": " + ingrediente.cantidad;

        ingredientes.appendChild(elemento);

    });

    // Etiquetas de ingredientes

    const etiquetasIngredientes = document.getElementById("etiquetas-ingredientes");

    etiquetasIngredientes.innerHTML = "";

    if (receta.etiquetasIngredientes) {

        receta.etiquetasIngredientes.forEach(function (etiqueta) {

            const elemento = document.createElement("span");

            elemento.textContent = etiqueta;

            etiquetasIngredientes.appendChild(elemento);

        });

    }

    // Preparación

    const preparacion = document.getElementById("lista-preparacion");

    preparacion.innerHTML = "";

    receta.preparacion.forEach(function (paso) {

        const elemento = document.createElement("li");

        elemento.textContent = paso;

        preparacion.appendChild(elemento);

    });

    // Etiquetas de clasificación de la receta

    const etiquetasReceta = document.getElementById("etiquetas-receta");

    etiquetasReceta.innerHTML = "";

    (receta.etiquetas || []).forEach(function (etiqueta) {

        const elemento = document.createElement("span");

        elemento.textContent = etiqueta;

        etiquetasReceta.appendChild(elemento);

    });

    // Historia

    document.getElementById("historia-receta").textContent =
        receta.historia;

    document.getElementById("historia-contenido").classList.add("oculto");

    document.getElementById("boton-historia").textContent =
        "¿Te interesa conocer la historia de este platillo? Leer más";

    // Dato curioso

    document.getElementById("dato-receta").textContent =
        receta.dato;

    // Consejo de seguridad

    const seguridad = document.getElementById("seguridad-receta");

    if (receta.seguridad) {

        document.getElementById("texto-seguridad").textContent =
            receta.seguridad;

        seguridad.classList.remove("oculto");

    } else {

        seguridad.classList.add("oculto");

    }

    // Botón de favoritos

    actualizarBotonGuardar();

    // Guardar en recientes

    let recientes = obtenerRecientes();

    recientes = recientes.filter(function (idReciente) {
        return idReciente !== receta.id;
    });

    recientes.unshift(receta.id);

    recientes = recientes.slice(0, 20);

    guardarDatos("wc_recientes", recientes);

    // Cambiar de pantalla

    const pantallaVisible = document.querySelector(".pantalla:not(.oculto)");

    if (pantallaVisible && pantallaVisible.id !== "pantalla-receta") {
        pantallaAnterior = pantallaVisible.id.replace("pantalla-", "");
    }

    cambiarPantalla("receta");
}

// ========================================
// BOTÓN PARA VOLVER
// ========================================

document.getElementById("volver-recetas").addEventListener("click", function () {

    cambiarPantalla(pantallaAnterior);

});

console.log("Pantalla de recetas preparada.");


// ========================================
// ACTUALIZAR BOTÓN DE FAVORITOS
// ========================================

function actualizarBotonGuardar() {

    const boton = document.getElementById("guardar-receta");
    const guardadas = obtenerGuardadas();

    const estaGuardada = guardadas.includes(recetaActual.id);

    if (estaGuardada) {
        boton.textContent = "♥ Receta guardada";
    } else {
        boton.textContent = "♡ Guardar receta";
    }

}

// ========================================
// GUARDAR O QUITAR FAVORITOS
// ========================================

document.getElementById("guardar-receta").addEventListener("click", function () {

    if (!recetaActual) return;

    let guardadas = obtenerGuardadas();

    if (guardadas.includes(recetaActual.id)) {

        guardadas = guardadas.filter(function (id) {
            return id !== recetaActual.id;
        });

    } else {

        guardadas.push(recetaActual.id);

    }

    guardarDatos("wc_guardadas", guardadas);

    actualizarBotonGuardar();

});

// ========================================
// MOSTRAR RECETAS GUARDADAS
// ========================================

function mostrarGuardadas() {

    const contenedor = document.getElementById("contenedor-guardadas");

    const ids = obtenerGuardadas();

    const lista = listaRecetas.filter(function (receta) {
        return ids.includes(receta.id);
    });

    mostrarListaRecetas(contenedor, lista);

}

// ========================================
// MOSTRAR RECETAS RECIENTES
// ========================================

function mostrarRecientes() {

    const contenedor = document.getElementById("contenedor-recientes");

    const ids = obtenerRecientes();

    const lista = ids.map(function (id) {
        return listaRecetas.find(function (receta) {
            return receta.id === id;
        });
    }).filter(Boolean);

    mostrarListaRecetas(contenedor, lista);

}

console.log("Favoritos y recetas recientes preparados.");


// ========================================
// BUSCADOR INTELIGENTE
// ========================================

function buscarCoincidencias(texto) {

    const busqueda = normalizar(texto);

    return listaRecetas.filter(function (receta) {

        const nombre = normalizar(receta.nombre);
        const categoria = normalizar(receta.categoria);
        const descripcion = normalizar(receta.descripcion);

        const ingredientes = receta.ingredientes
            .map(function (i) {
                return normalizar(i.nombre);
            })
            .join(" ");

        return nombre.includes(busqueda) ||
            categoria.includes(busqueda) ||
            descripcion.includes(busqueda) ||
            ingredientes.includes(busqueda);

    });

}

// ========================================
// MOSTRAR SUGERENCIAS
// ========================================

function mostrarSugerencias() {

    const texto = buscador.value.trim();

    sugerencias.innerHTML = "";

    if (texto === "") {
        sugerencias.classList.add("oculto");
        return;
    }

    const resultados = buscarCoincidencias(texto).slice(0, 6);

    if (resultados.length === 0) {

        sugerencias.textContent = "No se encontraron recetas.";
        sugerencias.classList.remove("oculto");
        return;

    }

    resultados.forEach(function (receta) {

        const boton = document.createElement("button");

        boton.type = "button";
        boton.classList.add("sugerencia-item");

        // Información de la receta
        const informacion = document.createElement("span");
        informacion.classList.add("sugerencia-informacion");

        const nombre = document.createElement("span");
        nombre.classList.add("sugerencia-nombre");
        nombre.textContent = receta.nombre;

        const categoria = document.createElement("span");
        categoria.classList.add("sugerencia-categoria");
        categoria.textContent = receta.categoria;

        informacion.appendChild(nombre);
        informacion.appendChild(categoria);

        // Imagen pequeña
        const imagen = document.createElement("img");
        imagen.classList.add("sugerencia-imagen");
        imagen.src = receta.imagen;
        imagen.alt = receta.nombre;

        boton.appendChild(informacion);
        boton.appendChild(imagen);

        boton.addEventListener("click", function () {

            textoBusqueda = texto;
            sugerencias.classList.add("oculto");

            verReceta(receta.id);

        });

        sugerencias.appendChild(boton);

    });

    const verTodos = document.createElement("button");

    verTodos.type = "button";
    verTodos.classList.add("sugerencia-item");
    verTodos.textContent = "Ver todos los resultados";

    verTodos.addEventListener("click", function () {

        textoBusqueda = texto;
        categoriaSeleccionada = "";
        sugerencias.classList.add("oculto");

        cambiarPantalla("explorar");
        actualizarRecetas();

    });

    sugerencias.appendChild(verTodos);

    sugerencias.classList.remove("oculto");

}

// ========================================
// EVENTOS DEL BUSCADOR
// ========================================

buscador.addEventListener("input", mostrarSugerencias);

buscador.addEventListener("keydown", function (evento) {

    if (evento.key === "Enter" && buscador.value.trim() !== "") {

        textoBusqueda = buscador.value.trim();
        categoriaSeleccionada = "";

        sugerencias.classList.add("oculto");

        cambiarPantalla("explorar");
        actualizarRecetas();

    }

});

// ========================================
// FILTRAR DESDE EXPLORAR
// ========================================

document.getElementById("filtro-categoria").addEventListener("change", function () {

    categoriaSeleccionada = this.value;

    textoBusqueda = "";
    buscador.value = "";

    sugerencias.classList.add("oculto");

    actualizarRecetas();

});

// ========================================
// BOTONES EXPLORAR
// ========================================

function explorarRecetas() {

    textoBusqueda = "";
    categoriaSeleccionada = "";
    buscador.value = "";
    document.getElementById("filtro-categoria").value = "";

    sugerencias.classList.add("oculto");

    cambiarPantalla("explorar");
    actualizarRecetas();

}

// Botón de computadora
document.getElementById("explorar").addEventListener("click", explorarRecetas);

// Botón de celular
document.getElementById("explorar-movil").addEventListener("click", explorarRecetas);


// ========================================
// CATEGORÍAS DE INICIO
// ========================================

document.querySelectorAll(".categoria").forEach(function (boton) {

    boton.addEventListener("click", function () {

        categoriaSeleccionada = boton.dataset.categoria;
        textoBusqueda = "";

        document.getElementById("filtro-categoria").value =
            categoriaSeleccionada;

        cambiarPantalla("explorar");
        actualizarRecetas();

    });

});

console.log("Buscador y filtros preparados.");


// ========================================
// CONECTAR OPCIONES DEL MENÚ
// ========================================

document.querySelectorAll("[data-pantalla]").forEach(function (boton) {

    boton.addEventListener("click", function () {

        const destino = boton.dataset.pantalla;

        if (destino === "guardadas") {
            mostrarGuardadas();
        }

        if (destino === "recientes") {
            mostrarRecientes();
        }

    });

});

// ========================================
// ACTUALIZAR COLECCIONES AL INICIAR
// ========================================

mostrarGuardadas();
mostrarRecientes();

console.log("What's Cooking: funciones principales conectadas.");
console.log("Total de recetas disponibles:", listaRecetas.length);

// ========================================
// MOSTRAR Y OCULTAR HISTORIA DE RECETAS
// ========================================

const botonHistoria = document.getElementById("boton-historia");
const historiaContenido = document.getElementById("historia-contenido");

botonHistoria.addEventListener("click", function () {

    historiaContenido.classList.toggle("oculto");

    if (historiaContenido.classList.contains("oculto")) {

        botonHistoria.textContent =
            "¿Te interesa conocer la historia de este platillo? Leer más";

    } else {

        botonHistoria.textContent = "Ocultar historia";

    }

});