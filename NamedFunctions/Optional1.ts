

function customerdata(custname : string, aadhar? : number) : void
{
    if(aadhar == undefined)
    {
        console.log("Hai buying product in the shop , name as " +custname)
    }
    else
    {
        console.log("I am in the Bank to know my Bank Balance")
    }
    

}

customerdata("Kiran", 96765678);
