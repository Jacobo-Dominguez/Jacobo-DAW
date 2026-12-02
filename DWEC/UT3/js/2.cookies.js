"use strict"
{
    let miCookie = {
        value: "Pedro Feijoo",
        expires: Date.now() + 86400000,
        path: "/"
    }
    cookieStore.set(miCookie);

    let miCookie2 = {
        value: "Santiago Colau",
        expires: Date.now() + 86400000,
        path: "/"
    }
    cookieStore.set(miCookie2);

    let miCookie3 = {
        value: "Amancio Ortega",
        expires: Date.now() + 86400000,
        path: "/"
    }
    cookieStore.set(miCookie3);

    async function getCookie(username) {
        return await cookieStore.get(username);
    }
    let cookie1 = getCookie("username");
    let cookie2 = getCookie("nombreUsuario");
    // console.log(cookie1);

    async function getCookieAll() {
        await cookieStore.getAll().then(listaCookies => { return listaCookies }).
            then(listaCookies.map(c => console.log(c)))
    };

    function setCookie(nombreCookie, valorCookie, diasExpiracion) {
        let fechaActual = new Date();
        fechaActual.setTime(fechaActual.getTime() + (diasExpiracion * 24 * 60 * 60 * 1000)); // los días de expiración los pasa a milisegundos
        let expires = "expires=" + fechaActual.toUTCString();
        let nuevaCookie = nombreCookie + "=" + valorCookie + ";" + expires + ";path=/";
        //console.log(nuevaCookie);
        document.cookie = nuevaCookie; // Para almacenar la cookie en el navegador
    }

    function getCookie(cname) {
        let name = cname + "=";
        let ca = document.cookie.split(';'); // convierte el string con todas las cookies que tenga la página (están separadas por ;) a [] con todas las cookies
        //console.log(ca); // [cookie1=valor1, cookie2=valor2, ...]
        for (let i = 0; i < ca.length; i++) { // tiene 3 elementos ['nombre=Federico', 'edad=34', 'altura=178']
            let c = ca[i];
            //console.log(c); // escribe el valor de la cookie
            while (c.charAt(0) == ' ') { // eliminar espacios que pueda haber por delante
                c = c.substring(1);
            }
            if (c.indexOf(name) == 0) { // comprueba si es la cookie buscada
                return c.substring(name.length, c.length); // devuelve el valor
            }
        }
        return "";
    }

    function deleteCookie(cname) {
        document.cookie = cname + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT;path=/';
    }
}

/**============================== */
"use strict"
{

    //cookieStore.set("clave", "10");
    // cookieStore.set()
    // let x = new CookieInit("username=Pedro Sanchez; expires=Sun, 30 Nov 2026 12:00:00 UTC; path=/")
    let miCookie = {
        name: "username",
        value: "Pedro Feijoo",
        expires: Date.now() + 86400000, // expira en 1 día
        path: "/"
    }
    cookieStore.set(miCookie);

    let miCookie2 = {
        name: "username",
        value: "Santiago Sánchez",
        expires: Date.now() + 86400000, // expira en 1 día
        path: "/"
    }
    cookieStore.set(miCookie2);

    let miCookie3 = {
        name: "nombreUsuario",
        value: "Amancio Ortega",
        expires: Date.now() + 86400000, // expira en 1 día
        path: "/"
    }
    cookieStore.set(miCookie3);


    // async function getCookie (username){
    //     await cookieStore.get(username).then (c => {
    //         console.log(c.name);
    //         console.log(c.value);
    //     });
    // }
    // getCookie("username");
    // getCookie("nombreUsuario");

    let cookie1 = await cookieStore.get("username");
    console.log(cookie1);
    let cookie2 = await cookieStore.get("nombreUsuario");
    console.log(cookie2);

    // async function getCookieAll (){
    //     await cookieStore.getAll().then ((listaCookies) => {return listaCookies}).
    //     then (listaCookies.map( c => console.log(c)))

    //     }
    let listaCookies = await cookieStore.getAll();
    console.log(listaCookies);
    console.log("hola");

    let cookieBorrada = await cookieStore.delete("username");
    console.log(cookieBorrada);

    /*
    setCookie
    getCookie
    deleteCookie


    // FORMATO: "variable=valor;expires=fecha_expiración;path=/"
    // EJEMPLO: document.cookie = "username=Pedro Sanchez; expires=Sun, 30 Nov 2026 12:00:00 UTC; path=/";
    
    document.cookie = ""
    */

}