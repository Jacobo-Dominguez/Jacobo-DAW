"use strict"
{
    /*
     * =========================================================================
     * TEMA 2: SELECCIÓN DE ELEMENTOS EN EL DOM
     * -------------------------------------------------------------------------
     * Resumen para estudiar (métodos clásicos vs modernos):
     * - Clásicos (devuelven colecciones "vivas", salvo getElementById):
     *   - `getElementsByTagName("etiqueta")` -> HTMLCollection
     *   - `getElementsByClassName("clase")`  -> HTMLCollection
     *   - `getElementsByName("name")`        -> NodeList
     *   - `getElementById("id")`             -> 1 único Element (o null)
     * - Modernos con selectores CSS (los más usados hoy):
     *   - `querySelector("selectorCSS")`     -> Primer Element que coincida (o null)
     *   - `querySelectorAll("selectorCSS")`  -> NodeList estática con todos los que coincidan
     * =========================================================================
     */

    /*
     * BLOQUE 1: `getElementsByTagName("ul")`
     * Selecciona TODAS las etiquetas `<ul>` del HTML y devuelve una `HTMLCollection`.
     * Dentro del bucle se muestra cada `<ul>`, su contenido de texto (`textContent`)
     * y se limpia/divide por saltos de línea (`trim().split("\n")`) para pasarlo a array.
     */
    let listas = document.getElementsByTagName("ul");
    for (let elem of listas){
        console.log(elem);
        console.log(elem.textContent);
        let myArray1 = elem.textContent.trim().split("\n");
        console.log(myArray1);
        
    }
    
    console.log("-----------------");

    /*
     * BLOQUE 2: `getElementsByClassName("cListaVehiculos")`
     * Selecciona todos los elementos que tengan esa clase CSS (en index.html,
     * las listas de ciclomotores y coches). Devuelve una `HTMLCollection`.
     */
    listas = document.getElementsByClassName("cListaVehiculos");
        for (let elem of listas){
            console.log(elem);
            console.log(elem.textContent);
        }

    console.log("-----------------");

    /*
     * BLOQUE 3: `getElementsByName("nLista")`
     * Selecciona todos los elementos cuyo atributo `name` sea `"nLista"`.
     * Devuelve una `NodeList`, por lo que puede recorrerse tanto con `for...of`
     * (aquí abajo) como con `.forEach()` (en el bloque siguiente).
     */
    listas = document.getElementsByName("nLista");
        for (let elem of listas){
            console.log(elem);
            console.log(elem.textContent);
        }

    console.log("-----------------");

    /*
     * BLOQUE 4: Recorrer una `NodeList` con `.forEach()`
     * Demuestra que `getElementsByName` devuelve una `NodeList` y sí admite `.forEach()`.
     */
    listas = document.getElementsByName("nLista");
    listas.forEach(elem => {
        console.log(elem);
        console.log(elem.textContent);
    });

    console.log("-----------------");

    /*
     * BLOQUE 5: `getElementById("idCiclomotores")`
     * Busca el elemento único con ese `id` (sin `#`). Devuelve directamente el
     * elemento (o `null` si no existe), no una lista.
     */
    let elementoCicloMotor = document.getElementById("idCiclomotores");
    console.log(elementoCicloMotor);
    console.log(elementoCicloMotor.textContent);

    console.log("-----------------");

    /*
     * BLOQUE 6: `querySelector` por ID (`#idCoches`)
     * Usa sintaxis de selector CSS (`#` para id). Devuelve el primer elemento
     * que coincida con el selector.
     */
    let elemento = document.querySelector("#idCoches");  // id (#) o class (.)
    console.log(elemento);

    console.log("-----------------");

    /*
     * BLOQUE 7: `querySelector` por clase (`.cListaVehiculos`)
     * Usa `.` para indicar clase CSS. Aunque haya dos `<ul>` con esa clase,
     * `querySelector` devuelve SOLO el primero que encuentra en el documento.
     */
    elemento = document.querySelector(".cListaVehiculos"); // id (#) o class (.)
    console.log(elemento);

    console.log("-----------------");

    /*
     * BLOQUE 8: `querySelector` por nombre de etiqueta (`"ul"`, `"p"`)
     * Sin `#` ni `.`, busca por etiqueta HTML. Devuelve únicamente la primera
     * etiqueta `<ul>` y el primer `<p>` que aparezcan en el documento.
     */
    elemento = document.querySelector("ul"); // id (#) o class (.)
    console.log(elemento);
    elemento = document.querySelector("p"); // id (#) o class (.)
    console.log(elemento);
    console.log(elemento.textContent);

    console.log("-----------------");

    /*
     * BLOQUE 9: `querySelector` y `querySelectorAll` por atributo (`[name="nLista"]`)
     * Los corchetes `[atributo="valor"]` son selectores CSS por atributo:
     * - `querySelector('[name="nLista"]')`: devuelve solo el primer elemento coincidente.
     * - `querySelectorAll('[name="nLista"]')`: devuelve una `NodeList` con TODOS
     *   los elementos coincidentes, que luego se recorre con `.forEach()`.
     */
    elemento = document.querySelector('[name="nLista"]'); // id (#) o class (.)
    console.log(elemento);

    let elementos = document.querySelectorAll('[name="nLista"]');
    console.log(elementos);
    elementos.forEach(elemento => {
        console.log(elemento);
        console.log(elemento.textContent);
    });
}