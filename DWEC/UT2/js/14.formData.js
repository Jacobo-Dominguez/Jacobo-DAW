"use strict"
{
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

    formulario.addEventListener("submit", function (e) {
        if (!validarEdad(datos.get("edad"))) {
            e.preventDefault();
            mostrarMensajeError("La edad debe ser par", edad);
            document.querySelector("#idBtnEnviar");
        }
    });

    let validarEdad = function (edad) {
        return edad % 2 === 0;
    }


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