"use strict"
{
    /*
     * =========================================================================
     * TEMA 1: EL OBJETO `window`, `document` Y COLECCIONES DEL DOM
     * -------------------------------------------------------------------------
     * Resumen para estudiar:
     * - `window` es el objeto global del navegador (representa la ventana/pestaña).
     * - `document` (o `window.document`) representa el árbol HTML cargado (DOM).
     * - Desde `document` se puede acceder rápido a partes y colecciones de la página.
     * =========================================================================
     */

    /*
     * BLOQUE 1: Acceso a la estructura principal del documento HTML
     * - `window`: objeto raíz del navegador (BOM).
     * - `document` / `window.document`: nodo raíz del documento HTML.
     * - `document.documentElement`: devuelve la etiqueta raíz `<html>` (con sus atributos, como `lang`).
     * - `document.head` y `document.body`: acceso directo a `<head>` y `<body>`.
     * - `document.doctype`, `document.characterSet`, `document.title`: metadatos básicos de la página.
     */
    console.log(window);
    console.log(window.document);
    console.log(window.document.documentElement);
    console.log(document.documentElement);
    console.log(document.head);
    console.log(document.body);
    console.log(document.doctype);
    console.log(document.characterSet);
    console.log(document.title);
    console.log(window.document.documentElement.lang);

    /*
     * BLOQUE 2: Colecciones integradas de `document`
     * Devuelven colecciones dinámicas (HTMLCollection) con elementos específicos del HTML:
     * - `document.links`: todos los enlaces `<a>` (y `<area>`) que tienen atributo `href`.
     * - `document.images`: todas las imágenes `<img>`.
     * - `document.forms`: todos los formularios `<form>`.
     * - `document.styleSheets`: hojas de estilo CSS enlazadas o `<style>`.
     * - `document.scripts`: etiquetas `<script>` del documento.
     */
    console.log(document.links);
    console.log(document.images);
    console.log(document.forms);
    console.log(document.styleSheets);
    console.log(document.scripts);

    /*
     * BLOQUE 3: Diferencia conceptual entre Node / NodeList y HTMLElement / HTMLCollection
     * - `Node` -> `NodeList`: lista de nodos (pueden ser elementos, textos, comentarios...).
     *   Tiene `.forEach()` disponible directamente.
     * - `HTMLElement` -> `HTMLCollection`: lista solo de etiquetas HTML (elementos).
     *   NO tiene `.forEach()` (por eso falla si se descomenta la línea de abajo);
     *   se recorre con `for...of`, `for` clásico usando `.length`, o convirtiéndola con `Array.from()`.
     */
    // Node
    // NodeList // [Node1, Node2, Node3, ....]

    // HTMLElement
    // HTMLCollection 

    /*
     * BLOQUE 4: Recorrer una `HTMLCollection` (`document.links`)
     * - `for...of` funciona perfectamente sobre una `HTMLCollection`.
     * - Nota de estudio: en el `for` clásico de abajo pone `myHTMLCo.size`, pero las
     *   HTMLCollection usan `.length` (no `.size`, que es de `Set`/`Map`), por eso no entra al bucle.
     */
    console.log(document.links);
    let myHTMLCo = document.links;
    //myHTMLCo.forEach(elem => console.log(elem));
    for (let elem of myHTMLCo) {
        console.log("xx" + elem);
    }

    for (let i=0; i<myHTMLCo.size; i++) {
        console.log("-");
    }

}