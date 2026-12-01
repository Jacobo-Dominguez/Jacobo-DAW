"use strict"
{
    /*
     * =========================================================================
     * TEMA 13: VALIDACIÓN DE FORMULARIOS CON EVENTO `submit` Y EXPRESIONES REGULARES
     * -------------------------------------------------------------------------
     * Resumen para estudiar (sobre `indexForms2.html`):
     * - Interceptar el envío con `formulario.addEventListener("submit", ...)`
     *   y `e.preventDefault()` para validar antes de mandar los datos al servidor.
     * - Si todas las validaciones pasan, se llama manualmente a `formulario.submit()`.
     * - Validaciones por longitud y con Expresiones Regulares (`regex.test(valor)`).
     * - Mostrar mensajes de error temporales en el DOM con `setTimeout()` y `.remove()`.
     * =========================================================================
     */

    /*
     * BLOQUE 1: Interceptar el envío (`submit`) y validar los 3 campos
     * - `e.preventDefault()` frena el envío automático del formulario.
     * - Comprueba contraseña, texto y email usando banderas booleanas (`isValid...`).
     * - Si todas siguen en `true`, ejecuta `formulario.submit()` para enviarlo.
     * - Nota de estudio (apuntes incompletos/con erratas de clase):
     *   1) Línea 6 tiene un `let` suelto y falta `let isValidPasswd = true;`.
     *   2) `querySelector("idPassword")` le falta el `#` (`"#idPassword"`), y a
     *      `validarContrasena(password)` habría que pasarle `password.value`.
     */
    let formulario = document.querySelector("#idForm");
    formulario.addEventListener("submit", function (e) {
        e.preventDefault();
        let
        const password = document.querySelector("idPassword");
        // compruebas si esta todo ok, 
        if (!validarContrasena(password)) {
            mostrarMensajeError("La contraseña no es valida", password);
            isValidPasswd = false;
        }
        let isValidTexto = true;
        const texto = document.querySelector("#idTexto");
        if (!validarTexto(texto.value)) {
            mostrarMensajeError("La longitud debe estar entre 5 y 10", texto);
            isValidTexto = false;
        }

        let isValidEmail = true;
        const email = document.querySelector("#idEmail");
        if (!validarEmail(email.value)) {
            mostrarMensajeError("El email no es valido", email)
            isValidEmail = false;
        }

        if (isValidPasswd && isValidTexto && isValidEmail) {
            formulario.submit();
        }
        // si no


        //alert("funciona")
    });

    /*
     * BLOQUE 2: Función `validarTexto(texto)`
     * Devuelve `true` solo si el texto tiene entre 5 y 10 caracteres (inclusive).
     */
    function validarTexto(texto) {
        return texto.length >= 5 && texto.length <= 10;
    }

    /*
     * BLOQUE 3: Función `validarEmail(email)` con Expresión Regular
     * Comprueba el formato del correo con `.test(email)`:
     * - `^[a-zA-Z]`: empieza por letra.
     * - `[a-zA-Z0-9._-]+`: seguido de letras, números, `.`, `_` o `-`.
     * - `@[a-zA-Z0-9.-]+`: arroba y dominio.
     * - `\.[a-zA-Z]{2,6}$`: punto y extensión de 2 a 6 letras al final.
     */
    function validarEmail(email) {
        var validar_email = /^[a-zA-Z][a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return validar_email.test(email);
    }


    /*
     * BLOQUE 4: Función `validarContrasena(passwd)` con múltiples RegExp
     * Exige que se cumplan TODAS estas condiciones a la vez:
     * - `longitudValida`: entre 4 y 8 caracteres (`^.{4,8}$`).
     * - `tieneMinuscula`: al menos una minúscula (incluida `ñ`).
     * - `tieneMayuscula`: al menos una mayúscula (incluida `Ñ`).
     * - `tieneNumero`: al menos un dígito del 0 al 9.
     * - `tieneCaracterEspecial`: al menos un símbolo que no sea letra, número ni espacio.
     */
    function validarContrasena(passwd) {
        const longitudValida = /^.{4,8}$/.test(passwd);
        const tieneMinuscula = /[a-zñ]/.test(passwd);
        const tieneMayuscula = /[A-ZÑ]/.test(passwd);
        const tieneNumero = /[0-9]/.test(passwd);
        const tieneCaracterEspecial = /[^a-zA-Z0-9ñÑ\s]/.test(passwd);

        return longitudValida && tieneMinuscula && tieneMayuscula
            && tieneNumero && tieneCaracterEspecial;
    }

    /*
     * BLOQUE 5: Mostrar un mensaje de error temporal debajo del campo inválido
     * Crea un `<p>`, le pone el texto del mensaje, lo inserta justo después del
     * `elemento` fallido (`insertAdjacentElement("afterend", alerta)`) y programa
     * un temporizador `setTimeout` para eliminarlo a los 3 segundos (3000 ms).
     * Nota de estudio: `alerta.setAttribute()` está sin argumentos (quedó a medias
     * en clase, como en `14.formData.js` donde se le pone la clase `"error"`).
     */
    let mostrarMensajeError = function (mensaje, elemento) {
        const alerta = document.createElement("p");
        alerta.setAttribute()
        alerta.textContent = mensaje;

        elemento.insertAdjacentElement("afterend", alerta);
        setTimeout(() => {
            alerta.remove();
        }, 3000)
    }
}