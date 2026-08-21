
let A : string = "";

for(let r : number = 1 ; r <= 5 ; r++)   //rows
{
    for(let c : number = 1 ; c <= r ; c++)  //columns
    {
       A += r; 
    }  
    A += "\n";   //moves to next line
}

 console.log(A);



