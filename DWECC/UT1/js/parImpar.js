"use strict"
{
    // Escribe par o impar en funcion del numero2
    // let parImpar = (n) => {
    //     if(n===0){
    //         console.log("PAR");
    //     }else if (n%2===0){
    //             console.log("PAR");
    //             parImpar(n-1);
    //     }else{
    //         console.log("IMPAR");
    //         parImpar(n-1);
    //     }
    // }
    // parImpar(10);

    // let parImpar2 = (n) => {
    //     if(n===0){
    //         console.log("PAR");
    //     }else if (n===1){
    //             console.log("PAR");
    //     }else{
    //         parImpar2(n-2);
    //     }
    // }

    // Funcion que me devuelve un string con "PAR" o "IMPAR" d
    // dependiendo del numero n
    let parImpar3 = (n) => {
        if (n===0){
            return("PAR");
        }else if (n===1){
            return("IMPAR");
        }else{
            return parImpar3(n-2);
        }
    }
    let p = parImpar3 (7);
    console.log(p);
}