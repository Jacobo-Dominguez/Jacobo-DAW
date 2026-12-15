"use strict"
{
    /*
    Usando una cookie llamada nombreUsuario, al cargar la página, verificar:
        - si la cookie no existe:
        - Indicarle al usuario que no está identificado.
        - Mostrarle un prompt para que introduzca su nombre de usuario.
        - Controlar si deja el prompt en blanco y hace click en cancelar.
        - si la cookie ya existe:
        - Saludar al usuario escribiendo en el DOM: ¡Bienvenido de nuevo, nombreUsuario!
    
    NOTA: excepto el prompt para pedirle los datos al usuario, todo debe escribirse en el DOM
    usando los elementos HTML que creas necesarios.
    NOTA2: luego, eliminar la cookie mediante un botón en el DOM y recargar la página para probar.
    */

    const COOKIE_NAME = "nombreUsuario";
    
    function setCookie(nombreCookie, valorCookie, diasExpiracion) {
        const fechaActual = new Date();
        fechaActual.setTime(fechaActual.getTime() + (diasExpiracion * 24 * 60 * 60 * 1000));
        const expires = "expires=" + fechaActual.toUTCString();
        document.cookie = `${nombreCookie}=${encodeURIComponent(valorCookie)};${expires};path=/`;
    }

    function getCookie(cname) {
        const name = cname + "=";
        const ca = document.cookie.split(";");
        for (let i = 0; i < ca.length; i++) {
            const c = ca[i].trimStart();
            if (c.indexOf(name) === 0) {
                return decodeURIComponent(c.substring(name.length));
            }
        }
        return "";
    }

    function deleteCookie(cname) {
        document.cookie = `${cname}=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/`;
    }

    function crearBotonEliminar(contenedor, mensaje) {
        const btnEliminar = document.createElement("button");
        btnEliminar.type = "button";
        btnEliminar.textContent = "Eliminar cookie";
        btnEliminar.addEventListener("click", () => {
            deleteCookie(COOKIE_NAME);
            mensaje.textContent = "Cookie eliminada. Recarga la página para probar.";
            btnEliminar.remove();
        });
        contenedor.appendChild(btnEliminar);
    }

    window.addEventListener("DOMContentLoaded", () => {
        const contenedor = document.createElement("main");
        const titulo = document.createElement("h1");
        titulo.textContent = "Control de usuario con Cookies";

        const mensaje = document.createElement("p");
        contenedor.append(titulo, mensaje);
        document.body.appendChild(contenedor);

        const nombreUsuario = getCookie(COOKIE_NAME);

        if (!nombreUsuario) {
            mensaje.textContent = "No estás identificado.";
            const entrada = prompt("No estás identificado. Introduce tu nombre de usuario:");

            if (entrada === null) {
                mensaje.textContent = "No estás identificado. Has pulsado cancelar.";
            } else if (entrada.trim() === "") {
                mensaje.textContent = "No estás identificado. No puedes dejar el nombre en blanco.";
            } else {
                const nombreLimpio = entrada.trim();
                setCookie(COOKIE_NAME, nombreLimpio, 7);
                mensaje.textContent = `Usuario "${nombreLimpio}" guardado en la cookie.`;
                crearBotonEliminar(contenedor, mensaje);
            }
        } else {
            mensaje.textContent = `¡Bienvenido de nuevo, ${nombreUsuario}!`;
            crearBotonEliminar(contenedor, mensaje);
        }
    });
}

