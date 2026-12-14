"use strict"
{
    /*
    EJERCICIO 1:
    Al marcar el checkbox Colores, crea un Select justo debajo con una primera
    opción llamada “Selecciona color” más 10 opciones. [1p]

    Cada opción tendrá un texto rgb (aleatorio, aleatorio, aleatorio). Recuerda que
    cada número aleatorio deberá estar entre 0 y 255, ambos incluidos. El color de fondo
    de cada opción creada será el que indique su propio color rgb. [1p]

    Al seleccionar una opción verde del Select el fondo de la página cambiará a ese
    color. Si se selecciona la opción “Selecciona color” no ocurrirá nada. [1p]

    Al desmarcar el checkbox el select se elimina, el fondo de la página web se
    cambia a un color aleatorio. [1p]

    Si se vuelve a marcar el checkbox Colores , se creará un nuevo Select cuyo
    funcionamiento será el mismo que antes [1p].
    */

    const arrayColores = [];
    for (let i = 0; i < 10; i++) {
        const color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
        arrayColores.push(color);
    }

    const selector = document.createElement("select");

    const optionDefecto = document.createElement("option");
    optionDefecto.textContent = "Selecciona un color";
    optionDefecto.setAttribute("selected", true);
    selector.appendChild(optionDefecto);

    arrayColores.forEach(color => {
        const option = document.createElement("option");
        option.setAttribute("style", `background-color: ${color}`);
        option.textContent = color

        option.addEventListener("click", (e) => {
            document.body.setAttribute("style", `background-color: ${e.target.text}`);
        });

        selector.appendChild(option);
    });

    const div = document.querySelector("div.colores");
    div.insertAdjacentElement("afterend", selector);


    const checkboxColores = document.querySelector("#colores");
    checkboxColores.addEventListener("change", (e) => {
        e.target.checked ? selector.setAttribute("style", "display: block") : selector.setAttribute("style", "display: none");
    })

    selector.addEventListener("click", (e) => {
        document.body.style.backgroundColor = selector.value;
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

    // function lanzarError({

    // });

    const formulario = document.querySelector("#divFormulario");
    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        let errorFormulario = false;
        const coloresSeleccionados = [];

        const divUsuario = document.querySelector("#divUsuario");
        const divMensaje = document.querySelector("#divMensaje");
        const divColores = document.querySelector("#divColores");

        const datos = new FormData(formulario);
        datos.entries().forEach(elemento => {
            const clave = elemento[0];
            const texto = elemento[1];

            /*
            El usuario no puede estar vacío ni contener espacios ni tener más de 5
            caracteres. No admite números, pero sí cualquier otro carácter
            */
            if (clave == "usuario") {
                if (texto === null || texto.length < 5 || new RegExp(/\s/).test(texto) === true) {
                    lanzarError(divUsuario);
                    errorFormulario = true;
                }
            } else if (clave == "mensaje") {
                /*
                El mensaje no puede tener los caracteres: “¡”, “¿”, ni estar vacío y tiene que
                tener más de 5 caracteres
                */
                let resultado = texto.match(/\w/g).join('');
                if (texto === null || texto.length > 5 || texto !== resultado) {
                    lanzarError(divMensaje);
                    errorFormulario = true;
                }
            } else
                coloresSeleccionados.push(texto);
        });

        // Si la cantidad de colores es menor de 2, lanza error
        if (coloresSeleccionados.length < 2) {
            lanzarError(divColores);
            errorFormulario = true;
        }
        errorFormulario ? null : formulario.submit();
    })
}

