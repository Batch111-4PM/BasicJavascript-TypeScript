
function trainTicket(age : number, discount : string = "Eligible for 50% concession")
{
    if (age >= 60)
    {
        console.log("Your are -->  " +discount)
    }
    else
    {
        console.log("Please Pay full amount")
    }
}

trainTicket(16);