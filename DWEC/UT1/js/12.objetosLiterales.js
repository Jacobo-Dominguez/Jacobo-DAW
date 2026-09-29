"use strict";
{
    console.log("========== OBJETOS: PERSONA ==========");

    let persona = {
        nombre: "pepe",
        edad: 30,
        ciudad: "Sevilla"
    }

    console.log("Creamos el objeto persona:");
    console.log(persona);

    console.log("Accedemos a la propiedad 'nombre' usando el punto:");
    console.log("persona.nombre =", persona.nombre);


    console.log("========== MODIFICAR PROPIEDADES ==========");

    console.log("Cambiamos persona.nombre de 'pepe' a 'Juan'");
    persona.nombre = "Juan";

    console.log("Ahora el objeto persona es:");
    console.log(persona);


    console.log("========== ACCESO CON CORCHETES ==========");

    console.log("También podemos acceder a una propiedad usando corchetes:");
    console.log('persona["edad"] =', persona["edad"]);

    console.log("Cambiamos persona['edad'] de 30 a 31");
    persona["edad"] = 31;

    console.log("Ahora el objeto persona es:");
    console.log(persona);


    console.log("========== OBJETO ANIMAL ==========");

    let animal = {
        nombre: "perro",
        raza: "labrador",
        edad: 5,
        color: "marrón",

        dimensiones: {
            altura: 60,
            longitud: 100
        },

        maullar() {
            console.log("miau")
        }
    }

    console.log("Creamos el objeto animal:");
    console.log(animal);


    console.log("======= OBJETO DENTRO DE OTRO OBJETO =======");

    console.log("animal.dimensiones nos da el objeto dimensiones:");
    console.log(animal.dimensiones);

    console.log("animal.dimensiones.altura nos da la altura:");
    console.log(animal.dimensiones.altura);


    console.log("========== console.table() ==========");

    console.log("console.table() muestra el objeto en forma de tabla:");
    console.table(animal);


    console.log("======== MODIFICAMOS UNA PROPIEDAD ========");

    console.log("La altura actual es:", animal.dimensiones.altura);

    console.log("Cambiamos animal.dimensiones.altura de 60 a 70");

    animal.dimensiones.altura = 70;

    console.log("La nueva altura es:", animal.dimensiones.altura);

    console.log("Objeto animal después de modificar la altura:");
    console.table(animal);


    console.log("========== MÉTODOS ==========");

    console.log("animal.maullar es una función/método del objeto.");

    console.log("Ejecutamos animal.maullar():");
    animal.maullar();


    console.log("========== Object.keys() ==========");

    console.log("Object.keys(animal) devuelve un array con los NOMBRES de las propiedades:");
    console.log(Object.keys(animal));


    console.log("========== Object.values() ==========");

    console.log("Object.values(animal) devuelve un array con los VALORES de las propiedades:");
    console.log(Object.values(animal));


    console.log("========== DESTRUCTURING ==========");

    console.log("Extraemos nombre, raza y altura mediante destructuring:");

    const {
        nombre,
        raza,
        dimensiones: { altura }
    } = animal;

    console.log("Variable nombre =", nombre);
    console.log("Variable raza =", raza);
    console.log("Variable altura =", altura);


    console.log("===== DESTRUCTURING CAMBIANDO EL NOMBRE =====");

    console.log("Extraemos 'altura', pero guardamos el valor en una variable llamada 'a'.");

    const { altura: a, longitud } = animal.dimensiones;

    console.log("Variable a =", a);
    console.log("Variable longitud =", longitud);


    console.log("========== REFERENCIAS ==========");

    const producto = {
        nombre: "reloj",
        tipo: "bolsillo",
        tamaño: "grande"
    };

    const colores = {
        esfera: "blanco",
        correa: "negro"
    };

    console.log("Objeto producto:");
    console.log(producto);

    console.log("Objeto colores:");
    console.log(colores);


    console.log("========== OBJETO CON REFERENCIAS ==========");

    console.log("Creamos productoCompleto:");
    console.log("const productoCompleto = { producto, colores };");

    const productoCompleto = { producto, colores };

    console.log("productoCompleto:");
    console.log(productoCompleto);

    console.log("Accedemos al nombre mediante productoCompleto.producto.nombre:");

    console.log(
        "productoCompleto.producto.nombre =",
        productoCompleto.producto.nombre
    );


    console.log("====== MODIFICAMOS EL OBJETO ORIGINAL ======");

    console.log("Antes del cambio:");
    console.log("producto.nombre =", producto.nombre);

    console.log("Cambiamos producto.nombre de 'reloj' a 'anillo'.");

    producto.nombre = "anillo";

    console.log("Ahora producto.nombre =", producto.nombre);

    console.log(
        "Como productoCompleto.producto apunta al mismo objeto,",
        "también encontramos 'anillo':"
    );

    console.log(
        "productoCompleto.producto.nombre =",
        productoCompleto.producto.nombre
    );


    console.log("========== SPREAD (...) ==========");

    console.log("Creamos productoCompletoCopia usando ...");

    const productoCompletoCopia = {
        ...producto,
        ...colores
    };

    console.log("El operador ... copia las propiedades dentro de un nuevo objeto.");

    console.log("productoCompletoCopia:");
    console.log(productoCompletoCopia);


    console.log("===== RESUMEN DE REFERENCIA VS COPIA ======");

    console.log("producto:");
    console.log(producto);

    console.log("productoCompleto:");
    console.log(productoCompleto);

    console.log("productoCompleto.producto apunta al mismo objeto que producto.");

    console.log("productoCompletoCopia:");
    console.log(productoCompletoCopia);

    console.log("productoCompletoCopia es un objeto nuevo creado mediante spread (...).");
}
