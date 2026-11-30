"use strict"
{
    /*
     * =========================================================================
     * TEMA 10: API DE DRAG & DROP (ARRASTRAR Y SOLTAR)
     * -------------------------------------------------------------------------
     * Resumen para estudiar (en `indexDragDrop.html`):
     * Para que algo se pueda arrastrar, en HTML debe llevar `draggable="true"`.
     * Hay dos partes con eventos distintos:
     * 1. Elemento ARRASTRADO (`cajaRoja`, `cajaAzul`):
     *    - `dragstart`: empieza el arrastre (ideal para guardar qué elemento se mueve).
     *    - `drag`: se dispara continuamente mientras se arrastra.
     *    - `dragend`: termina el arrastre (se haya soltado dentro o fuera).
     * 2. Zona DESTINO / contenedor (`contenedor`):
     *    - `dragenter`: el elemento arrastrado entra en el contenedor.
     *    - `dragover`: el elemento está encima; OBLIGATORIO llamar a
     *      `evento.preventDefault()` aquí para que el navegador permita el `drop`.
     *    - `drop`: se suelta el elemento dentro del contenedor.
     * =========================================================================
     */

    /*
     * BLOQUE 1: Selección de elementos y variable de estado
     * Se seleccionan las dos cajas arrastrables, la zona de destino y se declara
     * `cajaArrastrada` para recordar cuál de las dos cajas se está arrastrando.
     */
    let cajaRoja = document.querySelector(".cajaRoja");
    let cajaAzul = document.querySelector(".cajaAzul");
    let contenedor = document.querySelector(".contenedor");

    let cajaArrastrada = 0;

    /*
     * BLOQUE 2: Eventos en los elementos arrastrables (`dragstart`, `drag`, `dragend`)
     * - En `dragstart`, `evento.target` es la caja que el usuario empezó a arrastrar,
     *   y se guarda en `cajaArrastrada` para usarla al soltarla en el contenedor.
     * - `drag` y `dragend` solo registran el ciclo de vida en consola.
     */
    cajaRoja.addEventListener("dragstart", function (evento) {
        console.log("dragstart");
        cajaArrastrada = evento.target;
    });

    cajaAzul.addEventListener("dragstart", (evento) => {
        console.log("dragstart");
        cajaArrastrada = evento.target
    });

    cajaRoja.addEventListener("drag", (evento) => {
        console.log("drag");
    });

    cajaAzul.addEventListener("drag", (evento) => {
        console.log("drag");
    });

    cajaRoja.addEventListener("dragend", (evento) => {
        console.log("dragend");
    });

    cajaAzul.addEventListener("dragend", (evento) => {
        console.log("dragend");
    });

    /*
     * BLOQUE 3: Eventos en la zona destino (`dragenter`, `dragover`, `drop`)
     * - `dragenter`: se dispara una vez al entrar al área de `.contenedor`.
     * - `dragover`: `evento.preventDefault()` es IMPRESCINDIBLE; por defecto los
     *   elementos HTML no aceptan soltar cosas encima y sin esto nunca saltaría `drop`.
     * - `drop`: mueve `cajaArrastrada` dentro de `.contenedor` al principio (`afterbegin`,
     *   para que la última soltada quede arriba). Cuando `.contenedor` ya tiene 2 hijos
     *   (las dos cajas), añade al final (`beforeend`) un `<h1>!Has terminado¡</h1>`.
     */
    contenedor.addEventListener("dragenter", (evento) => {
        console.log("dragenter");
    });


    contenedor.addEventListener("dragover", (evento) => {
        evento.preventDefault();
        console.log("dragover");
    });

    contenedor.addEventListener("drop", (evento) => {
        console.log("drop");
        contenedor.insertAdjacentElement("afterbegin", cajaArrastrada);
        // * Esto hace que se pongan uno debajo de otra pero lo queremos encima
        // contenedor.appendChild(cajaArrastrada);
        if(contenedor.children.length === 2){
            let miH1 = document.createElement("h1");
            miH1.textContent = "!Has terminado¡";
            contenedor.insertAdjacentElement("beforeend", miH1);
        }
    });
}