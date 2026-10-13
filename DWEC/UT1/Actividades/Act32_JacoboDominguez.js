"use strcit"
{
    /*
    32. Programa  una  función  que  dada  una  cadena  de  texto  cuente  el  número  de  vocales  y 
    consonantes, pe. miFuncion("Hola Mundo") devuelva Vocales: 4, Consonantes: 5   
    */

    console.log("Actividad 32. Programa  una  función  que  dada  una  cadena  de  texto  cuente  el  número  de  vocales  y consonantes");

    function contarVocalesYConsonantes(texto) {
        const vocales = "aeiouAEIOUáéíóúÁÉÍÓÚ";
        let numVocales = 0;
        let numConsonantes = 0;
        for (let i = 0; i < texto.length; i++) {
            if (vocales.includes(texto[i])) {
                numVocales++;
            } else if (texto[i].match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/)) {
                numConsonantes++;
            }
        }
        return { vocales: numVocales, consonantes: numConsonantes };
    }
    const texto = "Hola Mundo";
    console.log("Cadena original: " + texto);
    console.log("Numero de vocales:" + contarVocalesYConsonantes(texto).vocales);
    console.log("Numero de consonantes:" + contarVocalesYConsonantes(texto).consonantes);
    console.log("========================================");
}