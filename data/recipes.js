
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


        historia: "Los chilaquiles son un platillo profundamente relacionado con la cocina mexicana y con el aprovechamiento de uno de sus ingredientes más importantes: la tortilla de maíz. Su preparación consiste en cortar tortillas, generalmente del día anterior, y combinarlas con una salsa que puede ser verde o roja. Esta forma de cocinar permite transformar tortillas que han perdido frescura en un alimento lleno de sabor. Aunque no existe una fecha exacta ni una única versión sobre su nacimiento, el platillo forma parte de una tradición culinaria construida alrededor del maíz, ingrediente fundamental en la alimentación de numerosos pueblos de México desde tiempos anteriores a la llegada de los españoles. Con el paso de los años, los chilaquiles se incorporaron a los desayunos y adquirieron distintas versiones según la región y las costumbres familiares. Algunas personas los prefieren suaves y bien bañados en salsa, mientras que otras buscan conservar parte de su textura crujiente. También pueden acompañarse con crema, queso, cebolla, pollo, huevo o diferentes ingredientes. Actualmente son uno de los desayunos más reconocidos de México y un ejemplo de cómo una preparación sencilla puede conservar una tradición gastronómica.",

        dato: "La palabra «chilaquiles» suele explicarse a partir del náhuatl. Además, aunque muchas personas tienen una preferencia muy firme por los verdes o los rojos, ¡ambas versiones forman parte de la tradición!",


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


        historia: "La shakshuka es un platillo tradicional presente en distintas regiones del norte de África y Oriente Medio. Su nombre suele relacionarse con la idea de una mezcla, algo que representa bien su preparación: huevos cocinados directamente en una salsa de tomate, pimiento y especias. Aunque no existe un consenso absoluto sobre el lugar exacto donde nació, se encuentra estrechamente relacionada con las tradiciones culinarias del Magreb, región del noroeste africano que comprende países como Túnez, Argelia y Marruecos. Con el tiempo, el platillo se extendió y adoptó distintas versiones en otros lugares, especialmente en Oriente Medio. En cada región pueden cambiar las especias, los ingredientes y la forma de servirlo. En algunos hogares se prepara con una salsa más picante, mientras que en otros se incorporan hierbas, queso o vegetales adicionales. También adquirió gran popularidad en Israel y se convirtió en una opción habitual para el desayuno y otras comidas del día. La shakshuka demuestra cómo una preparación sencilla puede viajar entre culturas, adaptarse a diferentes costumbres y conservar su esencia.",

        dato: "Aunque actualmente suele servirse en una sartén para compartir, también puede prepararse en porciones individuales. ¡Así cada persona puede decidir cuánta salsa quiere acompañando sus huevos!",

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
    },


    {
        id: 3,
        nombre: "Croissant",
        categoria: "Desayunos",
        origen: "Francia y Austria",
        tipo: "Tradicional",
        descripcion: "Pan de masa hojaldrada, ligero y crujiente por fuera, con un interior suave y mantequilloso.",
        tiempo: 180,
        porciones: 6,
        imagen: "assets/croissant.jpg",
        dificultad: "Media",
        etiquetas: ["francesa", "pan", "mantequilla"],

        historia: "El croissant es uno de los panes más reconocidos de la repostería francesa, aunque sus antecedentes están relacionados con una preparación centroeuropea: el kipferl, un pan de forma curva que existía en Austria desde mucho antes de que el croissant moderno alcanzara popularidad. Durante el siglo XIX, las técnicas de panadería vienesa llegaron a Francia y contribuyeron al desarrollo de nuevas preparaciones. Los panaderos franceses adaptaron aquellas ideas y perfeccionaron el uso de la masa hojaldrada con mantequilla, formada mediante capas que producen su característica textura. Con el paso del tiempo, el croissant se convirtió en una parte importante de la cultura de los desayunos franceses y comenzó a acompañarse con café, chocolate caliente y mermeladas. Hoy existen numerosas versiones, algunas rellenas de chocolate, almendra o crema. Su historia muestra cómo las tradiciones gastronómicas pueden viajar entre países y transformarse hasta convertirse en símbolos de una cultura.",

        dato: "Las capas del croissant se forman al alternar masa y mantequilla durante el laminado. ¡Por eso su interior puede quedar tan ligero y lleno de pequeñas capas!",

        ingredientes: [
            { nombre: "Harina de trigo", cantidad: "500 gramos" },
            { nombre: "Leche", cantidad: "250 mililitros" },
            { nombre: "Azúcar", cantidad: "60 gramos" },
            { nombre: "Levadura seca", cantidad: "7 gramos" },
            { nombre: "Mantequilla fría", cantidad: "250 gramos" },
            { nombre: "Sal", cantidad: "1 cucharadita" },
            { nombre: "Huevo", cantidad: "1 pieza" }
        ],

        preparacion: [
            "Mezclar la harina, el azúcar, la sal y la levadura.",
            "Agregar la leche y amasar hasta obtener una masa uniforme.",
            "Refrigerar la masa durante aproximadamente una hora.",
            "Extender la masa y colocar la mantequilla fría en el centro.",
            "Doblar y extender varias veces para formar las capas.",
            "Refrigerar entre cada serie de dobleces para mantener fría la mantequilla.",
            "Extender la masa, cortar triángulos y enrollarlos desde la base.",
            "Dejar reposar hasta que aumenten de tamaño.",
            "Barnizar con huevo y hornear a 190 °C durante aproximadamente 15 a 20 minutos, hasta dorar."
        ]
    },

    {
        id: 4,
        nombre: "Tamagoyaki",
        categoria: "Desayunos",
        origen: "Japón",
        tipo: "Tradicional",
        descripcion: "Tortilla japonesa de huevo preparada en capas delgadas y enrolladas.",
        tiempo: 15,
        porciones: 2,
        imagen: "assets/tamagoyaki.jpg",
        dificultad: "Media",
        etiquetas: ["japonesa", "huevo", "tradicional"],

        historia: "El tamagoyaki es una preparación japonesa elaborada con huevo batido que se cocina en capas delgadas hasta formar un rollo compacto. Su nombre combina las palabras japonesas tamago, que significa huevo, y yaki, relacionada con cocinar o asar. Se desarrolló dentro de una tradición culinaria en la que la presentación, la textura y el equilibrio de sabores tienen gran importancia. Existen diferentes versiones según la región y las costumbres familiares. Algunas incorporan azúcar y mirin para obtener un sabor ligeramente dulce, mientras que otras utilizan salsa de soya o caldo dashi para conseguir un resultado más salado y profundo. Es habitual encontrarlo en desayunos japoneses, cajas de comida conocidas como bento y restaurantes de sushi. Su elaboración requiere paciencia y práctica, ya que el huevo se cocina en varias capas que se enrollan cuidadosamente. Aunque sus ingredientes son sencillos, la técnica permite obtener una preparación delicada y característica de la cocina japonesa.",

        dato: "En Japón existen sartenes rectangulares especiales para preparar tamagoyaki. Su forma ayuda a conseguir el característico rollo de huevo.",

        seguridad: "Cocina completamente el huevo hasta que esté cuajado. Si preparas el tamagoyaki con anticipación, refrigéralo pronto y mantenlo frío hasta servirlo.",

        ingredientes: [
            { nombre: "Huevos", cantidad: "4 piezas" },
            { nombre: "Azúcar", cantidad: "1 cucharadita" },
            { nombre: "Salsa de soya", cantidad: "1 cucharadita" },
            { nombre: "Agua", cantidad: "1 cucharada" },
            { nombre: "Aceite vegetal", cantidad: "1 cucharada" }
        ],

        preparacion: [
            "Batir los huevos en un recipiente.",
            "Agregar el azúcar, la salsa de soya y el agua.",
            "Calentar una sartén antiadherente y añadir un poco de aceite.",
            "Verter una pequeña cantidad de la mezcla y distribuirla por la sartén.",
            "Cuando comience a cuajar, enrollar el huevo hacia un extremo.",
            "Agregar otra porción de mezcla y levantar ligeramente el rollo para que el huevo líquido pase debajo.",
            "Volver a enrollar y repetir hasta terminar la mezcla.",
            "Retirar del fuego, dejar enfriar un poco y cortar en rebanadas."
        ]
    },

    {
        id: 5,
        nombre: "Arepas",
        categoria: "Desayunos",
        origen: "Tradiciones indígenas de los actuales territorios de Venezuela y Colombia",
        tipo: "Tradicional",
        descripcion: "Discos de masa de maíz que pueden rellenarse con queso, huevo, aguacate y otros ingredientes.",
        tiempo: 30,
        porciones: 4,
        imagen: "assets/arepas.jpg",
        dificultad: "Fácil",
        etiquetas: ["venezolana", "colombiana", "maíz"],

        historia: "Las arepas tienen raíces indígenas anteriores a la colonización europea y están vinculadas con los pueblos que habitaban territorios que hoy pertenecen a Venezuela y Colombia. El maíz era un alimento fundamental para distintas comunidades de América, que desarrollaron diversas técnicas para procesarlo y convertirlo en masas y preparaciones cotidianas. Con el paso de los siglos, las arepas evolucionaron y adquirieron características propias en diferentes regiones. En Venezuela suelen prepararse como discos que se abren para rellenarlos con ingredientes como queso, carne, aguacate o frijoles. En Colombia también existen numerosas variedades, desde arepas delgadas y asadas hasta versiones dulces o elaboradas con queso. Su preparación, tamaño y acompañamientos cambian según la zona y las costumbres familiares. Por eso, más que pertenecer exclusivamente a un solo país, las arepas representan una tradición compartida y una parte importante de la identidad gastronómica de ambos pueblos.",

        dato: "Las arepas pueden prepararse asadas, horneadas o fritas. ¡Un mismo alimento puede tener muchísimas versiones dependiendo de la región!",

        ingredientes: [
            { nombre: "Harina de maíz precocida", cantidad: "2 tazas" },
            { nombre: "Agua tibia", cantidad: "2 1/2 tazas aproximadamente" },
            { nombre: "Sal", cantidad: "1 cucharadita" },
            { nombre: "Queso rallado", cantidad: "100 gramos" },
            { nombre: "Aceite", cantidad: "1 cucharada" }
        ],

        preparacion: [
            "Mezclar el agua tibia con la sal.",
            "Agregar poco a poco la harina de maíz y mezclar.",
            "Amasar hasta obtener una masa suave y sin grumos.",
            "Incorporar el queso rallado.",
            "Dividir la masa en cuatro porciones.",
            "Formar discos de grosor uniforme.",
            "Calentar una sartén con un poco de aceite.",
            "Cocinar las arepas por ambos lados hasta que estén doradas y cocidas por dentro.",
            "Abrirlas cuidadosamente y rellenarlas al gusto."
        ]
    },

    {
        id: 6,
        nombre: "Ful medames",
        categoria: "Desayunos",
        origen: "Egipto",
        tipo: "Tradicional",
        descripcion: "Guiso de habas cocidas acompañado de limón, aceite de oliva y especias.",
        tiempo: 25,
        porciones: 3,
        imagen: "assets/ful-medames.jpg",
        dificultad: "Fácil",
        etiquetas: ["egipcia", "habas", "legumbres"],

        historia: "El ful medames es uno de los desayunos más representativos de Egipto y una preparación muy extendida en distintas partes de Oriente Medio y el norte de África. Su ingrediente principal son las habas, que se cocinan lentamente hasta obtener una consistencia suave. Se trata de un alimento relacionado con una larga tradición de consumo de legumbres en la región, donde han sido importantes por su valor nutritivo y su capacidad para formar parte de comidas sencillas y abundantes. En Egipto suele servirse caliente, acompañado de aceite de oliva, limón, ajo, comino y, en ocasiones, tomate o perejil. También puede comerse con pan, que se utiliza para recoger las habas y su salsa. Aunque existen distintas explicaciones sobre la antigüedad exacta de esta preparación, el ful medames lleva generaciones formando parte de la vida cotidiana egipcia. Su popularidad demuestra cómo un plato elaborado con ingredientes humildes puede convertirse en una tradición culinaria profundamente arraigada.",

        dato: "El ful medames no es exclusivo del desayuno: también puede servirse en otros momentos del día. ¡Las habas tienen horario flexible!",

        seguridad: "Si utilizas habas secas, remójalas y cocínalas completamente siguiendo las indicaciones del producto. No consumas habas secas crudas o insuficientemente cocidas.",

        ingredientes: [
            { nombre: "Habas cocidas", cantidad: "2 tazas" },
            { nombre: "Ajo", cantidad: "1 diente" },
            { nombre: "Jugo de limón", cantidad: "2 cucharadas" },
            { nombre: "Aceite de oliva", cantidad: "2 cucharadas" },
            { nombre: "Comino", cantidad: "1/2 cucharadita" },
            { nombre: "Sal", cantidad: "Al gusto" },
            { nombre: "Tomate picado", cantidad: "1 pieza" },
            { nombre: "Perejil", cantidad: "Al gusto" }
        ],

        preparacion: [
            "Colocar las habas cocidas en una olla con un poco de agua.",
            "Calentar a fuego bajo hasta que estén suaves.",
            "Machacar ligeramente una parte de las habas para espesar la mezcla.",
            "Agregar el ajo picado, el comino y la sal.",
            "Incorporar el jugo de limón y mezclar.",
            "Servir caliente con aceite de oliva.",
            "Decorar con tomate picado y perejil.",
            "Acompañar con pan."
        ]
    },


    {
        id: 7,
        nombre: "Gallo pinto",
        categoria: "Desayunos",
        origen: "Costa Rica y Nicaragua",
        tipo: "Tradicional",
        descripcion: "Mezcla de arroz y frijoles sazonados con cebolla, pimiento y otros condimentos.",
        tiempo: 25,
        porciones: 3,
        imagen: "assets/gallo-pinto.jpg",
        dificultad: "Fácil",
        etiquetas: ["costarricense", "nicaraguense", "arroz", "frijoles"],

        historia: "El gallo pinto es una preparación tradicional de Centroamérica, especialmente representativa de Costa Rica y Nicaragua. Su nombre hace referencia a la apariencia moteada que adquiere al mezclar arroz blanco con frijoles, cuyos colores se combinan de manera similar al plumaje de un gallo pintado. Aunque existen distintas explicaciones sobre su origen y no hay una única versión aceptada por ambos países, el platillo forma parte de la historia cotidiana y familiar de la región. En Costa Rica suele prepararse con frijoles negros o rojos y puede incluir salsa Lizano, mientras que en Nicaragua es frecuente encontrarlo con frijoles rojos. Se consume principalmente en el desayuno, acompañado de huevos, queso, plátano maduro o tortillas. Su importancia también está relacionada con el aprovechamiento de alimentos básicos que pueden conservarse y combinarse fácilmente. El gallo pinto demuestra cómo ingredientes sencillos pueden convertirse en un símbolo de identidad y tradición compartida.",

        dato: "En Costa Rica es común acompañarlo con salsa Lizano, un condimento muy popular en la cocina del país.",

        seguridad: "Después de cocinar el arroz, evita dejarlo a temperatura ambiente durante mucho tiempo. Refrigera las sobras dentro de las siguientes dos horas, preferentemente en recipientes poco profundos, y al recalentarlas asegúrate de que estén bien calientes.",

        ingredientes: [
            { nombre: "Arroz cocido", cantidad: "2 tazas" },
            { nombre: "Frijoles cocidos", cantidad: "1 taza" },
            { nombre: "Cebolla", cantidad: "1/2 pieza" },
            { nombre: "Pimiento rojo", cantidad: "1/2 pieza" },
            { nombre: "Cilantro", cantidad: "Al gusto" },
            { nombre: "Salsa inglesa", cantidad: "1 cucharada" },
            { nombre: "Aceite", cantidad: "1 cucharada" },
            { nombre: "Sal", cantidad: "Al gusto" }
        ],

        preparacion: [
            "Picar finamente la cebolla, el pimiento y el cilantro.",
            "Calentar el aceite en una sartén.",
            "Sofreír la cebolla y el pimiento hasta que estén suaves.",
            "Agregar los frijoles cocidos y mezclar.",
            "Incorporar el arroz y revolver cuidadosamente.",
            "Añadir la salsa inglesa y ajustar la sal.",
            "Cocinar durante unos minutos para integrar los sabores.",
            "Agregar el cilantro y servir caliente."
        ]
    },

    {
        id: 8,
        nombre: "Idli",
        categoria: "Desayunos",
        origen: "Sur de India",
        tipo: "Tradicional",
        descripcion: "Pastelitos suaves y esponjosos elaborados con una mezcla fermentada de arroz y lentejas.",
        tiempo: 30,
        porciones: 4,
        imagen: "assets/idli.jpg",
        dificultad: "Media",
        etiquetas: ["india", "arroz", "lentejas", "fermentado"],

        historia: "El idli es una preparación tradicional del sur de India que consiste en pequeños pastelitos cocidos al vapor, elaborados principalmente con arroz y lentejas urad. Su textura suave y esponjosa se consigue mediante la fermentación de una mezcla de ambos ingredientes. Aunque existen referencias históricas antiguas a preparaciones similares, la evolución exacta del idli moderno es un tema que todavía se estudia y debate. Con el paso del tiempo, se convirtió en una parte importante de los desayunos de distintas comunidades del sur del país, especialmente en estados como Tamil Nadu, Karnataka y Kerala. Normalmente se sirve acompañado de sambar, un guiso de lentejas y vegetales, y chutneys preparados con coco, hierbas o especias. Su método de cocción al vapor permite obtener un alimento de textura ligera, mientras que la fermentación contribuye a desarrollar su sabor característico. Actualmente también existen variantes elaboradas con diferentes cereales e ingredientes, aunque la combinación tradicional de arroz y lentejas continúa siendo una de las más conocidas.",

        dato: "Los idlis se cocinan al vapor en moldes especiales. Por eso tienen esa forma redonda y una textura tan esponjosa.",

        seguridad: "Utiliza recipientes y utensilios limpios durante la fermentación. Si la mezcla presenta moho, colores extraños u olores desagradables, deséchala. Cocina los idlis completamente al vapor antes de consumirlos.",

        ingredientes: [
            { nombre: "Arroz", cantidad: "1 taza" },
            { nombre: "Lentejas urad", cantidad: "1/2 taza" },
            { nombre: "Agua", cantidad: "La necesaria para remojar y moler" },
            { nombre: "Sal", cantidad: "Al gusto" },
            { nombre: "Aceite", cantidad: "Un poco para los moldes" }
        ],

        preparacion: [
            "Remojar el arroz y las lentejas por separado durante varias horas.",
            "Escurrir ambos ingredientes.",
            "Moler el arroz y las lentejas por separado con un poco de agua hasta obtener una mezcla espesa.",
            "Combinar las dos mezclas y agregar la sal.",
            "Dejar fermentar en un recipiente tapado durante varias horas, hasta que aumente ligeramente de volumen.",
            "Engrasar ligeramente los moldes para idli.",
            "Verter la mezcla en los moldes sin llenarlos completamente.",
            "Cocinar al vapor durante aproximadamente 10 a 15 minutos.",
            "Dejar reposar unos minutos antes de desmoldar.",
            "Servir con sambar o chutney."
        ]
    },

    {
        id: 9,
        nombre: "Menemen",
        categoria: "Desayunos",
        origen: "Turquía",
        tipo: "Tradicional",
        descripcion: "Huevos cocinados con tomate, pimiento y especias en una preparación jugosa.",
        tiempo: 20,
        porciones: 2,
        imagen: "assets/menemen.jpg",
        dificultad: "Fácil",
        etiquetas: ["turca", "huevo", "tomate", "pimiento"],

        historia: "El menemen es una preparación tradicional de la cocina turca que combina huevos con tomates, pimientos y, en algunas versiones, cebolla y distintas especias. Su nombre está relacionado con la localidad de Menemen, situada en la provincia de Esmirna, en la región del Egeo. Es especialmente popular como parte del desayuno turco, una comida que suele incluir diversos alimentos para compartir, como quesos, aceitunas, panes, verduras y conservas. El menemen se prepara generalmente en una sartén, donde primero se cocinan los vegetales hasta formar una salsa y después se incorporan los huevos. Dependiendo de las preferencias, estos pueden mezclarse completamente con los demás ingredientes o dejarse parcialmente enteros. Existen debates entre quienes consideran que la cebolla debe formar parte de la receta y quienes prefieren omitirla. Esta variedad refleja cómo las recetas tradicionales pueden tener diferentes interpretaciones incluso dentro de una misma cultura. Se suele servir caliente y acompañarse con pan para aprovechar la salsa.",

        dato: "En Turquía existe un conocido debate gastronómico: ¿el menemen debe llevar cebolla o no? La respuesta suele depender de la tradición de cada familia.",

        seguridad: "Cocina los huevos hasta que estén completamente cuajados. Si preparas el platillo con anticipación, refrigera las sobras dentro de las siguientes dos horas y recalienta adecuadamente antes de servir.",
        
        ingredientes: [
            { nombre: "Huevos", cantidad: "3 piezas" },
            { nombre: "Tomates", cantidad: "3 piezas" },
            { nombre: "Pimiento verde", cantidad: "1 pieza" },
            { nombre: "Cebolla", cantidad: "1/2 pieza, opcional" },
            { nombre: "Aceite de oliva", cantidad: "2 cucharadas" },
            { nombre: "Pimentón", cantidad: "1/2 cucharadita" },
            { nombre: "Sal y pimienta", cantidad: "Al gusto" }
        ],

        preparacion: [
            "Picar los tomates, el pimiento y la cebolla si se desea utilizar.",
            "Calentar el aceite de oliva en una sartén.",
            "Sofreír la cebolla y el pimiento hasta que estén suaves.",
            "Agregar los tomates y el pimentón.",
            "Cocinar hasta que los tomates formen una salsa espesa.",
            "Incorporar los huevos y mezclarlos suavemente con los vegetales.",
            "Cocinar hasta que los huevos alcancen la consistencia deseada.",
            "Servir caliente acompañado de pan."
        ]
    },

    {
        id: 10,
        nombre: "Panqueques de plátano",
        categoria: "Desayunos",
        origen: "Cocina contemporánea",
        tipo: "Moderno",
        descripcion: "Panqueques suaves preparados con plátano maduro, huevo y harina.",
        tiempo: 20,
        porciones: 3,
        imagen: "assets/panqueques-platano.jpg",
        dificultad: "Fácil",
        etiquetas: ["moderna", "plátano", "desayuno", "dulce"],

        historia: "Los panqueques de plátano son una adaptación contemporánea de una preparación que existe desde hace siglos en distintas culturas: las tortitas hechas con masas líquidas cocinadas sobre superficies calientes. Los panqueques tradicionales tienen numerosas variantes alrededor del mundo y pueden elaborarse con diferentes harinas, líquidos y acompañamientos. La incorporación del plátano maduro permite aportar dulzor, aroma y humedad a la mezcla, creando una versión que se ha popularizado en recetas caseras y propuestas modernas de desayuno. No se trata de un platillo con un único país de origen, sino de una combinación que ha surgido y evolucionado en diferentes cocinas. Algunas versiones utilizan solamente plátano y huevo, mientras que otras incorporan harina, leche, avena o especias como la canela. Su popularidad también está relacionada con la búsqueda de preparaciones sencillas que aprovechan frutas maduras y permiten variar los desayunos cotidianos. Es un ejemplo de cómo una receta conocida puede transformarse mediante ingredientes disponibles y nuevas preferencias culinarias.",

        dato: "Cuanto más maduro esté el plátano, más dulce y aromática puede quedar la mezcla. ¡Es una buena forma de aprovechar esos plátanos que ya tienen muchas manchitas!",

        ingredientes: [
            { nombre: "Plátanos maduros", cantidad: "2 piezas" },
            { nombre: "Huevos", cantidad: "2 piezas" },
            { nombre: "Harina de trigo", cantidad: "1 taza" },
            { nombre: "Leche", cantidad: "1/2 taza" },
            { nombre: "Polvo para hornear", cantidad: "1 cucharadita" },
            { nombre: "Canela", cantidad: "1/2 cucharadita" },
            { nombre: "Aceite o mantequilla", cantidad: "Un poco para cocinar" }
        ],

        preparacion: [
            "Machacar los plátanos en un recipiente hasta formar un puré.",
            "Agregar los huevos y mezclar.",
            "Incorporar la leche y revolver.",
            "Añadir la harina, el polvo para hornear y la canela.",
            "Mezclar hasta obtener una masa uniforme.",
            "Calentar una sartén ligeramente engrasada.",
            "Verter pequeñas porciones de mezcla.",
            "Cocinar hasta que aparezcan burbujas en la superficie y voltear.",
            "Cocinar el otro lado hasta dorar.",
            "Servir con fruta, miel o el acompañamiento preferido."
        ]
    },


    {
        id: 11,
        nombre: "Mole poblano",
        categoria: "Comidas",
        origen: "Puebla, México",
        tipo: "Tradicional",
        descripcion: "Platillo mexicano de salsa espesa preparada con chiles, especias, semillas y otros ingredientes, servido tradicionalmente con pollo.",
        tiempo: 90,
        porciones: 4,
        imagen: "assets/mole-poblano.jpg",
        dificultad: "Difícil",
        etiquetas: ["mexicana", "poblana", "chocolate", "pollo"],

        historia: "El mole poblano es uno de los platillos más representativos de la gastronomía mexicana y está estrechamente relacionado con la historia culinaria de Puebla. Su preparación reúne ingredientes de distintas tradiciones alimentarias, como chiles, semillas, especias, frutos secos y, en algunas versiones, chocolate. La combinación de estos productos refleja los intercambios culturales y gastronómicos que ocurrieron durante el periodo colonial, cuando ingredientes originarios de América se encontraron con productos y técnicas llegados de Europa y otras regiones. Existen relatos populares que atribuyen su creación a las cocinas de conventos poblanos, aunque no hay una única historia comprobada sobre su nacimiento. Además, la palabra mole proviene del náhuatl molli, relacionada con las salsas o mezclas de ingredientes. Con el paso del tiempo, cada familia y comunidad desarrolló su propia manera de prepararlo, modificando las cantidades, los tipos de chile y las especias. Actualmente es un símbolo de la cocina poblana y suele servirse en celebraciones, reuniones familiares y festividades importantes.",

        dato: "Aunque algunas recetas incluyen chocolate, el mole poblano no debe saber principalmente a postre: su sabor se construye mediante el equilibrio de chiles, especias y otros ingredientes.",

        ingredientes: [
            { nombre: "Pechugas o piezas de pollo", cantidad: "4 piezas" },
            { nombre: "Chiles anchos", cantidad: "4 piezas" },
            { nombre: "Chiles mulatos", cantidad: "3 piezas" },
            { nombre: "Chiles pasilla", cantidad: "2 piezas" },
            { nombre: "Jitomates", cantidad: "2 piezas" },
            { nombre: "Cebolla", cantidad: "1/2 pieza" },
            { nombre: "Ajo", cantidad: "3 dientes" },
            { nombre: "Almendras", cantidad: "30 gramos" },
            { nombre: "Ajonjolí", cantidad: "2 cucharadas" },
            { nombre: "Chocolate mexicano", cantidad: "30 gramos" },
            { nombre: "Canela", cantidad: "1 trozo pequeño" },
            { nombre: "Caldo de pollo", cantidad: "2 tazas" },
            { nombre: "Aceite", cantidad: "2 cucharadas" },
            { nombre: "Sal", cantidad: "Al gusto" }
        ],

        preparacion: [
            "Cocer el pollo en agua con un poco de sal hasta que esté bien cocido y reservar el caldo.",
            "Retirar los tallos y las semillas de los chiles.",
            "Hidratar los chiles en agua caliente hasta que estén suaves.",
            "Asar los jitomates, la cebolla y los ajos.",
            "Tostar ligeramente las almendras, el ajonjolí y la canela.",
            "Licuar los chiles con los vegetales asados, las semillas, las especias y un poco de caldo.",
            "Calentar el aceite en una olla y cocinar la salsa a fuego bajo.",
            "Agregar el chocolate y mezclar hasta que se integre.",
            "Incorporar más caldo poco a poco hasta obtener una salsa espesa.",
            "Cocinar a fuego bajo, removiendo ocasionalmente.",
            "Servir el mole sobre el pollo cocido y decorar con ajonjolí."
        ]
    },

    {
        id: 12,
        nombre: "Ramen",
        categoria: "Comidas",
        origen: "Japón",
        tipo: "Tradicional",
        descripcion: "Sopa japonesa de fideos de trigo acompañada de caldo, vegetales, huevo y otros ingredientes.",
        tiempo: 60,
        porciones: 2,
        imagen: "assets/ramen.jpg",
        dificultad: "Media",
        etiquetas: ["japonesa", "fideos", "sopa", "caldo"],

        historia: "El ramen es uno de los platillos más conocidos de Japón, aunque sus antecedentes están relacionados con las sopas de fideos que llegaron desde China. Durante el siglo XX, estas preparaciones comenzaron a adaptarse al gusto japonés y evolucionaron hasta desarrollar una identidad propia. Su popularidad aumentó especialmente después de la Segunda Guerra Mundial, cuando los alimentos elaborados con harina de trigo adquirieron mayor presencia en la alimentación cotidiana. El ramen se compone generalmente de cuatro elementos: fideos, caldo, condimentos y acompañamientos. Sus variedades se distinguen por el tipo de caldo y los sabores utilizados. Entre las más conocidas se encuentran el shoyu, preparado con salsa de soya; el miso, que incorpora pasta fermentada de soya; el shio, de sabor salado y ligero; y el tonkotsu, elaborado tradicionalmente con caldo de huesos de cerdo. Cada región japonesa ha desarrollado estilos propios y restaurantes especializados. Actualmente el ramen también se prepara en muchos otros países, donde se adapta a los ingredientes locales sin perder su relación con la cultura gastronómica japonesa.",

        dato: "En Japón existen restaurantes especializados exclusivamente en ramen, y algunos dedican mucho tiempo a perfeccionar sus caldos y fideos.",

        ingredientes: [
            { nombre: "Fideos para ramen", cantidad: "200 gramos" },
            { nombre: "Caldo de pollo o verduras", cantidad: "1 litro" },
            { nombre: "Salsa de soya", cantidad: "3 cucharadas" },
            { nombre: "Huevos", cantidad: "2 piezas" },
            { nombre: "Cebollín", cantidad: "2 tallos" },
            { nombre: "Champiñones", cantidad: "100 gramos" },
            { nombre: "Zanahoria", cantidad: "1 pieza" },
            { nombre: "Ajo", cantidad: "2 dientes" },
            { nombre: "Jengibre", cantidad: "1 trozo pequeño" },
            { nombre: "Aceite", cantidad: "1 cucharada" }
        ],

        preparacion: [
            "Cocer los huevos durante aproximadamente 7 a 9 minutos y reservar.",
            "Picar el ajo, el jengibre, los champiñones y la zanahoria.",
            "Calentar el aceite en una olla y sofreír el ajo y el jengibre.",
            "Agregar el caldo y la salsa de soya.",
            "Incorporar los champiñones y la zanahoria.",
            "Cocinar durante unos minutos hasta que los vegetales estén suaves.",
            "Cocer los fideos por separado siguiendo las instrucciones del paquete.",
            "Colocar los fideos en tazones y agregar el caldo caliente.",
            "Añadir los huevos cortados por la mitad y el cebollín picado.",
            "Servir inmediatamente."
        ]
    },

    {
        id: 13,
        nombre: "Lasaña",
        categoria: "Comidas",
        origen: "Italia",
        tipo: "Tradicional",
        descripcion: "Capas de pasta intercaladas con salsa de carne, tomate, bechamel y queso.",
        tiempo: 75,
        porciones: 6,
        imagen: "assets/lasana.jpg",
        dificultad: "Media",
        etiquetas: ["italiana", "pasta", "queso", "carne"],

        historia: "La lasaña es una preparación tradicional de la cocina italiana que se caracteriza por sus capas de pasta y diferentes rellenos. Sus antecedentes se relacionan con antiguas preparaciones de masas cocidas, aunque la receta actual evolucionó durante siglos dentro de las tradiciones culinarias italianas. La región de Emilia-Romaña, especialmente Bolonia, es conocida por una de sus versiones más famosas: la lasaña alla bolognese, que combina láminas de pasta, ragú de carne, salsa bechamel y queso. Sin embargo, existen muchas otras variantes en Italia, algunas elaboradas con verduras, quesos o diferentes salsas. La preparación permite combinar ingredientes en capas que se hornean juntas, creando una textura característica. Con la migración italiana, la lasaña llegó a numerosos países y se adaptó a los ingredientes y preferencias de cada lugar. Actualmente existen versiones vegetarianas, de pollo, mariscos y muchas otras combinaciones. Su presencia en reuniones familiares y celebraciones la ha convertido en uno de los platos italianos más reconocidos internacionalmente.",

        dato: "La lasaña no siempre lleva carne: existen versiones tradicionales y modernas que utilizan verduras, quesos y otras combinaciones.",

        ingredientes: [
            { nombre: "Láminas de pasta para lasaña", cantidad: "12 piezas" },
            { nombre: "Carne molida", cantidad: "400 gramos" },
            { nombre: "Puré de tomate", cantidad: "2 tazas" },
            { nombre: "Cebolla", cantidad: "1/2 pieza" },
            { nombre: "Ajo", cantidad: "2 dientes" },
            { nombre: "Queso mozzarella", cantidad: "250 gramos" },
            { nombre: "Queso parmesano", cantidad: "50 gramos" },
            { nombre: "Leche", cantidad: "500 mililitros" },
            { nombre: "Mantequilla", cantidad: "40 gramos" },
            { nombre: "Harina", cantidad: "40 gramos" },
            { nombre: "Aceite de oliva", cantidad: "1 cucharada" },
            { nombre: "Sal y pimienta", cantidad: "Al gusto" }
        ],

        preparacion: [
            "Picar la cebolla y el ajo.",
            "Calentar el aceite y sofreír ambos ingredientes.",
            "Agregar la carne molida y cocinar hasta que cambie de color.",
            "Incorporar el puré de tomate, la sal y la pimienta.",
            "Cocinar la salsa durante aproximadamente 15 minutos.",
            "Para la bechamel, derretir la mantequilla en otra olla.",
            "Agregar la harina y mezclar durante un minuto.",
            "Incorporar la leche poco a poco, removiendo hasta espesar.",
            "Cocer las láminas de pasta si el empaque lo requiere.",
            "Colocar una capa de salsa en un recipiente para horno.",
            "Agregar pasta, salsa de carne, bechamel y queso.",
            "Repetir las capas hasta terminar los ingredientes.",
            "Cubrir con mozzarella y parmesano.",
            "Hornear a 180 °C durante aproximadamente 30 minutos.",
            "Dejar reposar unos minutos antes de servir."
        ]
    },

    {
        id: 14,
        nombre: "Curry de garbanzos",
        categoria: "Comidas",
        origen: "India",
        tipo: "Tradicional",
        descripcion: "Garbanzos cocinados en una salsa especiada de tomate, cebolla y leche de coco.",
        tiempo: 40,
        porciones: 4,
        imagen: "assets/curry-garbanzos.jpg",
        dificultad: "Fácil",
        etiquetas: ["india", "garbanzos", "vegetariana", "especias"],

        historia: "Los curries forman parte de una amplia familia de preparaciones del sur de Asia, especialmente de India, donde existen numerosas combinaciones de especias, vegetales, legumbres y salsas. La palabra curry se popularizó en Europa a partir de términos utilizados para describir diferentes guisos condimentados de la región, pero no representa una única receta tradicional. El curry de garbanzos tiene relación con preparaciones de legumbres muy presentes en distintas cocinas indias. Una de sus versiones conocidas es el chana masala, elaborado con garbanzos y una mezcla de especias, tomate, cebolla y otros ingredientes. Los garbanzos han sido importantes en la alimentación de muchas comunidades por su versatilidad y su capacidad para formar parte de platos abundantes. Según la región y la familia, estas preparaciones pueden incluir leche de coco, yogur, jengibre, ajo o diferentes mezclas de especias. Con el tiempo, las recetas de curry se difundieron por el mundo y dieron lugar a nuevas adaptaciones. Esta versión muestra cómo las legumbres pueden convertirse en el ingrediente principal de una comida llena de aromas y sabores.",

        dato: "En India existen mezclas de especias conocidas como masala. Cada familia o cocinero puede preparar una combinación diferente según el sabor que busca.",

        ingredientes: [
            { nombre: "Garbanzos cocidos", cantidad: "2 tazas" },
            { nombre: "Jitomates", cantidad: "3 piezas" },
            { nombre: "Cebolla", cantidad: "1 pieza" },
            { nombre: "Ajo", cantidad: "2 dientes" },
            { nombre: "Jengibre", cantidad: "1 trozo pequeño" },
            { nombre: "Leche de coco", cantidad: "200 mililitros" },
            { nombre: "Cúrcuma", cantidad: "1/2 cucharadita" },
            { nombre: "Comino", cantidad: "1 cucharadita" },
            { nombre: "Curry en polvo", cantidad: "1 cucharadita" },
            { nombre: "Aceite", cantidad: "2 cucharadas" },
            { nombre: "Sal", cantidad: "Al gusto" },
            { nombre: "Cilantro fresco", cantidad: "Al gusto" }
        ],

        preparacion: [
            "Picar la cebolla, el ajo, el jengibre y los jitomates.",
            "Calentar el aceite en una olla.",
            "Sofreír la cebolla hasta que esté transparente.",
            "Agregar el ajo y el jengibre.",
            "Incorporar la cúrcuma, el comino y el curry en polvo.",
            "Agregar los jitomates y cocinar hasta formar una salsa.",
            "Añadir los garbanzos y mezclar.",
            "Incorporar la leche de coco y la sal.",
            "Cocinar a fuego bajo durante 15 minutos.",
            "Servir caliente y decorar con cilantro."
        ]
    },

    {
        id: 15,
        nombre: "Ceviche peruano",
        categoria: "Comidas",
        origen: "Perú",
        tipo: "Tradicional",
        descripcion: "Pescado fresco marinado con limón, cebolla, ají y cilantro.",
        tiempo: 30,
        porciones: 4,
        imagen: "assets/ceviche-peruano.jpg",
        dificultad: "Media",
        etiquetas: ["peruana", "pescado", "limón", "mariscos"],

        historia: "El ceviche peruano es uno de los platillos más representativos de la gastronomía del Perú y está profundamente relacionado con las comunidades costeras del país. La preparación de pescado acompañado de ingredientes ácidos tiene antecedentes antiguos en las regiones del litoral sudamericano. Con la llegada de nuevos productos durante el periodo colonial, las técnicas y los ingredientes fueron cambiando hasta dar forma a las versiones actuales. El limón, la cebolla y el ají se convirtieron en elementos importantes de muchas recetas peruanas. El ceviche moderno suele elaborarse con pescado fresco cortado en trozos, que se mezcla con jugo de limón, cebolla roja, cilantro y ají. Se acompaña tradicionalmente con productos como camote y maíz. En Perú, el ceviche tiene un significado cultural que va más allá de la alimentación: forma parte de reuniones, celebraciones y de la identidad culinaria nacional. También existen distintas versiones en otros países latinoamericanos, cada una con ingredientes y técnicas propias. Su reconocimiento internacional demuestra la importancia de los productos marinos y las tradiciones costeras en la cocina peruana.",

        dato: "En Perú es común acompañar el ceviche con camote y maíz. Sus sabores y texturas contrastan con la acidez del limón y el picante del ají.",

        seguridad: "El jugo de limón no elimina de manera confiable los microorganismos presentes en el pescado crudo. Para una preparación más segura, utiliza pescado completamente cocido y enfriado, mantenlo refrigerado y evita dejarlo a temperatura ambiente durante periodos prolongados.",

        ingredientes: [
            { nombre: "Pescado blanco fresco", cantidad: "500 gramos" },
            { nombre: "Limones", cantidad: "10 piezas aproximadamente" },
            { nombre: "Cebolla morada", cantidad: "1 pieza" },
            { nombre: "Ají o chile al gusto", cantidad: "1 pieza" },
            { nombre: "Cilantro", cantidad: "Al gusto" },
            { nombre: "Camote cocido", cantidad: "1 pieza" },
            { nombre: "Maíz cocido", cantidad: "1 taza" },
            { nombre: "Sal", cantidad: "Al gusto" }
        ],

        preparacion: [
            "Mantener el pescado refrigerado hasta el momento de prepararlo.",
            "Cortar el pescado en cubos pequeños con utensilios limpios.",
            "Cortar la cebolla morada en tiras finas.",
            "Picar el cilantro y el ají.",
            "Colocar el pescado en un recipiente frío.",
            "Agregar el jugo de limón, la sal, la cebolla, el cilantro y el ají.",
            "Mezclar suavemente y servir inmediatamente.",
            "Acompañar con camote y maíz cocidos."
        ]
    },


    {
        id: 16,
        nombre: "Tajine de verduras",
        categoria: "Comidas",
        origen: "Marruecos",
        tipo: "Tradicional",
        descripcion: "Guiso de verduras y garbanzos cocinados lentamente con especias aromáticas.",
        tiempo: "50 minutos",
        porciones: 4,
        imagen: "assets/tajine-verduras.jpg",
        dificultad: "Media",
        etiquetas: ["Marruecos", "Verduras", "Tradicional", "Vegetariano"],
        historia: "El tajine es una preparación muy representativa de la cocina del norte de África, especialmente de Marruecos. Su nombre proviene del recipiente tradicional de barro en el que se cocina, caracterizado por una base amplia y una tapa cónica que ayuda a conservar el vapor. Este método permite cocinar lentamente carnes, verduras, legumbres y especias, consiguiendo sabores intensos. Las combinaciones cambian según la región, la temporada y las costumbres familiares. Aunque existen numerosas versiones, el tajine de verduras demuestra cómo ingredientes cotidianos pueden convertirse en un platillo abundante mediante la cocción lenta y el uso equilibrado de especias como comino, cúrcuma y jengibre.",
        dato: "El recipiente tradicional tiene una tapa cónica que ayuda a que el vapor circule durante la cocción.",
        ingredientes: [
            { nombre: "Zanahorias", cantidad: "2 piezas" },
            { nombre: "Calabacitas", cantidad: "2 piezas" },
            { nombre: "Papa", cantidad: "2 piezas" },
            { nombre: "Garbanzos cocidos", cantidad: "1 taza" },
            { nombre: "Jitomate", cantidad: "2 piezas" },
            { nombre: "Cebolla", cantidad: "1 pieza" },
            { nombre: "Ajo", cantidad: "2 dientes" },
            { nombre: "Caldo de verduras", cantidad: "2 tazas" },
            { nombre: "Aceite de oliva", cantidad: "2 cucharadas" },
            { nombre: "Comino", cantidad: "1 cucharadita" },
            { nombre: "Cúrcuma", cantidad: "1/2 cucharadita" },
            { nombre: "Jengibre en polvo", cantidad: "1/2 cucharadita" },
            { nombre: "Sal y pimienta", cantidad: "Al gusto" }
        ],
        preparacion: [
            "Lava y corta las zanahorias, calabacitas, papas, jitomates y cebolla en trozos medianos.",
            "Calienta el aceite en una olla amplia y sofríe la cebolla y el ajo picado.",
            "Agrega el comino, la cúrcuma y el jengibre. Mezcla para liberar sus aromas.",
            "Incorpora las zanahorias, las papas, los jitomates y el caldo de verduras.",
            "Tapa y cocina a fuego medio-bajo durante aproximadamente 20 minutos.",
            "Añade las calabacitas y los garbanzos cocidos.",
            "Continúa cocinando hasta que las verduras estén tiernas y el guiso tenga una consistencia espesa.",
            "Ajusta la sal y la pimienta antes de servir."
        ]
    },

    {
        id: 17,
        nombre: "Paella valenciana",
        categoria: "Comidas",
        origen: "Comunidad Valenciana, España",
        tipo: "Tradicional",
        descripcion: "Arroz preparado con pollo, verduras, azafrán y otros ingredientes tradicionales.",
        tiempo: "60 minutos",
        porciones: 4,
        imagen: "assets/paella-valenciana.jpg",
        dificultad: "Media",
        etiquetas: ["España", "Arroz", "Tradicional", "Mediterránea"],
        historia: "La paella valenciana nació en la Comunidad Valenciana, en el este de España, y está relacionada con las costumbres agrícolas de sus zonas rurales. Se preparaba en recipientes anchos y poco profundos, aprovechando ingredientes disponibles en el entorno, como arroz, verduras, pollo, conejo y, en algunas versiones, caracoles. Su nombre procede del recipiente en el que se cocina: la paella. Con el tiempo, el platillo se convirtió en uno de los símbolos gastronómicos más reconocidos de España. Actualmente existen muchas variantes, pero la paella valenciana tradicional tiene ingredientes y formas de preparación propias que la distinguen de otras recetas de arroz.",
        dato: "La palabra «paella» originalmente se refiere al recipiente donde se prepara, no solamente al platillo.",
        ingredientes: [
            { nombre: "Arroz", cantidad: "2 tazas" },
            { nombre: "Pollo en trozos", cantidad: "400 g" },
            { nombre: "Ejotes", cantidad: "150 g" },
            { nombre: "Garrofón o alubias grandes", cantidad: "100 g" },
            { nombre: "Jitomate triturado", cantidad: "2 piezas" },
            { nombre: "Caldo de pollo", cantidad: "5 tazas" },
            { nombre: "Aceite de oliva", cantidad: "3 cucharadas" },
            { nombre: "Azafrán", cantidad: "Una pizca" },
            { nombre: "Pimentón dulce", cantidad: "1 cucharadita" },
            { nombre: "Romero", cantidad: "Una ramita" },
            { nombre: "Sal", cantidad: "Al gusto" }
        ],
        preparacion: [
            "Calienta el aceite de oliva en una paellera o sartén amplia.",
            "Dora los trozos de pollo por todos sus lados y retíralos momentáneamente.",
            "Agrega los ejotes y el garrofón. Cocina durante unos minutos.",
            "Incorpora el jitomate triturado y el pimentón dulce.",
            "Regresa el pollo a la paellera y añade el caldo, el azafrán, el romero y la sal.",
            "Cuando el caldo hierva, agrega el arroz y distribúyelo uniformemente.",
            "Cocina a fuego medio sin remover constantemente, hasta que el arroz absorba el caldo y esté cocido.",
            "Deja reposar unos minutos antes de servir."
        ]
    },

    {
        id: 18,
        nombre: "Pad Thai",
        categoria: "Comidas",
        origen: "Tailandia",
        tipo: "Tradicional",
        descripcion: "Fideos de arroz salteados con huevo, verduras, salsa agridulce y cacahuates.",
        tiempo: "30 minutos",
        porciones: 4,
        imagen: "assets/pad-thai.jpg",
        dificultad: "Media",
        etiquetas: ["Tailandia", "Fideos", "Internacional", "Tradicional"],
        historia: "El Pad Thai es uno de los platillos más conocidos de Tailandia. Su popularidad creció especialmente durante la década de 1930 y los años posteriores, cuando se impulsaron alimentos elaborados con ingredientes locales, entre ellos los fideos de arroz. Su preparación también refleja influencias de las comunidades chinas que contribuyeron a la cultura culinaria tailandesa. La receta combina sabores dulces, ácidos, salados y ligeramente picantes. Aunque existen muchas versiones, suele prepararse con fideos de arroz, huevo, brotes de soya, salsa de tamarindo y cacahuates. Actualmente es un platillo representativo de la cocina tailandesa tanto dentro como fuera del país.",
        dato: "El equilibrio entre lo dulce, ácido, salado y picante es una característica importante de muchos platillos tailandeses.",
        ingredientes: [
            { nombre: "Fideos de arroz", cantidad: "250 g" },
            { nombre: "Huevo", cantidad: "2 piezas" },
            { nombre: "Pechuga de pollo", cantidad: "250 g" },
            { nombre: "Brotes de soya", cantidad: "1 taza" },
            { nombre: "Cebollín", cantidad: "3 tallos" },
            { nombre: "Zanahoria", cantidad: "1 pieza" },
            { nombre: "Cacahuates triturados", cantidad: "1/3 de taza" },
            { nombre: "Salsa de soya", cantidad: "2 cucharadas" },
            { nombre: "Pulpa de tamarindo", cantidad: "2 cucharadas" },
            { nombre: "Azúcar", cantidad: "1 cucharada" },
            { nombre: "Aceite", cantidad: "2 cucharadas" },
            { nombre: "Limón", cantidad: "1 pieza" }
        ],
        preparacion: [
            "Hidrata los fideos de arroz siguiendo las instrucciones de su empaque y escúrrelos.",
            "Corta el pollo en tiras pequeñas y cocina completamente en una sartén con aceite.",
            "Retira el pollo y, en la misma sartén, cocina los huevos batidos.",
            "Agrega la zanahoria rallada y los brotes de soya.",
            "Incorpora los fideos, el pollo, la salsa de soya, el tamarindo y el azúcar.",
            "Mezcla hasta integrar todos los ingredientes y calentar uniformemente.",
            "Añade el cebollín y los cacahuates triturados.",
            "Sirve con limón para ajustar el sabor."
        ]
    },

    {
        id: 19,
        nombre: "Feijoada brasileña",
        categoria: "Comidas",
        origen: "Brasil",
        tipo: "Tradicional",
        descripcion: "Guiso abundante de frijoles negros preparado con carne y acompañado de arroz.",
        tiempo: "2 horas y 30 minutos",
        porciones: 4,
        imagen: "assets/feijoada.jpg",
        dificultad: "Media",
        etiquetas: ["Brasil", "Frijoles", "Tradicional", "Sudamérica"],
        historia: "La feijoada es uno de los platillos más representativos de Brasil. Su desarrollo está relacionado con la historia colonial del país y con la combinación de tradiciones culinarias portuguesas, africanas e indígenas. Aunque suele difundirse la idea de que nació exclusivamente entre las personas esclavizadas que aprovechaban sobras de carne, esa explicación simplifica una historia mucho más compleja y no está demostrada como origen único. Las preparaciones de frijoles con carne tienen antecedentes en distintas tradiciones. En Brasil, la feijoada adquirió características propias, especialmente por el uso de frijoles negros y diferentes cortes de carne. Con el tiempo se convirtió en una comida asociada a reuniones familiares y celebraciones.",
        dato: "En Brasil suele acompañarse con arroz, farofa y rodajas de naranja, que aportan contraste al sabor intenso del guiso.",
        ingredientes: [
            { nombre: "Frijoles negros", cantidad: "2 tazas" },
            { nombre: "Carne de res en cubos", cantidad: "250 g" },
            { nombre: "Carne de cerdo", cantidad: "250 g" },
            { nombre: "Salchicha", cantidad: "150 g" },
            { nombre: "Cebolla", cantidad: "1 pieza" },
            { nombre: "Ajo", cantidad: "3 dientes" },
            { nombre: "Laurel", cantidad: "2 hojas" },
            { nombre: "Aceite", cantidad: "2 cucharadas" },
            { nombre: "Agua", cantidad: "Cantidad necesaria" },
            { nombre: "Sal y pimienta", cantidad: "Al gusto" }
        ],
        preparacion: [
            "Remoja los frijoles en agua durante varias horas, preferentemente desde la noche anterior.",
            "Escurre los frijoles y colócalos en una olla con agua limpia y las hojas de laurel.",
            "Cocina hasta que comiencen a suavizarse.",
            "En otra sartén, calienta el aceite y sofríe la cebolla y el ajo picados.",
            "Agrega la carne de res y la carne de cerdo. Cocina hasta que estén bien cocidas por fuera.",
            "Incorpora las carnes y la salchicha a la olla de frijoles.",
            "Continúa cocinando a fuego bajo hasta que los frijoles estén suaves y las carnes completamente cocidas.",
            "Ajusta la sal y la pimienta, y sirve caliente acompañado de arroz."
        ]
    },

    {
        id: 20,
        nombre: "Hamburguesa clásica",
        categoria: "Comidas",
        origen: "Estados Unidos",
        tipo: "Moderna",
        descripcion: "Pan suave relleno de carne de res, queso, lechuga, jitomate y otros acompañamientos.",
        tiempo: "35 minutos",
        porciones: 4,
        imagen: "assets/hamburguesa.jpg",
        dificultad: "Fácil",
        etiquetas: ["Estados Unidos", "Moderna", "Carne", "Internacional"],
        historia: "La hamburguesa moderna tiene una historia vinculada a los movimientos migratorios y a la transformación de la comida urbana. Su nombre recuerda al bistec al estilo de Hamburgo, una preparación de carne picada asociada con la ciudad alemana. Durante los siglos XIX y XX, las preparaciones de carne molida llegaron a Estados Unidos junto con distintas tradiciones europeas. Allí se popularizó la costumbre de servir la carne dentro de un pan, una presentación práctica para comer fuera de casa. Con el crecimiento de los restaurantes y la comida rápida, la hamburguesa se convirtió en un símbolo de la gastronomía estadounidense. Hoy existen innumerables versiones con ingredientes, panes y estilos de diferentes partes del mundo.",
        dato: "Aunque suele relacionarse con Estados Unidos, el nombre de la hamburguesa conserva una referencia a la ciudad alemana de Hamburgo.",
        seguridad: "La carne molida debe cocinarse completamente. Para comprobar su seguridad, verifica que alcance una temperatura interna de 71 °C. Evita colocar la carne cocida en el mismo plato que estuvo en contacto con la carne cruda.",
        ingredientes: [
            { nombre: "Carne molida de res", cantidad: "500 g" },
            { nombre: "Pan para hamburguesa", cantidad: "4 piezas" },
            { nombre: "Queso amarillo", cantidad: "4 rebanadas" },
            { nombre: "Lechuga", cantidad: "4 hojas" },
            { nombre: "Jitomate", cantidad: "1 pieza" },
            { nombre: "Cebolla", cantidad: "1 pieza" },
            { nombre: "Pepinillos", cantidad: "Al gusto" },
            { nombre: "Mayonesa", cantidad: "4 cucharadas" },
            { nombre: "Mostaza", cantidad: "2 cucharadas" },
            { nombre: "Sal y pimienta", cantidad: "Al gusto" }
        ],
        preparacion: [
            "Divide la carne molida en cuatro porciones y forma hamburguesas del mismo tamaño.",
            "Sazona con sal y pimienta por ambos lados.",
            "Cocina las hamburguesas en una sartén caliente hasta alcanzar una temperatura interna segura de 71 °C.",
            "Coloca una rebanada de queso sobre cada hamburguesa y deja que se derrita.",
            "Corta el jitomate y la cebolla en rodajas y lava y desinfecta la lechuga.",
            "Tuesta ligeramente los panes por la parte interior.",
            "Unta mayonesa y mostaza en los panes.",
            "Coloca la carne con queso, la lechuga, el jitomate, la cebolla y los pepinillos.",
            "Cierra la hamburguesa y sirve."
        ]
    }


];

window.recetas = recetas;