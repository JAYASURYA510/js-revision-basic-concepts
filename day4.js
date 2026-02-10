//logical opretors 


//       logical and (&&)
// --->returns True if both oprator are ture 


function aNd (){
    console.log(true && true);
}
aNd()



//exmple 
//bank loan process 

function bankloan(){
let highincome = true;
let CibilScore = true;


let eligbilperson = CibilScore && highincome;

let applicationstatus = !eligbilperson
console.log("LoanstatusType: " + eligbilperson)
console.log("LoanstatusType: " + applicationstatus)

}

bankloan()






//logical OR (||)

// ---> return TURE if anyone are Ture 

function oR (){
    console.log(false && true);
}
oR()




//not (!)

function not (){
    console.log(!true);
}
not()


