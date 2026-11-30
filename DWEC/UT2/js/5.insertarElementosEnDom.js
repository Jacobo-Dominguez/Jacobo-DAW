"use strict"
{
    /*
     * =========================================================================
     * TEMA 5: INSERTAR ELEMENTOS Y CONTENIDO EN EL DOM
     * -------------------------------------------------------------------------
     * Resumen para estudiar:
     * - Texto/HTML rápido: `textContent`, `innerHTML`, `outerHTML`.
     * - Añadir nodos al final: `append()` vs `appendChild()`.
     * - Insertar en posiciones concretas respecto a otro elemento:
     *   `insertAdjacentElement()`, `insertAdjacentHTML()`, `insertAdjacentText()`.
     * =========================================================================
     */

    /**
    * textContent : texto sin formato: contenido de texto
    * innerHTML : texto con formato: contenido HTML
    * outerHTML : texto con formato y etiquetas HMTL: contenido HTML y conteneder HTML
    * 
    * ESTOS 3 MÉTODOS SON ACONSEJABLES PARA REEMPLAZAR/INSERTAR PEQUEÑOS TEXTOS, NO ESTRUCTURAS GRANDES
    */

    /*
     * BLOQUE 1: `textContent` vs `innerHTML` vs `outerHTML`
     * - `miDiv.textContent = "<strong>...</strong>"` inserta el texto literal, sin
     *   interpretar etiquetas HTML (aunque luego se sobreescribe en la línea siguiente).
     * - `miDiv.innerHTML = "<strong>...</strong>"` sí interpreta las etiquetas HTML.
     * - `+=` concatena más HTML al contenido existente dentro de `#idDiv1`.
     * - Por consola se compara lo que devuelve cada propiedad:
     *   - `outerHTML`: `<div id="idDiv1"...>...</div>` (incluye el propio `<div>`).
     *   - `innerHTML`: solo lo de dentro con etiquetas `<strong>`, `<br>`, `<i>`.
     *   - `textContent`: solo el texto plano, sin etiquetas.
     */
    let miDiv = document.querySelector("#idDiv1");
    miDiv.textContent = "<strong> texto del div1 </strong>"; // esto no cambia el estilo
    miDiv.innerHTML = "<strong> texto del div1 </strong>"; // esto no cambia el estilo
    miDiv.innerHTML += "<br> otra <strong> <i> linea </i>";
    console.log(miDiv.outerHTML);
    console.log(miDiv.innerHTML);
    console.log(miDiv.textContent);

    /* Para insertar elementos grandes en HTML:
        - append
        - appendChild
        1) append inserta un Node o un String (uno o varios a la vez, dados en un array)
        1) appendChild solo inserta Node (1 a la vez)
        2) append no devuelve nada
        2) y appendChild devuelve el Node insertado
    */

    /*
     * BLOQUE 2: Crear una imagen (`<img>`) y añadirla al `<body>` con `append()`
     * Se crea `<img>`, se le pone `src` y ancho de `50px`, y se inserta al final de `body`.
     * Al comprobar `img.isConnected`, ahora devuelve `true` porque ya está en el DOM.
     */
    let img = document.createElement("img");
    img.setAttribute("src",
        "https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg");
    img.style.setProperty("width", "50px");
    document.body.append(img);
    console.log(img.isConnected);


    /**
     * div
     * p
     * /div
     */
    /*
     * BLOQUE 3: Diferencia práctica entre `append` y `appendChild`
     * - Se crea `miDiv2` con fondo rojo y un párrafo `miP` dentro.
     * - `miDiv2.append(miP)` añade el nodo `<p>`.
     * - `miDiv2.append("XXXXXXXXX")` funciona porque `append` acepta strings (texto),
     *   mientras que `appendChild("XXXXXXXXX")` lanzaría un error porque solo acepta Nodes.
     * - Finalmente se inserta `miDiv2` en el `body`.
     */
    let miDiv2 = document.createElement("div");
    miDiv2.style.setProperty("background-color", "#ff0000");
    let miP = document.createElement("p");
    miP.innerHTML = "<strong> Este es el div 2 </strong>";
    miDiv2.append(miP);
    //miDiv2.appendChild("XXXXXXXXX"); // esto no funcionaria
    miDiv2.append("XXXXXXXXX");
    document.body.append(miDiv2);

    /*
        insertAdjacent: 3 versiones:
        insertAdjacentElement (insertPosition, HTMLElement) : para insertar un Element
        insertAdjacentHTML(insertPosition, string) : para insertar código HTML (similar a innerHTML)
        insertAdjacentText (inserPosition, string) : para insertar texto (similar a textContent)
     
        llevan 2 parámetros:
        parámetro1: posición donde va insertado el contenido.
        beforebegin: el contenido se inserta ANTES de la etiqueta HTML de apertura
        afterbegin: el contenido se inserta DENTRO de la etiqueta HTML, antes de su primer hijo
        beforeend: el contenido se inserta DENTRO de la etiqueta HTML, después de su último hijo (=appendChild())
        afterend: el contenido se inserta DESPUÉS de la etiqueta HTML de cierre
        parámetro2: el contenido que se inserta
    */

    /*
     * BLOQUE 4: Mover/insertar elementos en posiciones exactas con `insertAdjacentElement`
     * - `miDiv2.insertAdjacentElement("afterbegin", img)`: MUEVE `img` (que estaba en el
     *   `body`) adentro de `miDiv2`, justo como primer hijo.
     * - Luego selecciona todos los `<p>` (`listaDeP`), coge el tercero (`listaDeP[2]`)
     *   y hace `miP2.insertAdjacentElement("beforebegin", img)`: como un mismo nodo DOM no
     *   puede estar en dos sitios a la vez, `img` se MUEVE de `miDiv2` a justo antes de `miP2`.
     */
    miDiv2.insertAdjacentElement("afterbegin", img);
    
    let listaDeP = document.querySelectorAll("p");
    let miP2 = listaDeP[2];
    console.log(listaDeP);
    console.log(miP2);
    miP2.insertAdjacentElement("beforebegin", img);





}