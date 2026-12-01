"use strict"
{
    /*
     * =========================================================================
     * TEMA 9: EL OBJETO `Event` (INFORMACIÓN DEL EVENTO DISPARADO)
     * -------------------------------------------------------------------------
     * Resumen para estudiar:
     * Cuando ocurre un evento, el navegador pasa automáticamente a la función
     * manejadora un parámetro (`evento` o `e`) con toda la información:
     * - Tipo de evento (`evento.type`) y elemento que lo originó (`evento.target`).
     * - Coordenadas del ratón (`clientX/Y`, `offsetX/Y`, `screenX/Y`).
     * - Teclas pulsadas (`key`, `code`) y modificadores (`ctrlKey`, `altKey`, `shiftKey`).
     * - Cancelar el comportamiento por defecto del navegador (`evento.preventDefault()`).
     * - Fases/opciones del listener, como `{ capture: true }`.
     * =========================================================================
     */

    /*
     * BLOQUE 1: Preparación de elementos en `indexEventos.html`
     * Se selecciona `#idBoton5`, se crea un `<p>` (`miP1`) y se inserta en el DOM
     * justo después del abuelo/tío correspondiente subiendo por `parentElement`
     * y retrocediendo dos hermanos (`previousElementSibling`).
     */
    let boton5 = document.querySelector("#idBoton5");
    console.log(boton5);

    let miP1 = document.createElement("p");
    document.body.append(miP1);
    boton5.parentElement.previousElementSibling
        .previousElementSibling
        .insertAdjacentElement("afterend", miP1);


    /*
     * BLOQUE 2: Evento `mousemove` y coordenadas del ratón en el objeto `evento`
     * Al mover el puntero sobre `boton5`:
     * - `evento.button`: botón del ratón pulsado.
     * - `x`, `y` / `clientX`, `clientY`: coordenadas respecto al área visible del navegador (viewport).
     * - `offsetX`, `offsetY`: coordenadas relativas a la esquina superior izquierda del propio botón.
     * - (Comentado) `screenX`, `screenY`: coordenadas respecto a la pantalla física del monitor.
     */
    boton5.addEventListener("mousemove", function(evento){
        console.log(evento);
        console.log(evento.button);
        console.log(evento.x);
        console.log(evento.y);

        console.log(evento.clientX);
        console.log(evento.clientY);

        console.log(evento.offsetX);
        console.log(evento.offsetY);

        // miP1.textContent = "X = " + evento.x  + " Y = " + evento.y;
        // miP1.innerHTML += "<br> X = <strong>" + evento.clientX  + "</strong> Y = " + evento.clientY;
        // miP1.innerHTML += "<br> X = <strong>" + evento.offsetX  + "<strong> Y = " + evento.offsetY;
        // miP1.innerHTML += "<br> X = <strong>" + evento.screenX  + "<strong> Y = " + evento.screenY;
    });

    /*
     * BLOQUE 3: Una única función manejadora (`mostrarMensaje`) para varios eventos
     * Usa `evento.type` para distinguir qué evento la disparó:
     * - `"keyup"` (al soltar una tecla teniendo el botón enfocado):
     *   - `evento.code`: código físico de la tecla (ej. `"KeyA"`).
     *   - `evento.key`: carácter generado (ej. `"a"` o `"A"`).
     * - `"click"`:
     *   - `evento.detail`: número de clics seguidos (1 = simple, 2 = doble...).
     *   - `ctrlKey`, `altKey`, `shiftKey`: `true` si se pulsaba esa tecla al hacer clic.
     *   - `evento.target`: el elemento HTML que recibió el clic.
     * - `"dblclick"`:
     *   - `this.textContent = "Hola"`: como se pasó `mostrarMensaje` directamente
     *     con `function(...)` (no flecha), `this` apunta al propio `boton5`.
     * - `"contextmenu"` (clic derecho):
     *   - `evento.preventDefault()`: evita que salga el menú contextual del navegador.
     */
    let mostrarMensaje = function(evento){
        console.log(evento.type);
        if(evento.type == "keyup"){
            console.log(evento.code);
            console.log(evento.key);
        }else if(evento.type == "click"){
            // console.log(evento.x);
            // console.log(evento.y);
            // console.log(evento.clientX);
            // console.log(evento.clientY);
            // console.log(evento.screenX);
            // console.log(evento.screenY);
            // console.log(evento.button);
            console.log(evento.detail);
            console.log(evento.ctrlKey);            
            console.log(evento.altKey);            
            console.log(evento.shiftKey);            
            console.log(evento.target);  // Elemento HTML  
            console.log(evento.target.name);            
            console.log(evento.target.textContent);            
        }else if (evento.type == "dblclick"){
            console.log("doble click");
            this.textContent = "Hola";
        }else if (evento.type == "contextmenu"){
            evento.preventDefault();
            console.log("boton derecho");
        }
    }

    /*
     * BLOQUE 4: Registro de múltiples eventos y uso de `{ capture: true }`
     * - Se enlazan `keyup`, `click`, `dblclick` y `contextmenu` sobre `boton5`.
     * - El último `addEventListener("contextmenu", ..., { capture: true })` se registra
     *   en fase de captura, por eso se ejecuta ANTES que el otro listener de
     *   `contextmenu` aunque esté escrito después.
     */
    boton5.addEventListener("keyup", (evento) => mostrarMensaje(evento));
    boton5.addEventListener("click", (evento) => mostrarMensaje(evento));
    boton5.addEventListener("dblclick", mostrarMensaje);
    boton5.addEventListener("contextmenu", mostrarMensaje); // Solo se captura el evento una vez
    boton5.addEventListener("contextmenu", function(){ // Para que se ejecute el 1º cuando se captura varias veces el mismo evento 
        console.log("click con el boton derecho");
    }, {capture: true});


    /*
     * BLOQUE 5: Chuleta teórica de eventos más comunes en JS/HTML
     */
    /*
    LISTA DE EVENTOS:
        onfocus: al obtener un foco. 
        onblur: al salir del foco de un elemento.
        onchange: al hacer un cambio en un elemento.
        onclick: al hacer un click en el elemento.
        ondblclick: al hacer doble click en un elemento.
        onkeydown: al pulsar una tecla (sin soltarla).
        onkeyup: al soltar una tecla pulsada.
        onkeypress: al pulsar una tecla.
        onload: al cargarse una página.
        onunload: al descargarse una página (salir de ella).
        onmousedown: al hacer clic de ratón (sin soltarlo).
        onmouseup: al soltar el botón del ratón previamente pulsado.
        onmouseover: al entrar encima de un elemento con el ratón.
        onmouseout: al salir de encima de un elemento con el ratón.
        onsubmit: al enviar los datos de un formulario.
        onreset: al resetear los datos de un formulario.
        onselect: al seleccionar un texto.
        onresize: al modificar el tamaño de la página del navegador. 
        contextmenu: al hacer click con el botón derecho.
    */
}