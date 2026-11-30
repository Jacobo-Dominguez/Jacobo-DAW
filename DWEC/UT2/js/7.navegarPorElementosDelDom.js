"use strict"
{
    /*
     * =========================================================================
     * TEMA 7: NAVEGAR POR EL DOM (ELEMENTOS vs NODOS)
     * -------------------------------------------------------------------------
     * Resumen para estudiar (diferencia clave de examen):
     * - Propiedades de ELEMENTO (`children`, `parentElement`, `firstElementChild`,
     *   `lastElementChild`, `previousElementSibling`, `nextElementSibling`):
     *   Solo tienen en cuenta ETIQUETAS HTML (`<div>`, `<li>`, `<p>`...). Ignoran
     *   saltos de línea, espacios y comentarios `<!-- -->`. (Lo más usado).
     * - Propiedades de NODO (`childNodes`, `parentNode`, `firstChild`, `lastChild`,
     *   `previousSibling`, `nextSibling`):
     *   Incluyen TODOS los nodos: etiquetas HTML, nodos de texto (espacios/saltos
     *   de línea del HTML) y nodos comentario `<!-- ... -->`.
     * =========================================================================
     */

    /*
    PARA NAVEGAR POR ELEMENTOS
    children : devuelve un array de HTMLCollection con los elementos hijo del elemento en cuestión
    parentElement : devuelve el elemento padre o null si no tiene 
    firstElementChild = children[0] = primer hijo
    lastElementChild = children[ultimo]  = children[children.length-1] = último hijo
    previousElementSibling : devuelve el elemento hermano previo (null si no tiene)
    nextElementSibling : devuelve el siguiente elemento hermano (null si no tiene) 
    */

    /*
     * BLOQUE 1: Navegar por los elementos hijos y el padre de `document.body`
     * - `document.body.children` muestra solo las etiquetas hijas directas de `<body>`.
     * - Se recorre con `for...of` (porque `children` es una `HTMLCollection`).
     * - `document.body.parentElement` devuelve `<html>`.
     */
    console.log(document.body.children);
    console.log(document.body.children.length);
    console.log("=========")
    for(let elemento of document.body.children){
        console.log(elemento);
    }
    console.log("=========")
    console.log(document.body.parentElement);

    /*
     * BLOQUE 2: Navegar por hijos y hermanos de `#idAviones` (solo Elementos)
     * En `index.html`, `#idAviones` tiene comentarios dentro, pero como usamos
     * propiedades `*Element*`, esos comentarios se ignoran:
     * - `firstElementChild` -> primer `<li>` ("Leadbottom").
     * - `lastElementChild`  -> último `<li>` ("Dusty Crophopper").
     * - `previousElementSibling` -> elemento HTML anterior a `#idAviones` (`<ul id="idCoches">`).
     * - `nextElementSibling`     -> elemento HTML siguiente (`<a class="enlace">`).
     */
    let ulAviones = document.querySelector("#idAviones");
    let primerAvion = ulAviones.firstElementChild; // children[0]
    console.log(primerAvion.textContent);

    let ultimoAvion = ulAviones.lastElementChild; // children[children.length -1]
    console.log(ultimoAvion.textContent);

    let ulCoches = ulAviones.previousElementSibling;
    console.log(ulCoches);

    let enlace = ulAviones.nextElementSibling;
    console.log(enlace);

    /**
     * PARA NAVEGAR POR LOS NODOS
     * childNodes : devuelve un array de NodeList con los nodos hijos del elemento en cuestión
     * parentElement : devuelve el nodo padre o null si no tiene 
     * firstChild : devuelve el primer nodo hijo
     * lastChild : devuelve el último nodo hijo
     * previousSibling : devuelve el anterior nodo hermano
     * nextSibling : devuelve el siguiente nodo hermano
     */

    /*
     * BLOQUE 3: Navegar por NODOS (`childNodes`, `firstChild`, `nextSibling`, etc.)
     * - `document.body.childNodes` devuelve una `NodeList` (admite `.forEach()`), e incluye
     *   texto suelto (como `"hola"` y los saltos de línea `\n`), comentarios y etiquetas.
     * - `document.body.parentNode` devuelve `<html>`.
     * - En `ulAviones`:
     *   - `firstChild` suele ser un nodo `#text` (el salto de línea tras `<ul id="idAviones">`).
     *   - `firstChild.nextSibling` será el nodo comentario `<!-- Comentario 1-->`.
     *   - `.previousSibling` vuelve atrás al `#text`.
     *   - `lastChild` será el salto de línea `#text` antes de `</ul>`.
     */
    console.log(document.body.childNodes);
    console.log(document.body.childNodes.length);

    document.body.childNodes.forEach(nodo => console.log(nodo));
    console.log(document.body.parentNode);
    console.log(ulAviones.firstChild);
    console.log(ulAviones.firstChild.nextSibling);
    console.log(ulAviones.firstChild.nextSibling.previousSibling);
    console.log(ulAviones.lastChild);

}