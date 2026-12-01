
const recetas = [
    {
        id: 1,
        nombre: "Chilaquiles",
        categoria: "Desayunos",
        origen: "México",
        tipo: "Tradicional",
        descripcion: "Crujientes tortillas bañadas en salsa, acompañadas de queso y crema.",
        tiempo: 30,
        porciones: 2,
        imagen: "assets/chilaquiles.jpg",
        dificultad: "Fácil",
        etiquetas: ["mexicana", "maíz", "desayuno"],

        historia: "Los chilaquiles forman parte de la cocina mexicana y aprovechan las tortillas de maíz mediante su combinación con salsas y otros acompañamientos.",

        dato: "Una de sus características es que pueden prepararse con salsa verde o roja, y cada familia suele tener su propia versión.",

        ingredientes: [
            { nombre: "Tortillas de maíz", cantidad: "6 piezas" },
            { nombre: "Tomates verdes", cantidad: "4 piezas" },
            { nombre: "Chile serrano", cantidad: "1 pieza" },
            { nombre: "Cebolla", cantidad: "1/4 de pieza" },
            { nombre: "Queso fresco", cantidad: "50 gramos" },
            { nombre: "Crema", cantidad: "3 cucharadas" },
            { nombre: "Aceite", cantidad: "2 cucharadas" }
        ],

        preparacion: [
            "Cortar las tortillas en triángulos.",
            "Freír los triángulos hasta que estén ligeramente crujientes.",
            "Cocer los tomates verdes y el chile.",
            "Licuar los tomates con el chile y un poco de cebolla.",
            "Calentar la salsa en una sartén.",
            "Agregar las tortillas y mezclar.",
            "Servir con queso fresco y crema."
        ]
    },

    {
        id: 2,
        nombre: "Shakshuka",
        categoria: "Desayunos",
        origen: "Norte de África y Oriente Medio",
        tipo: "Tradicional",
        descripcion: "Huevos cocinados en una salsa de tomate, pimiento y especias.",
        tiempo: 25,
        porciones: 2,
        imagen: "assets/shakshuka.jpg",
        dificultad: "Media",
        etiquetas: ["norte de africa", "huevo", "tomate"],

        historia: "La shakshuka es un platillo muy popular en distintas regiones del norte de África y Oriente Medio, con variantes familiares y regionales.",

        dato: "Su nombre suele relacionarse con la idea de mezclar ingredientes, y existen numerosas versiones según la región.",

        ingredientes: [
            { nombre: "Huevos", cantidad: "3 piezas" },
            { nombre: "Tomates", cantidad: "3 piezas" },
            { nombre: "Pimiento rojo", cantidad: "1/2 pieza" },
            { nombre: "Cebolla", cantidad: "1/2 pieza" },
            { nombre: "Ajo", cantidad: "1 diente" },
            { nombre: "Aceite de oliva", cantidad: "2 cucharadas" },
            { nombre: "Comino", cantidad: "1/2 cucharadita" },
            { nombre: "Pimentón", cantidad: "1/2 cucharadita" }
        ],

        preparacion: [
            "Picar la cebolla, el ajo, el pimiento y los tomates.",
            "Calentar el aceite de oliva en una sartén.",
            "Sofreír la cebolla, el ajo y el pimiento.",
            "Agregar los tomates y las especias.",
            "Cocinar hasta obtener una salsa espesa.",
            "Hacer pequeños espacios en la salsa y colocar los huevos.",
            "Tapar y cocinar hasta que los huevos estén al punto deseado."
        ]
    }
];

window.recetas = recetas;