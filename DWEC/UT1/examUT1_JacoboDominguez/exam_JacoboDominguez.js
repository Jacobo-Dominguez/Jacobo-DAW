"use strict"
{
    const array_original = [
        { nombre: "Pepa Márquez Sete", DNI: "21147465T", edad: 6 },
        { nombre: "Federico García Molina", DNI: "24545535G", edad: 32 },
        { nombre: "María González Mújica", DNI: "45678912L", edad: 4 },
        { nombre: "Ángel García Álvarez", DNI: "28765000G", edad: 14 }
    ];


    /*
    Ejercicio 1: 
    Crea una función llamada ejercicio1 que reciba como parámetro el array original y devuelva un 
    array con los identificadores de los usuarios.  
    Un identificador está compuesto por: 
    - La primera letra (minúsculas y sin tildes) del nombre 
    - Las tres primeras letras del primer apellido (minúsculas y sin tildes) 
    - Las tres primeras del segundo apellido (minúsculas y sin tildes) 
    - Los tres últimos dígitos del DNI.  
    Usa la función map.  
    NOTA:  Se  entiende  que  siempre  existe  el  nombre  y  los  dos  apellidos,  y  ninguno  de  ellos  es 
    compuesto. Además, todos tienen, al menos, 3 caracteres. Y están separados por un espacio

    Salida esperada: [“pmarset465”, “fgarmol535”, “mgonmuj912”, “agaralv000”
    */

    function ejercicio1(array_original) {
        return array_original.map((elem) => {
            return elem.nombre.charAt(0).toLowerCase().replace("á", "a") // Con esto se coge la primer letra en minuscula (LowerCase) y quitamos las tildes replazandolas (replace)
                + elem.nombre.split(" ")[1].slice(0, 3)
                    .toLowerCase()
                    .replace("á", "a").replace("é", "e").replace("í", "i").replace("ó", "o").replace("ú", "u")
                // Cogemos el primer apellido (nombre.split(" ")[1]) y con (.slice(0, 3)) cogemos solo las 3 primeras letras y volvemos a quitar las tildes replazandolas (replace)
                + elem.nombre.split(" ")[2].slice(0, 3).toLowerCase().replace("á", "a").replace("é", "e").replace("í", "i").replace("ó", "o").replace("ú", "u")
                // Cogemos el segundo apellido (nombre.split(" ")[2]) y con (.slice(0, 3)) cogemos solo las 3 primeras letras y volvemos a quitar las tildes replazandolas (replace)
                + elem.DNI.slice(5, 8);
            // Cogemos el DNI y con (.slice(5, 8)) se cogen solo los 3 ultimos digitos
        })
    }
    console.log("Ejercicio 1");
    console.log(ejercicio1(array_original))

    /**
     * Ejercicio 2: Crea una función llamada ejercicio2 que reciba como parámetro el array original y devuelva un 
        array con los DNI que sean válidos.  Usa las funciones filter y map. (máximo 3p) (si no usas filter y map, máximo 2p) 
        NOTA: Los  DNI  pueden tener  la  letra  en mayúscula o minúscula  pero  no  tienen un  separador entre número y letra

        Salida esperada: [“21147465T”,” 24545535G”,” 28765000G”]
     */

    function es_valido(DNI) {
        const num_dni = DNI.replace(/[^0-9]/g, ''); // Se coge el DNI y se le quitan todos los caracteres que no sean numeros
        const letra = DNI.replace(/[^a-zA-Z]/g, ''); // Se coge el DNI y se le quitan todos los caracteres que no sean letras
        if (num_dni.length === 8 && letra.length === 1) { // Si el DNI tiene 8 numeros y 1 letra
            const letra_calculada = 'TRWAGMIFYPDSXBNJZSQVHLCKE'.charAt(num_dni % 23);
            return letra_calculada === letra.toUpperCase(); // Se devuelve true si la letra es correcta
        } else { // Si el DNI no tiene 8 numeros y 1 letra, no es valido
            return false;
        }
    }

    function ejercicio2(array_original) {
        return array_original.filter((elem) => { // Filtramos el array original para obtener los DNI que son validos
            return es_valido(elem.DNI);
        }).map((elem) => { // Mapeamos el array filtrado para obtener los DNI
            return elem.DNI;
        })
    }
    console.log("Ejercicio 2");
    console.log(ejercicio2(array_original))

    /**
     * Ejercicio 3:  Crea una función llamada ejercicio3 que devuelva el array de objetos ordenado de la siguiente manera: 
        - Si un número aleatorio entre 1 y 10 es par, las personas deben aparecer ordenados por su edad, de mayor a menor 
        - Si es impar, se ordenan por la longitud total de su nombre completo (de menor a mayor longitud).
        Usa el metodo sort

        Salida esperada: 
        Si el número aleatorio es par: [{nombre: "Federico García Molina", DNI: "24545535G", edad: 32}, 
        {nombre: "Ángel García Álvarez", DNI: "28765000G", edad: 14}, 
        {nombre: "Pepa Márquez Sete", DNI: "21147465T", edad: 6}, 
        {nombre: "María González Mújica", DNI: "45678912L", edad: 4}]  
        
        Si el número aleatorio es impar: [{nombre: "Federico García Molina", DNI: "24545535G", edad: 32}, 
        {nombre: "María González Mújica", DNI: "45678912L", edad: 4}, 
        {nombre: "Ángel García Álvarez", DNI: "28765000G", edad: 14}, 
        {nombre: "Pepa Márquez Sete", DNI: "21147465T", edad: 6}]
     */

    function ejercicio3(array_original) {
        const num_aleatorio = Math.floor(Math.random() * 10) + 1; // Se genera el numero aleatorio entre 1 y 10
        console.log("Número aleatorio: " + num_aleatorio);
        if (num_aleatorio % 2 === 0) { // Si es par el numero aleatorio se ordena de mayor a menor edad
            return array_original.sort((a, b) => b.edad - a.edad);
        } else { // Si es impar el numero aleatorio se ordena de menor a mayor longitud del nombre completo
            return array_original.sort((a, b) => a.nombre.length - b.nombre.length);
        }
    }
    console.log("Ejercicio 3");
    console.log(ejercicio3(array_original))

    /**
     * Ejercicio 4: Crea una función llamada ejercicio4 que reciba como parámetro el array original y devuelva un 
    array con las edades que sean el doble de un número primo ordenado de menor a mayor edad 
    NOTA1: Usa las funciones filter, sort y map.

    Salida esperada: [4, 6, 14] 
     */

    function ejercicio4(array_original) {
        // Hacemos uso de una funcion auxiliar para determinar que numero es primo
        function es_primo(num) {
            if (num <= 1) return false;
            for (let i = 2; i <= Math.sqrt(num); i++) { // Recorremos desde el 2 hasta la raiz cuadrada del numero
                if (num % i === 0) return false; // Si el numero es divisible por cualquier numero entre 2 y su raiz cuadrada, no es primo
            }
            return true; // Si no es divisible por ningun numero entre 2 y su raiz cuadrada, es primo
        }
        let edades = array_original.filter((elem) => { // Filtramos el array original para obtener las edades que son el doble de un numero primo
            return es_primo(elem.edad / 2);
        }).map((elem) => {
            return elem.edad;
        }).sort((a, b) => a - b); // Ordenamos las edades de menor a mayor
        return edades;
    }
    console.log("Ejercicio 4");
    console.log(ejercicio4(array_original))

}