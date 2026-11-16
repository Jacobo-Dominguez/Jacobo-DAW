"use strict"
{
    /*
    Realiza un programa que cree dinámicamente una tabla de 100x100. Cada elemento 
    de la tabla tendrá un número único, que empezará en 1 y se irá incrementando de 
    1 en 1. 
    Esta página además tendrá un botón que será “Calcular numero casi primos”. Este botón 
    hará que todas las celdas de la tabla que tengan números “Casi primos” se pongan con 
    un fondo amarillo. 
    Definimos aquí que es un “Número casi primo”: 
    ●  Número casi primo: es un número que solo es divisible por sí mismo, la unidad 
    y por un solo número que no sea ni la unidad ni si mismo
    */

    const contenedor = document.querySelector(".contenedor");
    const boton = document.querySelector(".calcular");
    const botonReset = document.querySelector(".resetear");
    const tabla = document.createElement("table");
    const fila = document.createElement("tr");

    for (let numero = 1; numero <= 10; numero++) {
        const celda = document.createElement("td");
        celda.textContent = numero;
        fila.appendChild(celda);
    }

    tabla.appendChild(fila);
    contenedor.appendChild(tabla);

    boton.addEventListener("click", () => {
        const celdas = tabla.querySelectorAll("td");

        celdas.forEach((celda) => {
            const numero = Number(celda.textContent);
            let divisores = 0;

            for (let divisor = 1; divisor <= numero; divisor++) {
                if (numero % divisor === 0) {
                    divisores++;
                }
            }

            if (divisores === 2) {
                celda.classList.add("primo");
            }
        });
    });

    botonReset.addEventListener("click", () => {
        const celdas = tabla.querySelectorAll("td");
    
        celdas.forEach((celda) => {
            celda.classList.remove("primo");
        });
    });

}
















































/*
const contenedor = document.querySelector("#tabla");
const boton = document.querySelector("#calcular");
const tabla = document.createElement("table");
const fila = document.createElement("tr");

for (let numero = 1; numero <= 10; numero++) {
    const celda = document.createElement("td");
    celda.textContent = numero;
    fila.appendChild(celda);
}

tabla.appendChild(fila);
contenedor.appendChild(tabla);

boton.addEventListener("click", () => {
    const celdas = tabla.querySelectorAll("td");

    celdas.forEach((celda) => {
        const numero = Number(celda.textContent);
        let divisores = 0;

        for (let divisor = 1; divisor <= numero; divisor++) {
            if (numero % divisor === 0) {
                divisores++;
            }
        }

        if (divisores === 3) {
            celda.classList.add("casi-primo");
        }
    });
});
 */





















