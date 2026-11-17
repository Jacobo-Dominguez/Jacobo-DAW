"use strict"
{
    console.log(window.location);
    console.log(window.location.href);
    console.log(window.location.origin);
    console.log(window.location.protocol);
    console.log(window.location.host);
    console.log(window.location.hostname);
    console.log(window.location.port);
    console.log(window.location.pathname);

    console.log(window.history);

    let back = document.createElement("button");
    back.textContent = "Atras"
    document.body.append(back);
    back.onclick = function (e) {
        //window.history.back();
        window.history.go(-1);
    }

    let siguiente = document.createElement("button");
    siguiente.textContent = "Siguiente"
    document.body.append(siguiente);
    siguiente.onclick = function (e) {
        //window.history.forward();
        window.history.go(1)
    }

    let refrescar = document.createElement("button");
    refrescar.textContent = "Refrescar"
    document.body.append(refrescar);
    refrescar.onclick = function (e) {
        window.history.go(0)
    }

    console.log(window.navigator);
    console.log(window.navigator.userAgent);
    console.log(window.navigator.connection);

    let getLocalizacion = document.createElement("button");
    getLocalizacion.textContent = "Geolocalizar";
    document.body.append(getLocalizacion);
    getLocalizacion.addEventListener("click", (e) => {
        window.navigator.geolocation.getCurrentPosition
            (verDatosGeolocalizacion, error, opciones);
    });

    const opciones = {
        enableHighAccuracy: true,
        timeout: 2000, //tiempo max espera
        maximumAge: 0 // no coge el dato de la caché
    }


    function verDatosGeolocalizacion(pos) {
        let coordenada = pos.coords;
        console.log("Tu ubicacion actual es: ");
        console.log(coordenada.latitude);
        console.log(coordenada.lonigtude);
        console.log(coordenada.acurracy + "Metros");
    }

    function error(err) {
        console.error(err.code + " - " + err.message);
    }

    let botonAbrirVentana = document.createElement("button");
    botonAbrirVentana.textContent = "Abrir ventana";
    document.body.appendChild(botonAbrirVentana);
    botonAbrirVentana.addEventListener("click", (evento) => {
        ventana = window.open("https://www.google.com")
    });

    let botonCerrarVentana = document.createElement("button");
    botonCerrarVentana.textContent = "Cerrar ventana";
    document.body.appendChild(botonCerrarVentana);
    botonCerrarVentana.addEventListener("click", (evento) => {
        window.close();
    });

    let botonImprimirVentana = document.createElement("button");
    botonImprimirVentana.textContent = "Imprimir ventana";
    document.body.appendChild(botonImprimirVentana);
    botonImprimirVentana.addEventListener("click", (evento) => {
        window.print();
    });
}