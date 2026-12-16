"use strict"
{
    let misDatos = "";
    let miParrafo = document.createElement("p");
    let miImagen = document.createElement("img");

    fetch("../recursos/texto.txt").then(function (respuesta) {
        let miTexto = respuesta.text();
        return miTexto;
    })
        .then(function (datos) {
            console.log(datos);
            console.log(datos.length);
            misDatos = datos;
            miParrafo.textContent = datos;
        })
    console.log("-->" + misDatos);

    // fetch version corta
    fetch("../recursos/texto.txt")
        .then((respuesta) => respuesta.text())
        .then(console.log);

    // fetch a una foto(blob)
    fetch("../recursos/imagen.jpg")
        .then(function (respuesta) {
            let x = respuesta.text();
            return x;
        })
        .then(function (datos) {
            // console.log(datos);
            console.log(datos.size + " bytes.");
            let objectURL = URL.createObjectURL(datos);
            console.log(objectURL);
            miImagen.setAttribute("src", objectURL);
        })
        .catch(error => {
            console.error("Error: " + error);
        })

    let miPeticion = new Request("https//randomuser.me/api");
    fetch(miPeticion)
        .then(respuesta => respuesta.json())
        .then(json => {
            console.log(json);
            miParrafo.textContent += JSON.stringify(json);
        })


    /**
     * ¿Cuándo se lanza un error y se captura por el .catch?
     * - De forma automática:
     *  - Fallos de red: El usuario se queda sin internet, el servidor está caído (ERR_CONNECTION_REFUSED) o el dominio no existe (fallo de DNS).
     *  - Bloqueos de CORS: El navegador bloquea la petición porque el servidor no devuelve las cabeceras Access-Control-Allow-Origin permitidas.
     *  - Petición cancelada: Se aborta manualmente usando un AbortController o vence un AbortSignal.timeout().
     *  - Petición mal formada (TypeError): URL inválida, cabeceras con caracteres prohibidos o intentar enviar un body en una petición GET o HEAD.
     * 
     * 
     * ¿Cuándo no se lanza un error?
     *   - Si el servidor responde con un 404 Not Found, 400 Bad Request, 401 Unauthorized o 500 Internal Server Error, 
     *     la promesa de fetch() se resuelve con éxito (entra en el .then()). Para fetch, hubo comunicación con el servidor 
     *     y eso cuenta como petición completada; simplemente marca respuesta.ok como false
     * 
     * ¿Puedo lanzar un error manualmente?
     *  Sí, con throw new Error
     */


}