
///




// function oddnum(){
   
//     for(let i = 0; i <=10; i++) {
//         if (i %2 !== 0) {
//        console.log(i)
            
//         }
//        }
// }
// oddnum()

// || opretor expmles 


function colour(params) {
    


    
let userColour = "green"
let defaluteColour = "blue"

let currentcolour = userColour || defaluteColour


console.log(currentcolour);
}
colour()


//real time exmple with user login

// terniour opretors

let userloged = "loged in Succufully"

let usernotloged = "plz enter the cridentials"

let userstatus  = userloged || usernotloged

console.log(userstatus);

//Spread Oprtetor with looping condion 

function addnum(params) {
    let array = [1,2,3,4]

let Copy = [...array,6,7,8]
for(let i=0; i<Copy.length;i++){
    console.log(Copy[i])
}
    
}

addnum()


// arrow fun with fileter and map difrence 



function Sum(params) {
    let Seconarray = [1,2,3,4,5,6,7,8,9]
let sum = Seconarray.filter(Seconarray => Seconarray % 2 ===0)
console.log(sum)
    
}

Sum()



