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
    console.log("array4 =", array4,"-> NO cambia porque array4 es una copia independiente.");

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
    console.log("Creamos un array con",numFilas,"posiciones para representar las filas.");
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
    let arrayBi3 = Array.from(Array(numFilas),() => new Array(numColumnas));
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

    console.log("Se crean",numFilas,"filas y cada fila tiene",numColumnas,"columnas con valor inicial 0.");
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
    console.log("Resultado:",arrayNumeros);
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
    console.log("Elemento eliminado:",elemento);
    console.log("Array después de pop:",elementos);

    // =========================================================
    // SHIFT
    // =========================================================

    console.log("\n--- SHIFT ---");
    console.log("Array antes de shift:", elementos);
    elemento = elementos.shift();
    console.log("shift() elimina el PRIMER elemento del array.");
    console.log("Elemento eliminado:",elemento);
    console.log("Array después de shift:",elementos);

    // =========================================================
    // REVERSE
    // =========================================================

    console.log("\n--- REVERSE ---");
    console.log("Array original antes de reverse:",elementos);

    // Creamos una copia antes de invertirlo
    let reversedElementos = [...elementos].reverse();
    console.log("reverse() invierte el orden de los elementos.");
    console.log("Array invertido:",reversedElementos);
    console.log("Array original:",elementos, "-> No cambia porque hemos utilizado [...elementos].");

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
    console.log("Resultado de menor a mayor:",myNumbers);

    // =========================================================
    // ORDENAR NÚMEROS DE MAYOR A MENOR
    // =========================================================

    console.log("\n--- ORDENAR NÚMEROS DE MAYOR A MENOR ---");
    myNumbers = [100, 5, 15, 1, 99];
    console.log("Array original:", myNumbers);
    myNumbers.sort((a, b) => b - a);
    console.log("Utilizamos sort((a, b) => b - a).");
    console.log("Al invertir la resta, conseguimos ordenar de MAYOR a MENOR.");
    console.log("Resultado de mayor a menor:",myNumbers);

    // =========================================================
    // ORDENAR STRINGS ALFABÉTICAMENTE
    // =========================================================

    console.log("\n========== ORDENACIÓN DE STRINGS ==========");
    console.log("\n--- ORDEN ALFABÉTICO CON SORT() ---");
    let myStrings = ["Zaragoza","Madrid","Barcelona","Sevilla"];
    console.log("Array original:",myStrings);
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
    console.log("Resultado alfabético:",myStrings);

    // =========================================================
    // ALFABÉTICAMENTE INVERSO
    // =========================================================

    console.log("\n--- ORDEN ALFABÉTICO INVERSO ---");
    myStrings = ["Zaragoza","Madrid","Barcelona","Sevilla"];
    console.log("Array original:",myStrings);
    myStrings.sort((a, b) => b.localeCompare(a));
    console.log("Utilizamos b.localeCompare(a) en lugar de a.localeCompare(b).");
    console.log("Al invertir el orden de comparación conseguimos un orden alfabético inverso.");
    console.log("Resultado de Z a A:",myStrings);

    // =========================================================
    // SORT() + REVERSE()
    // =========================================================

    console.log("\n--- SORT() + REVERSE() ---");
    myStrings = ["Zaragoza","Madrid","Barcelona","Sevilla"];
    console.log("Array original:",myStrings);
    myStrings.sort();
    console.log("Primero utilizamos sort() para ordenar de A a Z:");
    console.log(myStrings);
    myStrings.reverse();
    console.log("Después utilizamos reverse() para invertir el array:");
    console.log("Resultado de Z a A:",myStrings);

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

}