"use strict"
{
    /*
     * =========================================================================
     * TEMA 3: CREAR Y CLONAR NODOS EN MEMORIA
     * -------------------------------------------------------------------------
     * Resumen para estudiar:
     * - `document.createComment()`, `document.createTextNode()` y
     *   `document.createElement()` crean nodos EN MEMORIA, pero todavía NO están
     *   en el HTML visible hasta que se insertan (ej. con `append`).
     * - `isConnected` indica `true`/`false` según si el nodo está en el DOM o no.
     * - `cloneNode(false)` clona solo el nodo; `cloneNode(true)` clona en profundidad
     *   (nodo + todos sus hijos).
     * =========================================================================
     */

    /*
     * BLOQUE 1: Creación de nodos de comentario, texto y clonación superficial
     * - `createComment(...)` crea un nodo `<!-- ... -->`.
     * - `createTextNode(...)` crea un nodo de texto puro.
     * - `cloneNode()` (sin parámetro o `false`) copia el nodo sin hijos.
     */
    // Crear un comentario
    let comentario = document.createComment("Esto es un comentario");
    // Crear un nodo de texto
    let nodoTexto = document.createTextNode("Esto es un nodo de texto");
    // Clonar nodos
    let otroNodoTexto = nodoTexto.cloneNode();

    /*
     * BLOQUE 2: Comprobar si un nodo está conectado al DOM (`isConnected`)
     * Como ni `comentario` ni `nodoTexto` se han añadido al `document.body` (ni a
     * ningún otro elemento del DOM), ambos imprimen `"no esta conectado"`.
     */
    comentario.isConnected?console.log("esta conectado"):console.log("no esta conectado");
    nodoTexto.isConnected?console.log("esta conectado"):console.log("no esta conectado");

    /*
     * BLOQUE 3: Crear elementos HTML (`createElement`) y anidarlos (`append`)
     * Se crean dos `<div>` en memoria y se mete `nuevoDiv2` dentro de `nuevoDiv`.
     * Resultado en memoria: `<div>Nuevo div<div>Nuevo div 2</div></div>`.
     */
    let nuevoDiv = document.createElement("div");
    nuevoDiv.textContent = "Nuevo div";

    let nuevoDiv2 = document.createElement("div");
    nuevoDiv2.textContent = "Nuevo div 2";
    nuevoDiv.append(nuevoDiv2);
    console.log(nuevoDiv);

    /*
     * BLOQUE 4: Clonación profunda (`cloneNode(true)`) e independencia del clon
     * - `nuevoDiv.cloneNode(true)` copia `nuevoDiv` Y todo su contenido hijo (`nuevoDiv2`).
     *   (Si fuera `cloneNode(false)` copiaría solo `<div ></div>` vacío).
     * - Al cambiar después `nuevoDiv.textContent = "otro texto"`, se borran sus hijos
     *   originales y se queda solo ese texto, pero `nuevoDiv3` mantiene la copia intacta
     *   porque es un nodo independiente en memoria.
     */
    let nuevoDiv3 = nuevoDiv.cloneNode(true);
    console.log(nuevoDiv3);

    nuevoDiv.textContent = "otro texto";
    console.log(nuevoDiv);
    console.log(nuevoDiv3);

}