interface employeeinfo       // it's rough data of a employee
{
    empid : number,
    empname : string,
    empsalary : number,
    empcompany : string,
    empWorking : boolean,
    empaddress :                //object under another object ---> subobject
                {
                    roadNo : number,
                    streeName : string,
                    area : string,
                    pincode : number
                }
}
let employeedata : employeeinfo =   //original data
{
    empid : 220140,
    empname : "Rajesh",
    empsalary : 92000,
    empcompany : "Barclays",
    empWorking : true,
    empaddress :                //object under another object ---> subobject
                {
                    roadNo : 3,
                    streeName : "Chowk",
                    area : "Avund",
                    pincode : 200123
                }
}

console.log(Object.keys(employeedata.empaddress))

console.log("------------------------------------------------------------------")
console.log(Object.values(employeedata.empaddress))