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

    async function getCookie(nombre) {
        return await cookieStore.get(nombre);
    }

    async function setCookie(nombre, valor) {
        let miCookie = {
            name: nombre,
            value: valor,
            expires: Date.now() + 86400000, // expira en 1 día
            path: "/"
        };
        await cookieStore.set(miCookie);
    }

    async function deleteCookie(nombre) {
        await cookieStore.delete(nombre);
    }

    function crearBotonEliminar(miParrafo) {
        let btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar cookie";
        document.body.appendChild(btnEliminar);

        btnEliminar.addEventListener("click", async () => {
            await deleteCookie("nombreUsuario");
            miParrafo.textContent = "Cookie eliminada. Recarga la página para probar.";
            btnEliminar.remove();
        });
    }

    window.addEventListener("DOMContentLoaded", async () => {
        let miParrafo = document.createElement("p");
        document.body.appendChild(miParrafo);

        let cookieUsuario = await getCookie("nombreUsuario");
        console.log(cookieUsuario);

        if (!cookieUsuario) {
            miParrafo.textContent = "No estás identificado.";

            setTimeout(async () => {
                let nombre = prompt("No estás identificado. Introduce tu nombre de usuario:");

                if (nombre === null) {
                    miParrafo.textContent = "No estás identificado. Has hecho click en cancelar.";
                } else if (nombre.trim() === "") {
                    miParrafo.textContent = "No estás identificado. No puedes dejar el nombre en blanco.";
                } else {
                    await setCookie("nombreUsuario", nombre.trim());
                    miParrafo.textContent = `Usuario ${nombre.trim()} guardado en la cookie. Recarga la página para probar.`;
                    crearBotonEliminar(miParrafo);
                }
            }, 50);
        } else {
            miParrafo.textContent = `¡Bienvenido de nuevo, ${cookieUsuario.value}!`;
            crearBotonEliminar(miParrafo);
        }
    });
}
