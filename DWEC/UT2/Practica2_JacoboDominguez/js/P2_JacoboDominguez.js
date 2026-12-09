"use strict"
{
    /*
    Utilizando el código HTML y CSS proporcionado por el profesor:
    Realiza una web con las siguientes funcionalidades:
    1. Las siguientes verificaciones se realizarán al perder el foco del campo del formulario:
        a. El campo Nombre y apellidos no puede tener números ni estar vacío. [2p]
        b. El campo Fecha de nacimiento debe ser anterior a 2010 y no estar vacío.[2p]
    2. Las siguientes verificaciones se realizarán al intentar enviar el formulario:
        a. Todas las anteriores (1.a y 1.b). [0,5p cada una]
        b. El campo email tiene que contener un email válido. [1p]
        c. Tienes que haber seleccionado algún sexo. [0,5p]
        d. Al menos debes marcar dos aficiones [0,5p]
        e. Al menos debes elegir una ciudad que no sea la primera (Almería). [0,5p]
        f. El mensaje debe tener al menos 2 palabras y una longitud mínima de 10  caracteres [1p]
    3. Los mensajes de error de las verificaciones durarán 4 segundos y estarán
        debajo del campo en cuestión con un formato proporcionado por una clase
        CSS (color rojo y doble tamaño). [1,5p]
        Se valorará el uso de funciones para las validaciones y los mensajes de error.
        Importante:
            o Utiliza https://formsubmit.co/ para enviar los datos del formulario.
            o Realiza todas las verificaciones mediante javascript
            o En el HTML solo puedes:
            o Modificar la etiqueta form (pero no las etiquetas que hay dentro), y
            o Modificar la etiqueta script, pero
            o NO puedes añadir ni modificar nada más.
    */
    const formulario = document.getElementsByClassName("formulario");

    const nombreApellidos = document.getElementById("idNombreApellidos");
    const fechaNacimiento = document.getElementById("idFechaNacimiento");
    const email = document.getElementById("idCorreo");
    const sexo = document.getElementById("sexo");
    const aficiones = document.querySelectorAll('input[name="aficiones"]:checked');

    // ERRORES

    let mostrarMensajeError = function (mensaje, elemento) {
        const alerta = document.createElement("p");
        alerta.classList.add("error");
        alerta.textContent = mensaje;

        elemento.insertAdjacentElement("afterend", alerta);
        setTimeout(() => {
            alerta.remove();
        }, 4000)
    }


    // VALIDACIONES 

    function validarNombreApellidos(nombreApellidos) {
        const valor = nombreApellidos.value.trim();
        if (valor === "") {
            mostrarMensajeError("El nombre y apellidos no puede estar vacio", nombreApellidos);
            return false;
        }
        if (/\d/.test(valor)) {
            mostrarMensajeError("El nombre y apellidos no puede tener numeros", nombreApellidos);
            return false;
        }
        return true;
    }

    function validarFechaNacimiento(fechaNacimiento) {
        if (fechaNacimiento === "") {
            mostrarMensajeError("La fecha no puede estar vacia", fechaNacimiento);
            return false;
        } else if (fechaNacimiento >= '2010-01-01') {
            mostrarMensajeError("La fecha deber ser anterior al 2010", fechaNacimiento);
            return false;
        }
    }

    function validarEmail(email) {
        var validar_email = /^[a-zA-Z][a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        mostrarMensajeError("El email no es valido", email)
        return validar_email.test(email);
    }

    function validarSexo(sexo) {
        if (sexo === "") {
            mostrarMensajeError("Debes seleccionar un sexo", sexo);
            return false;
        }
    }

    function validarAficiones(aficiones) {
        if (aficiones.length < 2) {
            mostrarMensajeError("Debes elegir al menos 2 aficiones", aficiones);
            return false;
        }
    }


    formulario.addEventListener("submit", function (e) {
        e.preventDefault();

        let formularioValido = true;

        // Nombre y apellidos
        let isValidNombreApellidos = true;
        if (!validarNombreApellidos(nombreApellidos.value)) {
            formularioValido = false;
            isValidNombreApellidos = false;
        }

        // Fecha Nacimiento
        let isValidFechaNacimiento = true;
        if (!validarFechaNacimiento(fechaNacimiento.value)) {
            formularioValido = false;
            isValidFechaNacimiento = false;
        }

        // Email
        let isValidEmail = true;
        if (!validarEmail(email.value)) {
            isValidEmail = false;
        }

        // Sexo
        let isValidSexo = true;
        if (!validarSexo(sexo.value)) {
            formularioValido = false;
            isValidSexo = false;
        }

        // Aficiones
        let isValidAficiones = true;
        if (!validarAficiones(aficiones.value)) {
            formularioValido = false;
            isValidAficiones = false;
        }

        if (isValidNombreApellidos && isValidFechaNacimiento && isValidEmail && isValidSexo && isValidAficiones) {
            formulario.submit();
        }

    });
}