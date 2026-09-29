"use strict"
{
    // ============================================================
    // EXPRESIONES REGULARES - EJEMPLOS EXPLICADOS
    // ============================================================

    // DATO dato dAto daTO;
    // Para comparar sin tener en cuenta MAYÚSCULAS o minúsculas se usa /i;

    const r1 = /.a.o/i;

    // OJO:
    // new String(".a.o", "i") NO crea una expresión regular.
    // Crea un objeto String y el segundo parámetro no funciona como
    // indicador "i".
    const r2 = new String(".a.o", "i");

    // Tampoco crea una RegExp.
    const r3 = new String(/.a.o/, "i");


    // ------------------------------------------------------------
    // . = cualquier carácter
    // /i = no distingue mayúsculas de minúsculas
    // ------------------------------------------------------------

    console.log("========================================");
    console.log("r1 = /.a.o/i");
    console.log("Busca: cualquier carácter + 'a' + cualquier carácter + 'o'");
    console.log("========================================");

    console.log("\nProbamos con 'GATO'");
    console.log("GATO tiene: G + A + T + O");
    console.log("La expresión encuentra 'GATO' ignorando mayúsculas/minúsculas");
    console.log("Resultado:", r1.test("GATO")); // true

    console.log("\nProbamos con 'PatO'");
    console.log("La expresión puede encontrar 'PatO': P + a + t + O");
    console.log("Resultado:", r1.test("PatO")); // true

    console.log("\nProbamos con 'Perro'");
    console.log("Busca cualquier secuencia de 4 caracteres con patrón _a_o.");
    console.log("En 'Perro' NO existe esa secuencia.");
    console.log("Resultado real:", r1.test("Perro")); // false


    // ============================================================
    // ^
    // ============================================================

    // El signo ^ significa "al principio de la cadena"

    const r4 = new RegExp("^fútbol");

    console.log("\n========================================");
    console.log("r4 = /^fútbol/");
    console.log("Busca 'fútbol' ÚNICAMENTE al principio de la cadena");
    console.log("========================================");

    console.log("\nProbamos: 'no me gusta el fútbol'");
    console.log("'fútbol' aparece, pero NO al principio.");
    console.log("Resultado:", r4.test("no me gusta el fútbol")); // false

    console.log("\nProbamos: 'fútbol sala'");
    console.log("'fútbol' está al principio.");
    console.log("Resultado:", r4.test("fútbol sala")); // true

    console.log("\nProbamos: 'Sevilla\\nfútbol club'");
    console.log("'fútbol' está después de un salto de línea, pero NO al principio");
    console.log("La expresión NO utiliza la bandera /m.");
    console.log("Resultado:", r4.test("Sevilla\nfútbol club")); // false


    // ============================================================
    // .
    // ============================================================

    console.log("\n========================================");
    console.log("El punto '.' representa cualquier carácter");
    console.log("========================================");

    const r5 = /./;

    console.log("\nProbamos /./ con 'x'");
    console.log("Hay al menos un carácter.");
    console.log("Resultado:", r5.test("x")); // true

    console.log("\nProbamos /./ con 'abc'");
    console.log("Hay caracteres y '.' puede coincidir con uno de ellos.");
    console.log("Resultado:", r5.test("abc")); // true

    console.log("\nProbamos /./ con ''");
    console.log("La cadena está vacía: no hay ningún carácter.");
    console.log("Resultado:", r5.test("")); // false


    // ============================================================
    // CARACTERES ESPECIALES
    // ============================================================

    console.log("\n========================================");
    console.log("CARACTERES ESPECIALES");
    console.log("========================================");

    // \  -> escapa el significado especial de un carácter.
    // En este caso \. significa "un punto literal".

    const r7 = /\.a.o/i;

    console.log("\nr7 = /\\.a.o/i");
    console.log("Busca un punto literal + 'a' + cualquier carácter + 'o'.");

    console.log("\nProbamos '.ATO'");
    console.log("'.ATO' coincide gracias a la bandera /i.");
    console.log("Resultado:", r7.test(".ATO")); // true

    console.log("\nProbamos '.aTO'");
    console.log("También coincide ignorando mayúsculas/minúsculas.");
    console.log("Resultado:", /\.a.o/i.test(".aTO")); // true


    console.log("\nProbamos /A./ con 'A.'");
    console.log("A + cualquier carácter = 'A.'");
    console.log("Resultado:", /A./.test("A.")); // true

    console.log("\nProbamos /A./ con 'Ab'");
    console.log("A + cualquier carácter = 'Ab'");
    console.log("Resultado:", /A./.test("Ab")); // true


    // ============================================================
    // \s, [], [^], |
    // ============================================================

    console.log("\n========================================");
    console.log("CLASES DE CARACTERES");
    console.log("========================================");

    // \s -> cualquier espacio en blanco
    // [] -> cualquiera de los caracteres que están dentro
    // [^] -> negación de una clase de caracteres
    // | -> OR / alternativa


    // ------------------------------------------------------------
    // []
    // ------------------------------------------------------------

    let r8 = /^[aeiou]$/i;

    console.log("\nr8 = /^[aeiou]$/i");
    console.log("Busca EXACTAMENTE una vocal.");
    console.log("^ = principio");
    console.log("$ = final");
    console.log("[aeiou] = una vocal");

    console.log("\nProbamos 'BI'");
    console.log("Tiene dos caracteres y no es una única vocal.");
    console.log("Resultado:", r8.test("BI")); // false


    // ------------------------------------------------------------
    // |
    // ------------------------------------------------------------

    let r9 = /^[aeiou]|./i;

    console.log("\nr9 = /^[aeiou]|./i");
    console.log("Significa: una vocal al principio O cualquier carácter.");
    console.log("Como '.' coincide con casi cualquier carácter,");
    console.log("esta expresión será verdadera para cualquier cadena no vacía.");

    console.log("\nProbamos 'i'");
    console.log("'i' es una vocal al principio.");
    console.log("Resultado:", r9.test("i")); // true


    let r10 = /^[aeiou]|.$/i;

    console.log("\nr10 = /^[aeiou]|.$/i");
    console.log("Significa: una vocal al principio O cualquier carácter al final.");

    console.log("\nProbamos 'ib'");
    console.log("'i' es una vocal al principio.");
    console.log("Por tanto, la primera alternativa ya coincide.");
    console.log("Resultado:", r10.test("ib")); // true


    // ------------------------------------------------------------
    // [^]
    // ------------------------------------------------------------

    let r11 = /[^ca|ma]/i;

    console.log("\nr11 = /[^ca|ma]/i");
    console.log("IMPORTANTE:");
    console.log("[^ca|ma] NO significa 'distinto de ca o ma'.");
    console.log("Significa: un carácter que NO sea c, a, | o m.");
    console.log("La expresión busca solamente UN carácter.");

    console.log("\nProbamos 'papa'");
    console.log("Existe 'p', que no pertenece a [ca|ma].");
    console.log("Resultado:", r11.test("papa")); // true

    console.log("\nProbamos 'ma'");
    console.log("Aunque 'm' y 'a' están prohibidos, la expresión");
    console.log("busca cualquier carácter individual permitido.");
    console.log("No existe ninguno.");
    console.log("Resultado:", r11.test("ma")); // false

    console.log("\nProbamos 'mapa'");
    console.log("Existe 'p', que sí está permitido.");
    console.log("Resultado:", r11.test("mapa")); // true


    // ============================================================
    // RANGOS
    // ============================================================

    const r12 = /[A-Za-z0-9]/;

    console.log("\n========================================");
    console.log("r12 = /[A-Za-z0-9]/");
    console.log("Busca al menos UN carácter:");
    console.log("- A-Z");
    console.log("- a-z");
    console.log("- 0-9");
    console.log("========================================");

    console.log("\nProbamos 'Xx7ñ'");
    console.log("X, x y 7 pertenecen al rango permitido.");
    console.log("ñ NO pertenece, pero no importa porque basta con encontrar UNO.");
    console.log("Resultado:", r12.test("Xx7ñ")); // true


    // ============================================================
    // \b = LÍMITE DE PALABRA
    // ============================================================

    const r13 = /fo\b/i;

    console.log("\n========================================");
    console.log("r13 = /fo\\b/i");
    console.log("\\b = límite entre carácter de palabra y no-palabra");
    console.log("========================================");

    console.log("\nProbamos 'Esto es un párrafo'");
    console.log("La expresión busca 'fo' seguido de un límite de palabra.");
    console.log("En 'párrafo', 'fo' está al final de la palabra.");
    console.log("Resultado:", r13.test("Esto es un párrafo")); // true

    console.log("\nProbamos 'Esto es un párrafos'");
    console.log("Después de 'fo' viene 's', que es un carácter de palabra.");
    console.log("Por eso NO hay límite de palabra después de 'fo'.");
    console.log("Resultado:", r13.test("Esto es un párrafos")); // false


    const r14 = /\bfo/i;

    console.log("\nr14 = /\\bfo/i");
    console.log("Busca 'fo' justo DESPUÉS de un límite de palabra.");

    console.log("\nProbamos 'Esto es un párra fos'");
    console.log("Existe un espacio antes de 'fo', por lo que hay un límite.");
    console.log("Resultado:", r14.test("Esto es un párra fos")); // true


    // ============================================================
    // REPETICIONES
    // ============================================================

    // * -> 0 o más veces
    // + -> 1 o más veces
    // ? -> 0 o 1 vez
    // {n} -> exactamente n veces
    // {n,} -> n o más veces
    // {n,m} -> entre n y m veces


    // ------------------------------------------------------------
    // *
    // ------------------------------------------------------------

    const r15 = /a*/;

    console.log("\n========================================");
    console.log("r15 = /a*/");
    console.log("* = cero o más 'a'");
    console.log("========================================");

    console.log("\n'' -> puede haber 0 'a'");
    console.log("Resultado:", r15.test("")); // true

    console.log("\n'a' -> hay 1 'a'");
    console.log("Resultado:", r15.test("a")); // true

    console.log("\n'aaaa' -> hay 4 'a'");
    console.log("Resultado:", r15.test("aaaa")); // true

    console.log("\n'aba' -> existe una 'a'");
    console.log("Resultado:", r15.test("aba")); // true

    console.log("\n'bbb' -> puede coincidir con 0 'a'");
    console.log("IMPORTANTE: por eso también es true.");
    console.log("Resultado:", r15.test("bbb")); // true


    // ------------------------------------------------------------
    // +
    // ------------------------------------------------------------

    const r16 = /a+/;

    console.log("\n========================================");
    console.log("r16 = /a+/");
    console.log("+ = una o más 'a'");
    console.log("========================================");

    console.log("\n'' -> hay 0 'a'");
    console.log("Se necesita al menos una.");
    console.log("Resultado:", r16.test("")); // false

    console.log("\n'a' -> hay 1 'a'");
    console.log("Resultado:", r16.test("a")); // true

    console.log("\n'aaaa' -> hay 4 'a'");
    console.log("Resultado:", r16.test("aaaa")); // true

    console.log("\n'aba' -> existe una 'a'");
    console.log("Resultado:", r16.test("aba")); // true

    console.log("\n'bbb' -> no existe ninguna 'a'");
    console.log("Resultado:", r16.test("bbb")); // false


    // ------------------------------------------------------------
    // ?
    // ------------------------------------------------------------

    const r17 = /disparos?/;

    console.log("\n========================================");
    console.log("r17 = /disparos?/");
    console.log("? = el carácter anterior puede aparecer 0 o 1 vez");
    console.log("Por tanto, busca 'disparo' o 'disparos'.");
    console.log("========================================");

    console.log("\n'disparo' -> la 's' aparece 0 veces");
    console.log("Resultado:", r17.test("disparo")); // true

    console.log("\n'disparos' -> la 's' aparece 1 vez");
    console.log("Resultado:", r17.test("disparos")); // true

    console.log("\n'dispaross' -> hay 2 's'");
    console.log("La expresión solamente permite 0 o 1 's'.");
    console.log("Resultado:", r17.test("dispaross")); // true

    // OJO:
    // También es true porque la expresión encuentra "disparos"
    // dentro de "dispaross".
    // Para exigir que TODA la cadena sea exactamente "disparo" o
    // "disparos", habría que utilizar:
    // /^disparos?$/


    // ------------------------------------------------------------
    // {n}
    // ------------------------------------------------------------

    const r18 = /[0-9]{2}/;

    console.log("\n========================================");
    console.log("r18 = /[0-9]{2}/");
    console.log("Busca DOS dígitos consecutivos en cualquier parte.");
    console.log("========================================");

    console.log("\n42 -> contiene dos dígitos consecutivos");
    console.log("Resultado:", r18.test(42)); // true

    console.log("\n88 -> contiene dos dígitos consecutivos");
    console.log("Resultado:", r18.test(88)); // true

    console.log("\n1 -> solamente tiene un dígito");
    console.log("Resultado:", r18.test(1)); // false

    console.log("\n125 -> contiene '12' o '25'");
    console.log("No exige que toda la cadena tenga exactamente dos dígitos.");
    console.log("Resultado:", r18.test(125)); // true


    // ------------------------------------------------------------
    // ^ y $
    // ------------------------------------------------------------

    const r19 = /^[0-9]{2}$/;

    console.log("\n========================================");
    console.log("r19 = /^[0-9]{2}$/");
    console.log("La cadena completa debe tener EXACTAMENTE 2 dígitos.");
    console.log("========================================");

    console.log("\n4 -> tiene 1 dígito");
    console.log("Resultado:", r19.test(4)); // false

    console.log("\n55 -> tiene exactamente 2 dígitos");
    console.log("Resultado:", r19.test(55)); // true

    console.log("\n125 -> tiene 3 dígitos");
    console.log("Resultado:", r19.test(125)); // false


    // ------------------------------------------------------------
    // {n,}
    // ------------------------------------------------------------

    const r20 = /^[0-9]{3,}$/;

    console.log("\n========================================");
    console.log("r20 = /^[0-9]{3,}$/");
    console.log("La cadena completa debe tener 3 o MÁS dígitos.");
    console.log("========================================");

    console.log("\n4 -> 1 dígito");
    console.log("Resultado:", r20.test(4)); // false

    console.log("\n55 -> 2 dígitos");
    console.log("Resultado:", r20.test(55)); // false

    console.log("\n125 -> 3 dígitos");
    console.log("Resultado:", r20.test(125)); // true


    // ------------------------------------------------------------
    // {n,m}
    // ------------------------------------------------------------

    const r21 = /^[0-9]{2,5}$/;

    console.log("\n========================================");
    console.log("r21 = /^[0-9]{2,5}$/");
    console.log("La cadena completa debe tener entre 2 y 5 dígitos.");
    console.log("========================================");

    console.log("\n4 -> 1 dígito");
    console.log("Resultado:", r21.test(4)); // false

    console.log("\n55 -> 2 dígitos");
    console.log("Resultado:", r21.test(55)); // true

    console.log("\n125 -> 3 dígitos");
    console.log("Resultado:", r21.test(125)); // true


    // ============================================================
    // ATAJOS: \d \D \w \W \s \S
    // ============================================================

    // \d -> cualquier dígito
    // \D -> cualquier carácter que NO sea dígito
    // \w -> carácter de palabra ASCII: A-Z, a-z, 0-9 y _
    // \W -> cualquier carácter que NO sea \w
    // \s -> espacio en blanco
    // \S -> cualquier carácter que NO sea espacio en blanco


    // ------------------------------------------------------------
    // \d
    // ------------------------------------------------------------

    const r22 = /^\d{2}$/;

    console.log("\n========================================");
    console.log("r22 = /^\\d{2}$/");
    console.log("Exactamente 2 dígitos.");
    console.log("========================================");

    console.log("\n'99' -> dos dígitos");
    console.log("Resultado:", r22.test("99")); // true

    console.log("\n'5s9' -> contiene una letra");
    console.log("Resultado:", r22.test("5s9")); // false

    console.log("\n'a59' -> empieza por una letra");
    console.log("Resultado:", r22.test("a59")); // false


    // ------------------------------------------------------------
    // \D
    // ------------------------------------------------------------

    const r23 = /^\D{2}$/;

    console.log("\n========================================");
    console.log("r23 = /^\\D{2}$/");
    console.log("Exactamente 2 caracteres que NO sean dígitos.");
    console.log("========================================");

    console.log("\n'99' -> ambos son dígitos");
    console.log("Resultado:", r23.test("99")); // false

    console.log("\n'ab' -> ninguno es dígito");
    console.log("Resultado:", r23.test("ab")); // true

    console.log("\n'aa1bb' -> tiene 5 caracteres y además contiene un dígito");
    console.log("Resultado:", r23.test("aa1bb")); // false


    // ------------------------------------------------------------
    // \w
    // ------------------------------------------------------------

    const r24 = /\w/;

    console.log("\n========================================");
    console.log("r24 = /\\w/");
    console.log("\\w busca un carácter alfanumérico ASCII o '_'.");
    console.log("========================================");

    console.log("\n'w' -> es una letra");
    console.log("Resultado:", r24.test("w")); // true

    console.log("\n'1' -> es un dígito");
    console.log("Resultado:", r24.test("1")); // true

    console.log("\n' ' -> es un espacio");
    console.log("Resultado:", r24.test(" ")); // false

    console.log("\n'ñ' -> OJO: JavaScript no incluye 'ñ' en \\w por defecto");
    console.log("Resultado:", r24.test("ñ")); // false


    // ============================================================
    // \b + [] + {3}
    // ============================================================

    const r25 = /\b[a-z]{3}\b/gi;

    console.log("\n========================================");
    console.log("r25 = /\\b[a-z]{3}\\b/gi");
    console.log("Busca una palabra de EXACTAMENTE 3 letras.");
    console.log("\\b = límite de palabra");
    console.log("[a-z]{3} = exactamente 3 letras");
    console.log("/i = mayúsculas y minúsculas no importan");
    console.log("/g = busca todas las coincidencias");
    console.log("========================================");

    let t = "la ola del mar es azul y tenia más sal que el salero";

    console.log("\nTexto:");
    console.log(t);

    console.log("\nAntes de ejecutar exec:");
    console.log("lastIndex:", r25.lastIndex);

    console.log("\nEjecutamos exec(t):");
    console.log("exec() busca la coincidencia y devuelve información sobre ella.");
    console.log("Resultado:", r25.exec(t));

    console.log("\nDespués de ejecutar exec:");
    console.log("lastIndex:", r25.lastIndex);

    console.log("\nEjecutamos exec(t):");
    console.log("exec() busca la coincidencia y devuelve información sobre ella.");
    console.log("Resultado:", r25.exec(t));

    console.log("\nAntes de ejecutar exec:");
    console.log("lastIndex:", r25.lastIndex);

    console.log("\nEjecutamos exec(t):");
    console.log("exec() busca la coincidencia y devuelve información sobre ella.");
    console.log("Resultado:", r25.exec(t));

    console.log("\nAntes de ejecutar exec:");
    console.log("lastIndex:", r25.lastIndex);

    console.log("\nEjecutamos exec(t):");
    console.log("exec() busca la coincidencia y devuelve información sobre ella.");
    console.log("Resultado:", r25.exec(t));

    console.log("\nAntes de ejecutar exec:");
    console.log("lastIndex:", r25.lastIndex);

    console.log("\nEjecutamos exec(t):");
    console.log("exec() busca la coincidencia y devuelve información sobre ella.");
    console.log("Resultado:", r25.exec(t));

    console.log("\nAntes de ejecutar exec:");
    console.log("lastIndex:", r25.lastIndex);

    console.log("\nEjecutamos exec(t):");
    console.log("exec() busca la coincidencia y devuelve información sobre ella.");
    console.log("Resultado:", r25.exec(t));

    console.log("\nEjecutamos match(t):");
    console.log("match() devuelve un array con todas las coincidencias.");
    let x = t.match(r25);
    console.log("\nResultado de match(t):", x);


}
