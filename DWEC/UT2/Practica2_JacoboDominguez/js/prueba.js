"use strict";
{
    // ===================== ELEMENTOS =====================
    const formulario = document.querySelector(".formulario");
    const nombre = document.getElementById("idNombreApellidos");
    const email = document.getElementById("idCorreo");
    const fecha = document.getElementById("idFechaNacimiento");
    const divSexo = document.querySelector(".divRadio");
    const divAficiones = document.querySelector(".divAficiones");
    const ciudades = document.getElementById("idListaCiudades");
    const divCiudades = document.querySelector(".divCiudades");
    const mensaje = document.getElementById("idMensaje");

    // ===================== MENSAJES DE ERROR =====================
    // Guarda el error activo de cada elemento para no acumularlos
    const erroresActivos = new Map();

    function mostrarMensajeError(texto, elemento) {
        // Si ya había un error en ese elemento, se elimina antes de crear otro
        if (erroresActivos.has(elemento)) {
            const previo = erroresActivos.get(elemento);
            clearTimeout(previo.temporizador);
            previo.alerta.remove();
        }

        const alerta = document.createElement("p");
        alerta.classList.add("error"); // clase CSS: color rojo y doble tamaño
        alerta.textContent = texto;
        elemento.insertAdjacentElement("afterend", alerta);

        const temporizador = setTimeout(() => {
            alerta.remove();
            erroresActivos.delete(elemento);
        }, 4000);

        erroresActivos.set(elemento, { alerta, temporizador });
    }

    // ===================== VALIDACIONES =====================
    // Cada función devuelve true si es válido y false (mostrando el error) si no.

    function validarNombreApellidos() {
        const valor = nombre.value.trim();
        if (valor === "") {
            mostrarMensajeError("El nombre y apellidos no puede estar vacío", nombre);
            return false;
        }
        if (/\d/.test(valor)) {
            mostrarMensajeError("El nombre y apellidos no puede contener números", nombre);
            return false;
        }
        return true;
    }

    function validarFechaNacimiento() {
        const valor = fecha.value; // formato "AAAA-MM-DD" o ""
        if (valor === "") {
            mostrarMensajeError("La fecha de nacimiento no puede estar vacía", fecha);
            return false;
        }
        if (valor >= "2010-01-01") {
            mostrarMensajeError("La fecha debe ser anterior a 2010", fecha);
            return false;
        }
        return true;
    }

    function validarEmail() {
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!regex.test(email.value.trim())) {
            mostrarMensajeError("El email no es válido", email);
            return false;
        }
        return true;
    }

    function validarSexo() {
        const seleccionado = document.querySelector('input[name="nsexo"]:checked');
        if (seleccionado === null) {
            mostrarMensajeError("Debes seleccionar un sexo", divSexo);
            return false;
        }
        return true;
    }

    function validarAficiones() {
        // Se consulta en el momento de validar, no al cargar la página
        const marcadas = document.querySelectorAll('input[name="aficiones"]:checked');
        if (marcadas.length < 2) {
            mostrarMensajeError("Debes marcar al menos dos aficiones", divAficiones);
            return false;
        }
        return true;
    }

    function validarCiudad() {
        if (ciudades.selectedIndex === 0) {
            mostrarMensajeError("Debes elegir una ciudad distinta de Almería", divCiudades);
            return false;
        }
        return true;
    }

    function validarMensaje() {
        const valor = mensaje.value.trim();
        const palabras = valor === "" ? [] : valor.split(/\s+/);
        if (palabras.length < 2) {
            mostrarMensajeError("El mensaje debe tener al menos 2 palabras", mensaje);
            return false;
        }
        if (valor.length < 10) {
            mostrarMensajeError("El mensaje debe tener al menos 10 caracteres", mensaje);
            return false;
        }
        return true;
    }

    // ===================== EVENTOS =====================

    // 1. Al perder el foco
    nombre.addEventListener("blur", validarNombreApellidos);
    fecha.addEventListener("blur", validarFechaNacimiento);

    // 2. Al intentar enviar
    formulario.addEventListener("submit", function (e) {
        // Se ejecutan TODAS (array) para mostrar todos los errores a la vez
        const resultados = [
            validarNombreApellidos(),
            validarFechaNacimiento(),
            validarEmail(),
            validarSexo(),
            validarAficiones(),
            validarCiudad(),
            validarMensaje()
        ];

        // Si alguna falla, se cancela el envío. Si todas pasan, el formulario
        // se envía solo a formsubmit.co (action del form).
        if (!resultados.every(Boolean)) {
            e.preventDefault();
        }
    });
}