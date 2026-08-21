let a : number = 61;
let b : number = 45;
let c : number = 74;

if(a > b)   //1
{
    console.log("Dog Barks")   //if1
    if(c > a)   //2
    {
        console.log("Lion Roars")   //if2
        if(b > c)  //3
        {
            console.log("Dolphin Swims")  //if3
        }
        else  if(4 == 4)  //if3
        {
            console.log("Sky is Blue")   
        }
        console.log("Cat says Meow")  //if2
    }
    console.log("Snake Bites")   //if1
}