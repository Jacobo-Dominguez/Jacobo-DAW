"use strict"
{
    // DATO dato dAto daTO; 
    // Para comparar sin tener en cuenta MAYUS o minus se usa /i;
    const r1 = /.a.o/i;
    const r2 = new String(".a.o", "i");
    const r3 = new String(/.a.o/,"i");

    console.log("GATO");
    console.log(r1.test("GATO")); // true

    console.log("PatO");
    console.log(r1.test("PatO")); // true

    console.log("Perro");
    console.log(r1.test("Perro")); // true

    // El signo ^ significa "al principio"
    const r4 = new RegExp("^fútbol");

    console.log("no me gusta el fútbol"); 
    console.log(r4.test("no me gusta el fútbol")); //false

    console.log("fútbol sala");
    console.log(r4.test("fútbol sala")); // true

    console.log("Sevilla\nfútbol club")
    console.log(r4.test("Sevilla\nfútbol club")); //true

    console.log("Buscando cualquier caracter")
    const r5 = /./;
    console.log(r5.test("x"));
    console.log(r5.test("abc"));
    console.log(r5.test(""));

    // let s = "table footballfootbolin";
    // const r6 = /foo/y;
    // console.log(r6.lastIndex)
    // console.log(r6.test(s));
    // console.log(r6.lastIndex);

    // Caracteres especiales
    //  . -> cualquier caracter
    // \  -> invierte significado del caracter
    console.log("Caracteres especiales")
    const r7 = /\.a.o/i;
    console.log(r7.test(".ATO"));
    console.log(/\.a.o/i.test(".aTO"));

    console.log(/A./.test("A.")); // true
    console.log(/A./.test("Ab")); // true

    // \s -> un espacio
    // [] -> cualquiera de los caracteres del interior
    // [^] -> no existen los caracteres del interior
    // | -> alternativa: lo que esta a la izq o a la drch
    
    let r8 = /^[aeiou]$/i;
    console.log(r8.test("BI"));

    let r9 = /^[aeiou]|./i;
    console.log(r9.test("i"));

    let r10 = /^[aeiou]|.$/i;
    console.log(r10.test("ib"));

    let r11 = /[^ca|ma]/i;
    console.log(r11.test("papa"));
    console.log(r11.test("ma"));
    console.log(r11.test("mapa"));

    const r12 = /[A-Za-z0-9]/;
    console.log(r12.test("Xx7ñ"));

    const r13 = /fo\b/i;
    console.log(r13.test("Esto es un párrafo"));
    console.log(r13.test("Esto es un párrafos"));
    const r14 = /\bfo/i;
    console.log(r14.test("Esto es un párra fos"));
}