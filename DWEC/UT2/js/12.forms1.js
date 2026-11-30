"use strict"
{
    /*
     * =========================================================================
     * TEMA 12: LECTURA Y EVENTOS DE CAMPOS DE FORMULARIO
     * -------------------------------------------------------------------------
     * Resumen para estudiar (sobre `indexForms.html`):
     * - Acceso directo a campos por su `name` desde el `<form>`: `form.nombreCampo`.
     * - Eventos de texto: `input` (cada tecla/cambio al instante) vs `change`
     *   (cuando pierde el foco o confirma el cambio).
     * - Radio buttons (`type="radio"`) y Checkboxes (`type="checkbox"`):
     *   se agrupan por `name`, y se comprueba si están marcados con `.checked`.
     * - Desplegable `<select>`: `.options`, `.selectedIndex` y `.selected`.
     * - `<datalist>`: sugerencias de autocompletado vinculadas a un `<input>`.
     * =========================================================================
     */

    /*
     * BLOQUE 1: Acceder a inputs de un formulario directamente por su atributo `name`
     * En `indexForms.html`, `#idForm1` tiene inputs con `name="nTexto"` y `name="nUrl"`.
     * Desde la referencia al `<form>` (`formularioCompleto`), se puede acceder a ellos
     * directamente como propiedades (`formularioCompleto.nTexto`) y cambiar su `.value`.
     */
    let formularioCompleto = document.querySelector("#idForm1");
    formularioCompleto.nTexto.value = "otro texto";
    formularioCompleto.nUrl.value = "otro url";

    /*
     * BLOQUE 2: `<input type="text">` y diferencia entre eventos `"input"` y `"change"`
     * - `.value` lee o escribe el contenido del cuadro de texto.
     * - Evento `"input"`: se dispara INMEDIATAMENTE en cada pulsación/pegado/borrado;
     *   `e.data` trae el último carácter introducido y `e.target.value` todo el texto.
     * - Evento `"change"`: se dispara solo cuando terminas de editar y sales del campo
     *   (pierde el foco) o pulsas Enter.
     */
    let inputText1 = document.querySelector("#idTexto1");
    console.log(inputText1);
    console.log(inputText1.value);

    inputText1.value = "otro valor para texto 1";
    console.log(inputText1.getAttribute("name"));

    inputText1.addEventListener("input", function (e) {
        //console.log(e);
        console.log(e.data); //* El dato que acaba de entrar
        //console.log(e.target);
        console.log(e.target.value); //* Valor total del input
    });

    inputText1.addEventListener("change", function (e) {
        //console.log(e.data);
        console.log(e.target.value);
        //console.log(inputText1.value);
    });

    /*
     * BLOQUE 3: `<textarea>` con `oninput` y `onchange`
     * Funciona igual que `<input type="text">`: usa `.value` (no `.textContent`) para
     * leer lo que escribe el usuario, y aquí usa propiedades `oninput` / `onchange`.
     */
    let textArea1 = document.querySelector("#idTextArea1");
    console.log(textArea1.value);
    textArea1.oninput = function (e) {
        console.log(e.data);
        console.log(e.target.value);
        // console.log(textArea1.value);
    }

    textArea1.onchange = function (e) {
        console.log(e.target.value);
    }

    /*
     * BLOQUE 4: Botones de opción (`<input type="radio">`)
     * Todos los radios del mismo grupo comparten `name="nrbtn1"` (solo uno puede estar marcado).
     * - `getElementsByName("nrbtn1")` devuelve una `NodeList` con todas las opciones.
     * - `elemento.previousElementSibling.textContent` lee el texto de su `<label>` anterior.
     * - `elemento.checked` es `true` en el radio que esté marcado inicialmente.
     * - El evento `"change"` en cada radio avisa cuando el usuario cambia la selección.
     */
    let radioButtons = document.getElementsByName("nrbtn1");
    console.log(`Hay ${radioButtons.length} opciones`);

    radioButtons.forEach(elemento => {
        // console.log(elemento);
        console.log(elemento.value);
        console.log(elemento.previousElementSibling.textContent);
    });

    for (let elemento of radioButtons) {
        if (elemento.checked) {
            console.log(`El elemento elegido es ${elemento.value}`)
        }
    }

    for (let elemento of radioButtons) {
        elemento.addEventListener("change", function (e) {
            console.log(elemento.value);
            console.log(this.value);
            console.log(e.target.value);
        })
    }

    /*
     * BLOQUE 5: Casillas de verificación (`<input type="checkbox">`)
     * A diferencia del radio, aquí se pueden marcar varias a la vez (`name="comidas"`).
     * Se recorre la `NodeList` para ver cuál está marcada (`.checked`) al cargar y se
     * añade un listener `"change"` a cada casilla para reaccionar al marcar/desmarcar.
     */
    //let checkboxes = document.querySelectorAll('input[name="comidas"]');
    let checkboxes = document.getElementsByName("comidas");
    console.log("Hay " + checkboxes.length);

    checkboxes.forEach(elemento => {
        //console.log(elemento);
        console.log(elemento.value);
        console.log(elemento.previousElementSibling.textContent);
        if (elemento.checked) {
            console.log(`La opcion marcada es ${elemento.value}`)
        }
        elemento.addEventListener("change", function (e) {
            if (elemento.checked) {
                console.log(`Voy a comer un ${elemento.previousElementSibling.textContent}`)
            } else {
                console.log(`Pos ya no voy a comer un ${elemento.previousElementSibling.textContent}`)
            }
        })
    });

    /*
     * BLOQUE 6: Lista desplegable (`<select id="idLenguajes">`)
     * - Cada `<option>` tiene un `.value` (ej. `"2"`) y un `.textContent` (ej. `"JavaScript"`).
     * - `seleccion.selectedIndex`: índice numérico (0, 1, 2...) de la opción elegida.
     * - `seleccion.options`: `HTMLOptionsCollection` con todas las `<option>` (se pasa
     *   por `Array.from()` para poder usar `.forEach()`).
     * - `seleccion.options[seleccion.selectedIndex]`: la `<option>` actualmente elegida.
     * - En `"change"` se muestran índice, `value` y texto cada vez que el usuario elige otro lenguaje.
     */
    let seleccion = document.querySelector("#idLenguajes");
    console.log(seleccion);
    for (let elemento of seleccion) {
        console.log(elemento);
        console.log(elemento.value);
        console.log(elemento.textContent);
        if (elemento.selected) {
            console.log(`La opcion seleccionada es ${elemento.value} y esta en la posicion ${seleccion.selectedIndex}`)
        }
    }

    Array.from(seleccion.options).forEach(elemento => {
        console.log(`El lenguaje elegido es ${elemento.value} y tiene el valor ${elemento.textContent}`)
    });
    console.log(seleccion.options[seleccion.selectedIndex].value)

    seleccion.addEventListener("change", function (e) {
        console.log(`El indice seleccionado es ${seleccion.selectedIndex}`);
        console.log("El valor del elemento seleccionado es " + seleccion.options[seleccion.selectedIndex].value);
        console.log("El texto del elemento seleccionado es " + seleccion.options[seleccion.selectedIndex].textContent)
    });

    /*
     * BLOQUE 7: Lista de sugerencias (`<datalist id="idFrutas">` + `<input id="idFrutas1">`)
     * - `listaDatos.options` contiene las `<option>` del `<datalist>` (valor `"1"` -> `"Sandia"`, etc.).
     * - Al cambiar el input `#idFrutas1`, se busca con `.find()` qué `<option>` del
     *   `datalist` tiene el mismo `.value` que escribió/eligió el usuario para obtener
     *   su texto descriptivo (`opcionSeleccionada.textContent`).
     * - Nota de estudio: `e.target.va` en la línea 117 es una errata (`e.target.value`) e imprime `undefined`.
     */
    //Datalist

    let listaDatos = document.querySelector("#idFrutas");
    Array.from(listaDatos.options).forEach(elemento => {
        console.log(elemento.value);
        console.log(elemento.textContent);
    });


    let cajaEntrada = document.querySelector("#idFrutas1");

    cajaEntrada.addEventListener("change", function (e) {
        console.log(cajaEntrada.value);
        console.log(e.target.va)
        //console.log(cajaEntrada.textContent);

        let opcionSeleccionada = Array.from(listaDatos.options).find((e) => e.value === cajaEntrada.value);
        if (opcionSeleccionada !== undefined) {
            console.log(`${opcionSeleccionada.textContent}`)
        }
    });




}