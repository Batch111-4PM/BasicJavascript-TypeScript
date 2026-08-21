

function numberofloops(a : number) : number
{
    let b : number = 0;
    for(let h : number = 1 ; h <= a ; h++)
    {
            b++;
    }

    return b;
}


let m : number = 18;
let n : number = 67;
setTimeout(() : void =>      //call back function
{
        console.log("The For Loop runs for : " +numberofloops(16456352522));
})

console.log("The Sum of M and N is : " +(m+n));
console.log("The Diff of M and N is : " +(m-n));