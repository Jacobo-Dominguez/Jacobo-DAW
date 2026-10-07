"use strict";

{
    console.log("Math.PI:", Math.PI);
    console.log("Math.E:", Math.E);

    let f = 37.5;

    console.log("Math.round(37.5):", Math.round(f));
    console.log("Math.floor(37.5):", Math.floor(f));
    console.log("Math.ceil(37.5):", Math.ceil(f));

    console.log(Math.abs(f));
    console.log(Math.min(10,7,14,21));
    console.log(Math.max(10,7,14,21));
    console.log(Math.pow(2,4));
    console.log(Math.sqrt(121));

    console.log(Math.random()); // 0 <= x < 1
    console.log(Math.random()*10); // 0 <= x < 10
    console.log(Math.random()*100); // 0 <= x < 100

    // 0 <= x <=10
    console.log(Math.round(Math.random ()*10));
    // 0 <= x <=9
    console.log(Math.floor(Math.random ()*10));
    // 1 <= x <=10
    console.log(Math.ceil(Math.random ()*10));
    // 10 <= x <=100
    console.log(10+Math.random ()*(100-10));
    // 10 <= x <=10
    console.log(Math.ceil(10+Math.random ()*(100-10)));
    // 14 <= x <=51
    console.log(Math.ceil(14+Math.random ()*(51-14)));
}