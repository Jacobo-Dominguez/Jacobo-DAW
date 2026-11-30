"use strict"
{
    /*
    11. Realiza un formulario que pida una dirección de email y la valide antes de enviarla:
        a) Debe validar si el email sigue el formato texto@servidor.loquesea
        b) Además de validar el formato anterior, debe comprobar que servidor.loquesea este
    como servidor admitido en un array de servidores llamado “listaServidores”.
    Dicho array debe ser definido a mano en el código.
    Ejemplo
    let listaServidores=["terra.es","google.com","marca.es","yahoo.es"];
    */

    let listaServidores = ["terra.es", "google.com", "marca.es", "yahoo.es"];
    let formulario = document.getElementById("formulario");
    let email = document.getElementById("email");

    formulario.addEventListener("submit", function (e) {
        let valorEmail = email.value.trim();
        let formatoValido = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(valorEmail);
        if (formatoValido) {
            let servidor = valorEmail.split("@")[1];
            if (listaServidores.includes(servidor.toLowerCase())) {
                alert("Email correcto");
            } else {
                e.preventDefault();
                alert("Servidor no admitido");
            }
        } else {
            e.preventDefault();
            alert("Email incorrecto");
        }
    });

}