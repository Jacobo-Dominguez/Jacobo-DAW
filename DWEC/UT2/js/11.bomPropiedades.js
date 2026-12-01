"use strict"
{
    /*
     * =========================================================================
     * TEMA 11: BOM (BROWSER OBJECT MODEL) - OBJETOS DEL NAVEGADOR
     * -------------------------------------------------------------------------
     * Resumen para estudiar (objetos que cuelgan de `window`, en `indexBOM.html`):
     * - `window.location`: información y control de la URL actual.
     * - `window.history`: historial de navegación de la pestaña (`back`, `forward`, `go`).
     * - `window.navigator`: información del navegador/dispositivo y APIs como Geolocalización.
     * - Métodos de ventana: `window.open()`, `window.close()`, `window.print()`.
     * =========================================================================
     */

    /*
     * BLOQUE 1: `window.location` (Partes de la URL actual)
     * Descompone la dirección de la página en consola:
     * - `href`: URL completa (ej. `http://127.0.0.1:5500/indexBOM.html`).
     * - `origin`: protocolo + host + puerto.
     * - `protocol`: `http:` o `https:` (o `file:`).
     * - `host`: dominio + puerto (ej. `127.0.0.1:5500`).
     * - `hostname`: solo dominio/IP (sin puerto).
     * - `port`: número de puerto.
     * - `pathname`: ruta del archivo tras el dominio (ej. `/indexBOM.html`).
     */
    console.log(window.location);
    console.log(window.location.href);
    console.log(window.location.origin);
    console.log(window.location.protocol);
    console.log(window.location.host);
    console.log(window.location.hostname);
    console.log(window.location.port);
    console.log(window.location.pathname);

    /*
     * BLOQUE 2: `window.history` (Moverse por el historial con botones dinámicos)
     * Crea tres botones en el `body`:
     * - `"Atras"` -> `history.go(-1)` (equivale a `history.back()`, ir 1 página atrás).
     * - `"Siguiente"` -> `history.go(1)` (equivale a `history.forward()`, ir 1 adelante).
     * - `"Refrescar"` -> `history.go(0)` (recarga la página actual).
     */
    console.log(window.history);

    let back = document.createElement("button");
    back.textContent = "Atras"
    document.body.append(back);
    back.onclick = function (e) {
        //window.history.back();
        window.history.go(-1);
    }

    let siguiente = document.createElement("button");
    siguiente.textContent = "Siguiente"
    document.body.append(siguiente);
    siguiente.onclick = function (e) {
        //window.history.forward();
        window.history.go(1)
    }

    let refrescar = document.createElement("button");
    refrescar.textContent = "Refrescar"
    document.body.append(refrescar);
    refrescar.onclick = function (e) {
        window.history.go(0)
    }

    /*
     * BLOQUE 3: `window.navigator` y API de Geolocalización (`geolocation.getCurrentPosition`)
     * - `userAgent`: cadena que identifica el navegador y sistema operativo.
     * - `connection`: info aproximada de la red (tipo de conexión, velocidad...).
     * - Al pulsar el botón `"Geolocalizar"`, llama a `getCurrentPosition(exito, error, opciones)`:
     *   1er callback (`verDatosGeolocalizacion`): se ejecuta si el usuario da permiso y
     *      recibe un objeto `pos` con `pos.coords`.
     *   2º callback (`error`): se ejecuta si se deniega el permiso o vence el `timeout`.
     *   3er parámetro (`opciones`): pide alta precisión, máx. 2000 ms de espera y sin caché.
     * - Nota de estudio: en los apuntes hay dos erratas en los nombres de propiedad:
     *   `coordenada.lonigtude` (real: `longitude`) y `coordenada.acurracy` (real: `accuracy`),
     *   por eso esas dos líneas imprimen `undefined`.
     */
    console.log(window.navigator);
    console.log(window.navigator.userAgent);
    console.log(window.navigator.connection);

    let getLocalizacion = document.createElement("button");
    getLocalizacion.textContent = "Geolocalizar";
    document.body.append(getLocalizacion);
    getLocalizacion.addEventListener("click", (e) => {
        window.navigator.geolocation.getCurrentPosition
            (verDatosGeolocalizacion, error, opciones);
    });

    const opciones = {
        enableHighAccuracy: true,
        timeout: 2000, //tiempo max espera
        maximumAge: 0 // no coge el dato de la caché
    }


    function verDatosGeolocalizacion(pos) {
        let coordenada = pos.coords;
        console.log("Tu ubicacion actual es: ");
        console.log(coordenada.latitude);
        console.log(coordenada.lonigtude);
        console.log(coordenada.acurracy + "Metros");
    }

    function error(err) {
        console.error(err.code + " - " + err.message);
    }

    /*
     * BLOQUE 4: Abrir, cerrar e imprimir ventanas (`window.open`, `close`, `print`)
     * Crea 3 botones:
     * - `"Abrir ventana"`: abre Google en una pestaña/ventana nueva (`window.open(...)`).
     *   Nota de estudio: con `"use strict"`, `ventana` no está declarada con `let`/`const`,
     *   por lo que al hacer clic lanzará `ReferenceError: ventana is not defined`.
     * - `"Cerrar ventana"`: llama a `window.close()` (por seguridad, los navegadores
     *   solo dejan cerrar ventanas que fueron abiertas por script con `window.open`).
     * - `"Imprimir ventana"`: abre el diálogo de impresión del navegador (`window.print()`).
     */
    let botonAbrirVentana = document.createElement("button");
    botonAbrirVentana.textContent = "Abrir ventana";
    document.body.appendChild(botonAbrirVentana);
    botonAbrirVentana.addEventListener("click", (evento) => {
        ventana = window.open("https://www.google.com")
    });

    let botonCerrarVentana = document.createElement("button");
    botonCerrarVentana.textContent = "Cerrar ventana";
    document.body.appendChild(botonCerrarVentana);
    botonCerrarVentana.addEventListener("click", (evento) => {
        window.close();
    });

    let botonImprimirVentana = document.createElement("button");
    botonImprimirVentana.textContent = "Imprimir ventana";
    document.body.appendChild(botonImprimirVentana);
    botonImprimirVentana.addEventListener("click", (evento) => {
        window.print();
    });
}