"use strict"
{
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

    function validarTexto(texto) {
        return texto.length >= 5 && texto.length <= 10;
    }

    function validarEmail(email) {
        var validar_email = /^[a-zA-Z][a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return validar_email.test(email);
    }


    function validarContrasena(passwd) {
        const longitudValida = /^.{4,8}$/.test(passwd);
        const tieneMinuscula = /[a-zñ]/.test(passwd);
        const tieneMayuscula = /[A-ZÑ]/.test(passwd);
        const tieneNumero = /[0-9]/.test(passwd);
        const tieneCaracterEspecial = /[^a-zA-Z0-9ñÑ\s]/.test(passwd);

        return longitudValida && tieneMinuscula && tieneMayuscula
            && tieneNumero && tieneCaracterEspecial;
    }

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