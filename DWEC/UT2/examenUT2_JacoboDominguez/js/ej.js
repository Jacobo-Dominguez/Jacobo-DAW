"use strict"
{
    /*
    EJERCICIO 1:
    Al marcar el checkbox Colores, crea un Select justo debajo con una primera
    opción llamada “Selecciona color” más 10 opciones. [1p]

    Cada opción tendrá un texto rgb (aleatorio, aleatorio, aleatorio). Recuerda que
    cada número aleatorio deberá estar entre 0 y 255, ambos incluidos. El color de fondo
    de cada opción creada será el que indique su propio color rgb. [1p]

    Al seleccionar una opción del Select el fondo de la página cambiará a ese
    color. Si se selecciona la opción “Selecciona color” no ocurrirá nada. [1p]

    Al desmarcar el checkbox el select se elimina, el fondo de la página web se
    cambia a un color aleatorio. [1p]

    Si se vuelve a marcar el checkbox Colores , se creará un nuevo Select cuyo
    funcionamiento será el mismo que antes [1p].
    */

    let divCheckboxColores = document.querySelector(".colores");
    let checkboxColores = document.getElementById("colores");
    let selectColores = null;

    function numeroAleatorio() {
        return Math.floor(Math.random() * 256);
    }

    function colorAleatorio() {
        return "rgb(" + numeroAleatorio() + ", " + numeroAleatorio() + ", " + numeroAleatorio() + ")";
    }

    // Crea el select con "Selecciona color" y 10 opciones de color aleatorias
    function crearSelect() {
        let select = document.createElement("select");

        let opcionDefecto = document.createElement("option");
        opcionDefecto.textContent = "Selecciona color";
        opcionDefecto.value = "";
        select.appendChild(opcionDefecto);

        for (let i = 0; i < 10; i++) {
            let color = colorAleatorio();
            let option = document.createElement("option");
            option.textContent = color;
            option.value = color;
            option.style.backgroundColor = color;
            select.appendChild(option);
        }

        // Al elegir una opción distinta de "Selecciona color", cambia el fondo
        select.addEventListener("change", () => {
            if (select.value !== "") {
                document.body.style.backgroundColor = select.value;
            }
        });

        divCheckboxColores.insertAdjacentElement("afterend", select);
        return select;
    }

    checkboxColores.addEventListener("change", () => {
        if (checkboxColores.checked) {
            selectColores = crearSelect();
        } else {
            if (selectColores) {
                selectColores.remove();
                selectColores = null;
            }
            document.body.style.backgroundColor = colorAleatorio();
        }
    });


    /*
    EJERCICIO 2:    
    Valida en JavaScript al enviar el formulario (si las validaciones son correctas debe
    enviar el formulario; si no, no se envía):
        a. El usuario no puede estar vacío ni contener espacios ni tener más de 5
        caracteres. No admite números, pero sí cualquier otro carácter [1.25p]
    
        b. El mensaje no puede tener los caracteres: “¡”, “¿”, ni estar vacío y tiene que
        tener más de 5 caracteres (cualesquiera excepto los que se han dicho). [1.25p]
    
        c. Debe haber marcado, al menos, 2 colores. [1p]
    
    Los mensajes de error se mostrarán debajo de cada elemento que lo haya
    producido, durante 3 segundos de color rojo (mediante una clase CSS). El mensaje
    puede ser genérico para cada elemento (por ejemplo, tienes que indicar que el
    elemento del error es el usuario, pero no que es por no tener espacios o estar vacío).
    Deben mostrarse a la vez todos los errores que se produzcan al intentar enviar al
    formulario. [1,5p]
    */

    let formulario = document.querySelector(".formulario");
    let usuario = document.querySelector(".campo_usuario");
    let mensaje = document.querySelector(".campo_mensaje");
    let divColores = document.querySelector(".divColores");

    // ERRORES
    let mostrarMensajeError = function (texto, elemento) {
        if (elemento.nextElementSibling && elemento.nextElementSibling.classList.contains("error")) {
            elemento.nextElementSibling.remove();
        }

        const alerta = document.createElement("p");
        alerta.classList.add("error");
        alerta.textContent = texto;

        elemento.insertAdjacentElement("afterend", alerta);
        setTimeout(() => {
            alerta.remove();
        }, 3000);
    };

    // VALIDACIONES
    function validarUsuario() {
        let valor = usuario.value;
        if (valor === "" || valor.length > 5 || /\s/.test(valor) || /\d/.test(valor)) {
            mostrarMensajeError("Error en el campo usuario", usuario);
            return false;
        }
        return true;
    }

    function validarMensaje() {
        let valor = mensaje.value;
        if (valor === "" || valor.length <= 5 || valor.includes("¡") || valor.includes("¿")) {
            mostrarMensajeError("Error en el campo mensaje", mensaje);
            return false;
        }
        return true;
    }

    function validarColores() {
        let coloresSeleccionados = document.querySelectorAll('input[name="color_preferido"]:checked');
        if (coloresSeleccionados.length < 2) {
            mostrarMensajeError("Error en los colores preferidos", divColores);
            return false;
        }
        return true;
    }

    formulario.addEventListener("submit", function (e) {
        let formularioValido = true;

        if (!validarUsuario()) {
            formularioValido = false;
        }
        if (!validarMensaje()) {
            formularioValido = false;
        }
        if (!validarColores()) {
            formularioValido = false;
        }

        if (!formularioValido) {
            e.preventDefault();
        }
    });

}