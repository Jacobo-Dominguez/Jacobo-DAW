
const formulario = document.getElementById("formulario");

const nombre = document.getElementById("nombre");
const apellidos = document.getElementById("apellidos");

// Función para mostrar errores durante 4 segundos
function mostrarError(id, mensaje) {

    const error = document.getElementById(id);

    error.textContent = mensaje;

    setTimeout(function () {
        error.textContent = "";
    }, 4000);
}

// Función para comprobar nombre y apellidos
function validarTexto(campo, idError, nombreCampo) {

    const valor = campo.value.trim();

    // Comprobar si está vacío
    if (valor === "") {
        mostrarError(idError, nombreCampo + " no puede estar vacío");
        return false;
    }

    // Comprobar si contiene números
    if (/\d/.test(valor)) {
        mostrarError(idError, nombreCampo + " no puede contener números");
        return false;
    }

    return true;
}

// Validaciones al perder el foco
nombre.addEventListener("blur", function () {
    validarTexto(nombre, "errorNombre", "El nombre");
});

apellidos.addEventListener("blur", function () {
    validarTexto(apellidos, "errorApellidos", "Los apellidos");
});


// Validaciones al enviar el formulario
formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    let formularioValido = true;

    // 1. Nombre y apellidos
    if (!validarTexto(nombre, "errorNombre", "El nombre")) {
        formularioValido = false;
    }

    if (!validarTexto(apellidos, "errorApellidos", "Los apellidos")) {
        formularioValido = false;
    }

    // 2. Fecha de nacimiento
    const fecha = document.getElementById("fecha").value;

    if (fecha === "") {
        mostrarError("errorFecha", "Debes introducir una fecha");
        formularioValido = false;
    } else if (fecha >= "2010-01-01") {
        mostrarError("errorFecha", "La fecha debe ser anterior a 2010");
        formularioValido = false;
    }

    // 3. Sexo
    const sexo = document.getElementById("sexo").value;

    if (sexo === "") {
        mostrarError("errorSexo", "Debes seleccionar un sexo");
        formularioValido = false;
    }

    // 4. Aficiones
    const aficiones = document.querySelectorAll(
        'input[name="aficiones"]:checked'
    );

    if (aficiones.length < 2) {
        mostrarError("errorAficiones", "Debes elegir al menos 2 aficiones");
        formularioValido = false;
    }

    // 5. Mensaje
    const mensaje = document.getElementById("mensaje").value.trim();

    const palabras = mensaje === "" ? [] : mensaje.split(/\s+/);

    if (palabras.length < 2 || palabras.length > 10) {
        mostrarError("errorMensaje", "El mensaje debe tener entre 2 y 10 palabras");
        formularioValido = false;
    }

    // Resultado
    if (formularioValido) {
        alert("Formulario enviado correctamente");
    }

});
