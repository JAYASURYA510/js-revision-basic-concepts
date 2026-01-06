//  print in reverse adult without any methoud
function reverse(){

let array = [12,11,18,55,66,22]


for (let i= array.length -1; i>=0; i--){
    if (array[i]<18){
    console.log("reversed array" + array[i])
    }
}

}
reverse()

// // 1️⃣ Print only even numbers
function evenNum(params) {
    

const nums = [10, 15, 22, 33, 40, 55];

for (let i=0; i<nums.length; i++){
    if (i % 2 === 0){
        console.log("even numbers in the array" + nums[i])
    }
}
}
evenNum()
// // 2️⃣ Print numbers greater than 30

function greaternum(params) {
    const nums = [12, 45, 8, 60, 25];
for (let i=0; i<nums.length; i++){
    if (nums[i]>30){
        console.log("numbers greater then 30 in array" + nums[i])
    }
}
}
greaternum()

// //3️⃣ Count how many adults (>=18)

function adultPrint(params) {
    const nums = [10, 25, 5, 60, 40];
let max = nums[0]

for (let i=0; i < nums.length; i++){
  if (nums[i] > max ) {
    max = nums[i]
}
}
console.log("adults Count" + max)
}
adultPrint()

// // 4️⃣ Find the largest number

function largestNum(params) {
    const nums = [10, 25, 5, 60, 40];
 let max = nums[0]
 
 for (let i=0; i<nums.length; i++){
     if (nums[i] > max){
         max = nums[i]
         
     }
 }
console.log("largest in array is" + max)
}
largestNum()


// // 5️⃣ Reverse print an array
function rev(params) {
   const nums = [1, 2, 3, 4, 5];

for (let i=nums.length -1; i>=0; i--){
    console.log( "array num hase been reversed" + nums[i])
} 
}
rev()



//learned whats the looping concepts without in build methouds 

//need to work hard and with concepts 
