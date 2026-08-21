
let D : string = "ButterFly has wings with 4 legs and It Sounds $#@*0967UTH";

let Q : string = D.replaceAll(/[A-Za-z]/g , "");  //removes alphabets
console.log(Q);

let M : string = D.replaceAll(/[0-9]/g, "");  //removes numbers
console.log(M);

let N : string = D.replaceAll(/[0-9A-Za-z]/g, "");  //prints only special
console.log(N);

let Z : string = D.replaceAll(/[^0-9A-Za-z]/g, "");  //remove special
console.log(Z);

let Y : string = D.replaceAll(/[^0-9]/g, "");  //prints only number
console.log(Y);