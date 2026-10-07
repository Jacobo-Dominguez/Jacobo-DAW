"use strict"
{
    console.log("========== DECLARACIÓN DE ARRAYS ==========");

    // Declaramos un array vacío
    let array = [];

    array[0] = 10;
    array[1] = 20;
    array[2] = "Martinez";

    console.log("Array creado con [] y añadiendo elementos mediante índices:");
    console.log("array =", array);

    // Creamos un array utilizando new Array()
    let array2 = new Array();
    array2[0] = 10;
    array2[2] = "20";

    console.log("\nArray2 creado con new Array():");
    console.log("array2 =", array2);
    console.log("array2[1] =", array2[1], "-> No hemos asignado ningún valor, por eso aparece undefined");
    console.log(`Mi array2 tiene ${array2.length} elementos/posiciones.`);

    // Creamos un array directamente con varios valores
    let array3 = [10, 20, 30, 40, 50];

    console.log("\nArray3 creado directamente:");
    console.log("array3 =", array3);
    console.log(`Mi array3 tiene ${array3.length} elementos.`);

    // =========================================================
    // CLONADO DE ARRAYS
    // =========================================================

    console.log("\n========== CLONADO DE ARRAYS ==========");

    // Por referencia
    let array4 = array3;
    console.log("array4 = array3");
    console.log("Esto NO crea una copia independiente.");
    console.log("array3 y array4 apuntan al mismo array.");

    // Para hacer una copia independiente utilizamos spread (...)
    array4 = [...array3];

    console.log("\narray4 = [...array3]");
    console.log("Ahora sí hemos creado una copia independiente.");
    console.log("array4 =", array4);
    console.log(`Mi array4 tiene ${array4.length} elementos.`);

    // Modificamos array3
    array3[4] = "La madrasta de Cenicienta";
    console.log("\nHemos cambiado array3[4].");
    console.log("array3 =", array3);
    console.log("array4 =", array4, "-> NO cambia porque array4 es una copia independiente.");

    // =========================================================
    // ARRAY BIDIMENSIONAL
    // =========================================================

    console.log("\n========== ARRAYS BIDIMENSIONALES ==========");

    let arrayBi = new Array();
    arrayBi[0] = [1, 2, 3];
    arrayBi[1] = [4, 5, 6];
    console.log("Array bidimensional creado manualmente:");
    console.log("arrayBi =", arrayBi);

    console.log("Representación mediante console.table():");
    console.table(arrayBi);

    // =========================================================
    // ARRAY BIDIMENSIONAL CON FILAS Y COLUMNAS
    // =========================================================

    console.log("\n========== ARRAY BIDIMENSIONAL CON FILAS Y COLUMNAS ==========");

    let numFilas = 2;
    let numColumnas = 3;

    console.log("Número de filas:", numFilas);
    console.log("Número de columnas:", numColumnas);
    let arrayBi2 = new Array(numFilas);
    console.log("Creamos un array con", numFilas, "posiciones para representar las filas.");
    for (let i = 0; i < numFilas; i++) {
        arrayBi2[i] = new Array(numColumnas);
        console.log(`Fila ${i} creada con ${numColumnas} columnas.`);
    }

    console.log("Array bidimensional vacío:");
    console.table(arrayBi2);

    // Ponemos null en la primera posición
    arrayBi2[0][0] = null;
    console.log("Hemos puesto null en arrayBi2[0][0].");
    console.log("null significa que hemos asignado explícitamente un valor vacío.");
    console.table(arrayBi2);

    // =========================================================
    // ARRAY.FROM
    // =========================================================

    console.log("\n========== ARRAY.FROM ==========");
    let arrayBi3 = Array.from(Array(numFilas), () => new Array(numColumnas));
    console.log("ArrayBi3 creado utilizando Array.from().");
    console.table(arrayBi3);

    // Rellenamos todas las posiciones con 0
    for (let i = 0; i < numFilas; i++) {
        for (let j = 0; j < numColumnas; j++) {
            arrayBi3[i][j] = 0;
        }
    }

    console.log("Hemos recorrido todas las filas y columnas con dos bucles for.");
    console.log("Ahora todas las posiciones contienen 0:");
    console.table(arrayBi3);

    // =========================================================
    // ARRAY.FROM + MAP + FILL
    // =========================================================

    console.log("\n========== CREACIÓN DE MATRIZ CON MAP Y FILL ==========");

    let arrayBi4 = Array.from(Array(numFilas).fill().map(() => Array(numColumnas).fill(0)));
    console.log("ArrayBi4 creado utilizando Array.from(), map() y fill().");

    console.log("Se crean", numFilas, "filas y cada fila tiene", numColumnas, "columnas con valor inicial 0.");
    console.table(arrayBi4);

    // =========================================================
    // SPREAD + MAP + FILL
    // =========================================================

    console.log("\n========== CREACIÓN DE MATRIZ CON SPREAD ==========");

    let arrayBi5 = [...Array(numFilas)].map(() => Array(numColumnas).fill(0));
    console.log("ArrayBi5 creado utilizando Spread (...), map() y fill().");
    console.table(arrayBi5);

    // =========================================================
    // OPERACIONES CON ARRAYS
    // =========================================================

    console.log("\n========== OPERACIONES CON ARRAYS ==========");


    // =========================================================
    // JOIN
    // =========================================================

    console.log("\n--- JOIN ---");
    let elementos = ["fuego", "aire", "agua"];
    console.log("Array original:", elementos);
    let str = elementos.join(" - ");
    console.log("join(' - ') une todos los elementos utilizando ' - ' como separador.");
    console.log("Resultado:", str);

    // =========================================================
    // SPLIT
    // =========================================================

    console.log("\n--- SPLIT ---");
    let strNumeros = "1,2,3,4,5";
    console.log("String original:", strNumeros);
    let arrayNumeros = strNumeros.split(",");
    console.log("split(',') separa el String cada vez que encuentra una coma.");
    console.log("Resultado:", arrayNumeros);
    console.log("IMPORTANTE: los valores todavía son Strings.");

    // Convertimos los Strings a números
    for (let i = 0; i < arrayNumeros.length; i++) {
        arrayNumeros[i] = parseInt(arrayNumeros[i]);
    }
    console.log("Después de utilizar parseInt(), los elementos son números:");
    console.log(arrayNumeros);

    // =========================================================
    // PUSH
    // =========================================================

    console.log("\n--- PUSH ---");
    console.log("Array antes de push:", elementos);
    elementos.push("tierra");
    console.log("push('tierra') añade 'tierra' AL FINAL del array.");
    console.log("Array después de push:", elementos);

    // =========================================================
    // POP
    // =========================================================

    console.log("\n--- POP ---");
    console.log("Array antes de pop:", elementos);
    let elemento = elementos.pop();
    console.log("pop() elimina el ÚLTIMO elemento del array.");
    console.log("Elemento eliminado:", elemento);
    console.log("Array después de pop:", elementos);

    // =========================================================
    // SHIFT
    // =========================================================

    console.log("\n--- SHIFT ---");
    console.log("Array antes de shift:", elementos);
    elemento = elementos.shift();
    console.log("shift() elimina el PRIMER elemento del array.");
    console.log("Elemento eliminado:", elemento);
    console.log("Array después de shift:", elementos);

    // =========================================================
    // REVERSE
    // =========================================================

    console.log("\n--- REVERSE ---");
    console.log("Array original antes de reverse:", elementos);

    // Creamos una copia antes de invertirlo
    let reversedElementos = [...elementos].reverse();
    console.log("reverse() invierte el orden de los elementos.");
    console.log("Array invertido:", reversedElementos);
    console.log("Array original:", elementos, "-> No cambia porque hemos utilizado [...elementos].");

    // =========================================================
    // SORT() CON NÚMEROS SIN COMPARADOR
    // =========================================================

    console.log("\n--- SORT() SIN COMPARADOR ---");
    let myNumbers = [100, 5, 15, 1, 99];
    console.log("Array original:", myNumbers);
    myNumbers.sort();
    console.log("Hemos utilizado sort() sin indicar cómo comparar los números.");
    console.log("IMPORTANTE: sort() por defecto convierte los elementos a String y los ordena según su valor Unicode/alfabético.");
    console.log("Resultado:", myNumbers);

    // =========================================================
    // ORDENAR NÚMEROS DE MENOR A MAYOR
    // =========================================================

    console.log("\n--- ORDENAR NÚMEROS DE MENOR A MAYOR ---");
    myNumbers = [100, 5, 15, 1, 99];
    console.log("Array original:", myNumbers);
    myNumbers.sort((a, b) => a - b);
    console.log("Utilizamos sort((a, b) => a - b).");
    console.log("Si a - b es negativo, 'a' va antes que 'b'.");
    console.log("Si a - b es positivo, 'b' va antes que 'a'.");
    console.log("Si a - b es 0, se consideran iguales para la ordenación.");
    console.log("Resultado de menor a mayor:", myNumbers);

    // =========================================================
    // ORDENAR NÚMEROS DE MAYOR A MENOR
    // =========================================================

    console.log("\n--- ORDENAR NÚMEROS DE MAYOR A MENOR ---");
    myNumbers = [100, 5, 15, 1, 99];
    console.log("Array original:", myNumbers);
    myNumbers.sort((a, b) => b - a);
    console.log("Utilizamos sort((a, b) => b - a).");
    console.log("Al invertir la resta, conseguimos ordenar de MAYOR a MENOR.");
    console.log("Resultado de mayor a menor:", myNumbers);

    // =========================================================
    // ORDENAR STRINGS ALFABÉTICAMENTE
    // =========================================================

    console.log("\n========== ORDENACIÓN DE STRINGS ==========");
    console.log("\n--- ORDEN ALFABÉTICO CON SORT() ---");
    let myStrings = ["Zaragoza", "Madrid", "Barcelona", "Sevilla"];
    console.log("Array original:", myStrings);
    myStrings.sort();
    console.log("sort() funciona correctamente para Strings porque los ordena alfabéticamente.");
    console.log("Resultado:", myStrings);

    // =========================================================
    // LOCALECOMPARE()
    // =========================================================

    console.log("\n--- ORDEN ALFABÉTICO CON LOCALECOMPARE() ---");
    myStrings = ["Zaragoza", "Madrid", "Barcelona", "Sevilla"];
    console.log("Array original:", myStrings);
    myStrings.sort((a, b) => a.localeCompare(b));
    console.log("Utilizamos localeCompare() para comparar los Strings teniendo en cuenta las reglas lingüísticas.");
    console.log("a.localeCompare(b) devuelve:");
    console.log("- Un número negativo si 'a' debe ir antes que 'b'.");
    console.log("- 0 si son equivalentes.");
    console.log("- Un número positivo si 'a' debe ir después de 'b'.");
    console.log("Resultado alfabético:", myStrings);

    // =========================================================
    // ALFABÉTICAMENTE INVERSO
    // =========================================================

    console.log("\n--- ORDEN ALFABÉTICO INVERSO ---");
    myStrings = ["Zaragoza", "Madrid", "Barcelona", "Sevilla"];
    console.log("Array original:", myStrings);
    myStrings.sort((a, b) => b.localeCompare(a));
    console.log("Utilizamos b.localeCompare(a) en lugar de a.localeCompare(b).");
    console.log("Al invertir el orden de comparación conseguimos un orden alfabético inverso.");
    console.log("Resultado de Z a A:", myStrings);

    // =========================================================
    // SORT() + REVERSE()
    // =========================================================

    console.log("\n--- SORT() + REVERSE() ---");
    myStrings = ["Zaragoza", "Madrid", "Barcelona", "Sevilla"];
    console.log("Array original:", myStrings);
    myStrings.sort();
    console.log("Primero utilizamos sort() para ordenar de A a Z:");
    console.log(myStrings);
    myStrings.reverse();
    console.log("Después utilizamos reverse() para invertir el array:");
    console.log("Resultado de Z a A:", myStrings);

    // =========================================================
    // RESUMEN
    // =========================================================

    console.log("\n========== RESUMEN ==========");
    console.log("sort() → ordena los elementos por defecto como Strings.");
    console.log("sort((a, b) => a - b) → números de MENOR a MAYOR.");
    console.log("sort((a, b) => b - a) → números de MAYOR a MENOR.");
    console.log("sort((a, b) => a.localeCompare(b)) → Strings de A a Z.");
    console.log("sort((a, b) => b.localeCompare(a)) → Strings de Z a A.");
    console.log("sort().reverse() → primero ordenamos y después invertimos.");

    // =========================================================
    // SLICE
    // =========================================================

    console.log("========== SLICE ==========");

    let nombres = ["Rita","Manuel","Miguel","Ana","Vanessa"];
    console.log("Array original:", nombres);

    // ---------------------------------------------------------
    // slice(1, 3)
    // ---------------------------------------------------------

    let nombresSeleccionados = nombres.slice(1, 3);
    console.log("\n--- slice(1, 3) ---");
    console.log("slice(1, 3) selecciona los elementos desde el índice 1 hasta ANTES del índice 3.");
    console.log("Índice 1:", nombres[1]);
    console.log("Índice 2:", nombres[2]);
    console.log("El índice 3 NO se incluye:", nombres[3]);
    console.log("Resultado:",nombresSeleccionados);

    // ---------------------------------------------------------
    // slice(1)
    // ---------------------------------------------------------

    nombresSeleccionados = nombres.slice(1);
    console.log("\n--- slice(1) ---");
    console.log("Si solo indicamos el índice inicial, slice() selecciona desde ese índice hasta el FINAL.");
    console.log("Resultado desde el índice 1:",nombresSeleccionados);

    // ---------------------------------------------------------
    // slice(-2)
    // ---------------------------------------------------------

    nombresSeleccionados = nombres.slice(-2);
    console.log("\n--- slice(-2) ---");
    console.log("Un índice negativo empieza a contar desde el FINAL del array.");
    console.log("slice(-2) selecciona los 2 últimos elementos.");
    console.log("Resultado:",nombresSeleccionados);

    // =========================================================
    // FILTER
    // =========================================================

    console.log("\n========== FILTER ==========");
    const usuarios = [{ name: "Juan", age: 34 },{ name: "Manoli", age: 41 },{ name: "JuanFran", age: 27 }];
    console.log("Array original de usuarios:");
    console.table(usuarios);

    // ---------------------------------------------------------
    // filter() utilizando function
    // ---------------------------------------------------------

    console.log("\n--- filter() con function ---");
    let usuariosMayores = usuarios.filter(function(usuario) {
        console.log(`Comprobando a ${usuario.name}, edad: ${usuario.age}`);
        return usuario.age >= 30;});
    console.log("filter() crea un NUEVO array solamente con los elementos que cumplen la condición.");
    console.log("Condición: usuario.age >= 30");
    console.table(usuariosMayores);

    // ---------------------------------------------------------
    // filter() utilizando arrow function
    // ---------------------------------------------------------

    console.log("\n--- filter() con arrow function ---");
    let usuariosMayores2 = usuarios.filter((usuario) => usuario.age >= 30);
    console.log("Esta versión hace exactamente lo mismo utilizando una arrow function.");
    console.table(usuariosMayores2);

    // =========================================================
    // FIND
    // =========================================================

    console.log("\n========== FIND ==========");

    // Expresión regular:
    // M → debe comenzar por M
    // [a-z]* → después puede tener letras
    // i → ignora mayúsculas/minúsculas
    let re = /M[a-z]*/i;
    console.log("Expresión regular utilizada:",re);

    // ---------------------------------------------------------
    // find() con test()
    // ---------------------------------------------------------

    console.log("\n--- find() con RegExp.test() ---");
    let usuarioEncontrado = usuarios.find(
        (usuario) => {console.log(`Buscando coincidencia en: ${usuario.name}`);return re.test(usuario.name);});
    console.log("find() devuelve el PRIMER elemento que cumple la condición.");
    console.log("Usuario encontrado:",usuarioEncontrado);

    // ---------------------------------------------------------
    // find() con match()
    // ---------------------------------------------------------

    console.log("\n--- find() con String.match() ---");
    usuarioEncontrado = usuarios.find((usuario) => usuario.name.match(re));
    console.log("También podemos utilizar match() para comprobar si el nombre coincide con la expresión regular.");
    console.log("Usuario encontrado:", usuarioEncontrado);

    // =========================================================
    // SOME
    // =========================================================

    console.log("\n========== SOME ==========");
    let esxiste = usuarios.some((usuario) => usuario.age == 27);
    console.log("some() comprueba si AL MENOS UN elemento cumple la condición.");
    console.log("Condición: usuario.age == 27");
    console.log("¿Existe algún usuario con 27 años?:", esxiste);

    // =========================================================
    // FINDINDEX
    // =========================================================

    console.log("\n========== FINDINDEX ==========");
    let index = usuarios.findIndex((usuario) => usuario.age === 22);
    console.log("findIndex() devuelve la posición del PRIMER elemento que cumple la condición.");
    console.log("Estamos buscando un usuario con 22 años.");
    console.log("Resultado:",index);
    console.log("Si devuelve -1 significa que NO se ha encontrado ningún elemento.");

    // =========================================================
    // CONCAT
    // =========================================================

    console.log("\n========== CONCAT ==========");

    const Array1 = ["a", "b", "c"];
    const Array2 = ["d", "e", "f"];

    console.log("Array1:", Array1);
    console.log("Array2:", Array2);


    // ---------------------------------------------------------
    // concat()
    // ---------------------------------------------------------

    const Array3 = Array1.concat(Array2);
    console.log("\n--- concat() ---");
    console.log("concat() une dos arrays y devuelve un NUEVO array.");
    console.log("Resultado:",Array3);

    // ---------------------------------------------------------
    // Spread (...)
    // ---------------------------------------------------------

    const Array4 = [...Array1, ...Array2];
    console.log("\n--- Spread (...) ---");
    console.log("También podemos unir arrays utilizando el operador spread (...).");
    console.log("Resultado:",Array4);

    // =========================================================
    // REDUCE
    // =========================================================

    console.log("\n========== REDUCE ==========");
    console.log("reduce() permite recorrer un array y acumular un resultado.");
    console.log("Su estructura básica es: reduce((acumulador, valorActual) => ..., valorInicial)");

    // ---------------------------------------------------------
    // Sumar edades
    // ---------------------------------------------------------

    console.log("\n--- Sumar edades de usuarios ---");
    let sumaEdades = usuarios.reduce((acc, valorActual) => {console.log(`Acumulador: ${acc} | Edad actual: ${valorActual.age}`);
            return acc + valorActual.age;},0);
    console.log("Suma total de las edades:",sumaEdades);

    // ---------------------------------------------------------
    // Sumar números
    // ---------------------------------------------------------

    console.log("\n--- Sumar números ---");
    const misNumeros = [1, 2, 3, 4, 5];
    console.log("Array:", misNumeros);
    sumaEdades = misNumeros.reduce((acc, va) => acc + va,0);
    console.log("reduce() suma todos los números.");
    console.log("Resultado:",sumaEdades);

    // ---------------------------------------------------------
    // Unir arrays dentro de un array
    // ---------------------------------------------------------

    console.log("\n--- REDUCE + CONCAT ---");
    const miArrayDeArrayConNumeros = [[0, 1],[2, 3],[4, 5]];
    console.log("Array original:",miArrayDeArrayConNumeros)
    console.log("Queremos convertirlo en: [0, 1, 2, 3, 4, 5]");
    let miArrayDeNumeros = miArrayDeArrayConNumeros.reduce(
        (acc, va) => {
            console.log("Acumulador:", acc, "| Array actual:", va);
            return acc.concat(va);},[]);
    console.log("Resultado final:", miArrayDeNumeros);

    // =========================================================
    // INCLUDES
    // =========================================================

    console.log("\n========== INCLUDES ==========");
    const motos = ["yamaha","ducati","suzuki"];
    console.log("Array de motos:",motos);
    let incluye = motos.includes("vespa");
    console.log("includes() comprueba si un elemento existe dentro del array.");
    console.log("Estamos buscando: 'vespa'");
    console.log("¿Existe 'vespa'?:",incluye);
    console.log("Resultado false porque 'vespa' no está dentro del array.");

    // =========================================================
    // ITERAR ARRAYS
    // =========================================================

    console.log("\n========== ITERAR SOBRE ARRAYS ==========");
    let vector = [1,2,"A","F",-1,2.4];
    console.log("Array que vamos a recorrer:",vector);

    // =========================================================
    // FOR CLÁSICO
    // =========================================================

    console.log("\n--- FOR ---");
    console.log("El for clásico utiliza un índice para acceder a cada posición.");
    for (let i = 0; i < vector.length; i++) {
        console.log(`Índice ${i} → valor: ${vector[i]}`);
    }

    // =========================================================
    // FOREACH
    // =========================================================

    console.log("\n--- FOREACH ---");
    console.log("forEach() ejecuta una función una vez por cada elemento.");
    vector.forEach((elem) => console.log("Elemento:",elem));

    // ---------------------------------------------------------
    // FOREACH CON POSICIÓN
    // ---------------------------------------------------------

    console.log("\n--- FOREACH CON ÍNDICE ---");
    vector.forEach((elem, pos) => console.log(`Posición ${pos} → ${elem}`));

    // =========================================================
    // MAP
    // =========================================================

    console.log("\n========== MAP ==========");
    console.log("map() recorre un array y CREA UN NUEVO ARRAY con el resultado de cada elemento.");

    // ---------------------------------------------------------
    // MAP CON BLOQUE
    // ---------------------------------------------------------

    console.log("\n--- MAP CON BLOQUE ---");
    let valores = vector.map((elem) => {console.log("Procesando elemento:",elem); return elem;});
    console.log("Nuevo array creado por map():");
    console.table(valores);

    // ---------------------------------------------------------
    // MAP EN UNA SOLA LÍNEA
    // ---------------------------------------------------------

    console.log("\n--- MAP EN UNA LÍNEA ---");
    valores = vector.map((elem) => elem);
    console.log("Esta versión hace exactamente lo mismo de forma más corta.");
    console.table(valores);

    // =========================================================
    // MAP PARA OBTENER UNA PROPIEDAD
    // =========================================================

    console.log("\n--- MAP PARA OBTENER EDADES ---");
    console.table(usuarios);
    let nuevasEdades = usuarios.map((usuario) => usuario.age * 2);
    console.log("map() puede transformar cada objeto en otro valor.");
    console.log("En este caso multiplicamos cada edad por 2.");
    console.log("Nuevas edades:",nuevasEdades);

    // =========================================================
    // MAP MODIFICANDO LOS OBJETOS
    // =========================================================

    console.log("\n--- MAP MODIFICANDO OBJETOS ---");
    console.log("IMPORTANTE: aquí estamos modificando directamente los objetos originales.");
    let nuevosUsuarios = usuarios.map((usuario) => {usuario.age *= 2;return usuario;});
    console.log("Usuarios después de multiplicar las edades por 2:");
    console.table(nuevosUsuarios);

    // =========================================================
    // MAP + SPREAD
    // =========================================================

    console.log("\n--- MAP + SPREAD ---");
    let nuevosUsuarios3 = usuarios.map((usuario) => {return {...usuario, altura: usuario.age * 1.73};});
    console.log("Creamos nuevos objetos utilizando spread (...).");
    console.log("Además añadimos una nueva propiedad llamada 'altura'.");
    console.table(nuevosUsuarios3);

    // =========================================================
    // FOR OF
    // =========================================================

    console.log("\n========== FOR OF ==========");
    console.log("for...of permite recorrer directamente los VALORES del array.");
    let nuevosUsuarios4 = [];
    for (let usuario of usuarios) {console.log("Usuario actual:", usuario); nuevosUsuarios4.push(usuario); }
    console.log("Array creado utilizando for...of:");
    console.table(nuevosUsuarios4);

    // =========================================================
    // RESUMEN
    // =========================================================

    console.log("\n========== RESUMEN ==========");
    console.log("slice() → obtiene una parte del array sin modificar el original.");
    console.log("filter() → crea un array con los elementos que cumplen una condición.");
    console.log("find() → devuelve el primer elemento que cumple una condición.");
    console.log("some() → devuelve true si AL MENOS UN elemento cumple una condición.");
    console.log("findIndex() → devuelve la posición del primer elemento encontrado. Si no existe → -1.");
    console.log("concat() → une arrays y devuelve uno nuevo.");
    console.log("reduce() → transforma todo el array en un único resultado.");
    console.log("includes() → comprueba si un elemento existe.");
    console.log("for → recorre utilizando índices.");
    console.log("forEach() → ejecuta una función para cada elemento.");
    console.log("map() → recorre y CREA un nuevo array transformando los elementos.");
    console.log("for...of → recorre directamente los valores.");
    console.log("\n========== FIN ==========");
}
