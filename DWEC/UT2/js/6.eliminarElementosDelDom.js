"use strict"
{
    /*
     * =========================================================================
     * TEMA 6: ELIMINAR Y REEMPLAZAR ELEMENTOS DEL DOM
     * -------------------------------------------------------------------------
     * Resumen para estudiar:
     * - `elemento.remove()`: desconecta el propio elemento del DOM (no devuelve nada).
     * - `padre.removeChild(hijo)`: desconecta un hijo concreto y lo DEVUELVE por si
     *   se quiere reutilizar o reinsertar en otro lugar.
     * - `padre.replaceChild(nuevo, antiguo)`: sustituye `antiguo` por `nuevo` y
     *   devuelve el nodo antiguo reemplazado.
     * =========================================================================
     */

    /*
    LOS NODOS REALMENTE NO SE ELIMINAN, SINO QUE SE DESCONECTAN DEL DOM
    A partir de la página 20.
    remove ()
    removeChild (nodoHijo)
    replaceChild(nodoNuevo,nodoAntiguo)
    */

    /*
     * BLOQUE 1: Eliminar un elemento directamente con `remove()`
     * Selecciona `<h3 id="idH3">` y lo desconecta del DOM (desaparece de la página).
     */
    let miElemento = document.querySelector("#idH3");
    miElemento.remove();

    /*
     * BLOQUE 2: Desconectar un hijo con `removeChild()` y reemplazar otro con `replaceChild()`
     * En `<ul id="idCoches">` hay dos `<li>`: `[0]` ("Ford Fiesta") y `[1]` ("Seat Ibiza").
     * 1. `removeChild(miElemento2.children[0])` quita "Ford Fiesta" y lo guarda en `hijosEliminados`.
     *    Al quitarlo, "Seat Ibiza" pasa a ser `children[0]`.
     * 2. `replaceChild(hijosEliminados, miElemento2.children[0])` sustituye "Seat Ibiza"
     *    por el antiguo "Ford Fiesta" guardado en `hijosEliminados`, quedando solo "Ford Fiesta".
     */
    let miElemento2 = document.querySelector("#idCoches");
    let hijosEliminados = miElemento2.removeChild(miElemento2.children[0]);

    console.log(miElemento2.children[0]);
    miElemento2.replaceChild(hijosEliminados, miElemento2.children[0]);

    
}