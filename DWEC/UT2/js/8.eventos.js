"use strict"

    /*
     * =========================================================================
     * TEMA 8: MANEJO DE EVENTOS EN JAVASCRIPT
     * -------------------------------------------------------------------------
     * Resumen para estudiar (3 formas de asociar eventos, vistas en `indexEventos.html`):
     * 1. En el HTML directamente (`onclick="saludar3()"`): forma antigua, poco recomendable.
     * 2. Propiedad del elemento (`boton.onclick = function(){...}`): solo permite UN
     *    manejador; si asignas otro, sobrescribe el anterior.
     * 3. `addEventListener("evento", funcion)`: forma moderna recomendada; permite
     *    añadir VARIOS manejadores al mismo evento y quitarlos con `removeEventListener`.
     * 4. Eventos de carga de página: `DOMContentLoaded` (solo HTML) vs `load` (todo).
     * =========================================================================
     */

    /*
     * BLOQUE 1: Manejador llamado desde el atributo HTML `onclick`
     * En `indexEventos.html`, `#idBoton3` tiene `onclick="saludar3()"`.
     * Nota: No está dentro de `{ ... }` porque si estuviera en un bloque local,
     * `saludar3` no sería global y el atributo `onclick` del HTML no la encontraría.
     */
    function saludar3(){
        alert("Saludar 3");
    }

    /*
     * BLOQUE 2: Asignación de eventos mediante propiedad (`elemento.onclick`)
     * Al asignar `boton4.onclick` dos veces seguidas, la segunda función
     * SOBRESCRIBE a la primera: al hacer clic solo salta `"Saludar 4.1"`.
     */
    let boton4 = document.querySelector("#idBoton4");

    boton4.onclick = function(){
        alert ("Saludar 4");
    }

    boton4.onclick = function(){
        alert ("Saludar 4.1");
    }

    /*
     * BLOQUE 3: Eventos con `addEventListener` y eliminación con `removeEventListener`
     * - `addEventListener` SÍ acumula manejadores sin sobrescribirlos:
     *   al pasar el ratón (`mouseover`) sobre `boton5`, se ejecutan TANTO
     *   `"Saludar 5"` como `accion` (`"Saludar 5.4"`).
     * - `mouseenter` / `mouseleave`: al entrar / salir del área del botón.
     * - `click`: al pulsar el botón.
     * - Para poder borrar un listener con `removeEventListener`, la función debe
     *   estar guardada en una variable/nombre (como `accion`), nunca anónima.
     * - Nota de estudio: en la línea 41 pone `boton4.removeEventListener(...)`,
     *   pero el listener estaba añadido en `boton5` (errata de clase; debería ser
     *   `boton5.removeEventListener("mouseover", accion)` para quitar `"Saludar 5.4"`).
     */
    let boton5 = document.querySelector("#idBoton5");
    console.log(boton5);

    let accion = function(){
        alert("Saludar 5.4")
    }

    boton5.addEventListener("mouseover", function(){
        alert("Saludar 5")
    });

    boton5.addEventListener("mouseover",accion)
    boton5.addEventListener("mouseenter", function(){
        alert("Saludar 5.1")
    });

    boton5.addEventListener("mouseleave", function(){
        alert("Saludar 5.2")
    });

    boton5.addEventListener("click", function(){
        alert("Saludar 5.3")
    });

    boton4.removeEventListener("mouseover", accion);

    /*
     * BLOQUE 4: Eventos de carga de la página (`DOMContentLoaded` vs `load`)
     * - `document` -> `DOMContentLoaded`: se dispara cuando el HTML ya está leído
     *   y el árbol DOM construido, SIN esperar a imágenes ni hojas CSS.
     * - `window` -> `load`: se dispara cuando se ha cargado absolutamente todo
     *   (HTML, CSS, imágenes, scripts externos...).
     */
    console.log(document);
    document.addEventListener("DOMContentLoaded", function(){
        console.log("Ya esta cargado el HTML")
    });

    console.log(window);
    window.addEventListener("load", function(){
        console.log("Ya esta cargado el HTML y el CSS");
    })