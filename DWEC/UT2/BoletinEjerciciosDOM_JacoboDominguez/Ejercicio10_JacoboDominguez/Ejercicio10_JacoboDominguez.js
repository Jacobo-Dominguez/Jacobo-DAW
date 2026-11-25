"use strict"
{
    /*
    10. Realiza un formulario donde se pueda introducir y enviar un DNI con letra. El formulario
    deberá validar si la letra es correcta al:
    
    a) Perder el foco del campo de texto donde se introduce el DNI.
    b) Enviar el formulario, cancelando el envío si el formato no es correcto.
    */

    const formulario = document.getElementById("formulario");
    const inputDNI = document.getElementById("idDNI");

    inputDNI.addEventListener("blur", validacionDNI);
    formulario.addEventListener("submit", validacionDNI);

    function validacionDNI() {
        const DNI = inputDNI.value;
        const regex = /^\d{8}[A-Za-z]$/;
        if (regex.test(DNI)) {
            return true;
        }
        return false;
    }


}