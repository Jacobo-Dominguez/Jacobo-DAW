"use strict"
{
    /*
     * =========================================================================
     * TEMA 14: EL OBJETO `FormData` PARA RECOGER DATOS DE UN FORMULARIO
     * -------------------------------------------------------------------------
     * Resumen para estudiar (sobre `indexFormdata.html`):
     * - `new FormData(formulario)` captura automáticamente todos los campos de
     *   un `<form>` que tengan atributo `name` como pares clave-valor.
     * - Métodos útiles de `FormData`:
     *   - `.get("name")`: devuelve el valor del campo con ese `name`.
     *   - `.values()`: iterador solo con los valores.
     *   - `.entries()`: iterador con pares `[clave, valor]`.
     * =========================================================================
     */

    /*
     * BLOQUE 1: Crear un `FormData` y leer sus campos (`get`, `values`, `entries`)
     * - `datos = new FormData(formulario)` lee los valores actuales de los inputs
     *   cuyos `name` son `"nombre"`, `"edad"` y `"email"`.
     * - Primer `for...of` sobre `datos.values()` imprime solo los valores.
     * - Segundo `for...of` sobre `datos.entries()` imprime arrays `[nombreCampo, valor]`.
     * - `Array.from(datos.values())[1]` convierte los valores a array y coge el segundo (`edad`).
     */
    let formulario = document.querySelector("#idFormulario");
    let datos = new FormData(formulario);
    console.log(datos.get("nombre"));
    console.log(datos.get("edad"));
    console.log(datos.get("email"));

    for (let campo of datos.values()) {
        console.log(campo);
    }

    for (let campo of datos.entries()) {
        console.log(campo);
    }

    console.log(Array.from(datos.values())[1]);

    /*
     * BLOQUE 2: Validación al enviar (`submit`) usando `FormData`
     * - Escucha el evento `"submit"` del formulario.
     * - Comprueba si la edad es par con `validarEdad(...)`. Si NO lo es, llama a
     *   `e.preventDefault()` para detener el envío y muestra el error debajo del campo.
     * - Notas de estudio (detalles importantes de estos apuntes):
     *   1) `datos` se creó arriba al cargar la página (no dentro del `submit`), por lo
     *      que `datos.get("edad")` tendría el valor inicial vacío salvo que se cree
     *      `new FormData(formulario)` dentro de la función del `submit`.
     *   2) En `mostrarMensajeError(..., edad)`, la variable `edad` no está definida
     *      como elemento del DOM (habría que seleccionarla, ej. `#idEdad`).
     */
    formulario.addEventListener("submit", function (e) {
        if (!validarEdad(datos.get("edad"))) {
            e.preventDefault();
            mostrarMensajeError("La edad debe ser par", edad);
            document.querySelector("#idBtnEnviar");
        }
    });

    /*
     * BLOQUE 3: Función `validarEdad(edad)`
     * Devuelve `true` si `edad` es un número par (resto de dividir entre 2 igual a 0).
     */
    let validarEdad = function (edad) {
        return edad % 2 === 0;
    }


    /*
     * BLOQUE 4: Mostrar un mensaje de error con clase CSS `.error` durante 3 segundos
     * Crea un `<p>`, le añade la clase `"error"` (definida en rojo y grande en el HTML),
     * lo coloca justo debajo de `elemento` (`afterend`) y lo borra a los 3000 ms.
     */
    let mostrarMensajeError = function (mensaje, elemento) {
        const alerta = document.createElement("p");
        //alerta.setAttribute("class", "error");
        alerta.classList.add("error");
        alerta.textContent = mensaje;

        elemento.insertAdjacentElement("afterend", alerta);
        setTimeout(() => {
            alerta.remove();
        }, 3000)
    }
}