// a. Number variables 
console.log(number1)
console.log(number1)
console.log(number3)
var number1 = 3; 
var number2 = 2.9; 
var number3 = 0xff; // Hexadecimal 255 


// String variables with different quotes 
var firstName = "John"; 
var middleName = 'Doe'; 
var lastName = `Smith`; 
console.log(`Full Name: ${firstName} ${middleName} ${lastName}`);
firstName[3] = 'A'; 
console.log(firstName); 
// b. Boolean flag 
var flag = true; 
// c. Log message 
console.log("This is the External JavaScript file");

console.log(typeof(number1))
console.log(typeof(firstName))
console.log(typeof(flag))
const data = [ 
{ id: 1, name: "Alice" }, 
{ id: 2, name: "Bob" } 
]; 
console.table(data); 


var numberoe =prompt("Please enter number:");

if (numberoe % 2 == 0){
    console.log('even')
}
else if (numberoe % 2 ==1){
    console.log('odd')
}

for(let i = 1 ; i <=10; i++){
    console.log(i)
}

if (numberoe == 0){
    console.log('Zero')
}
else if (numberoe <0){
    console.log('negative')
}
else if (numberoe >0){
    console.log('positive')
}


let numbermul=prompt("Please enter number:");
for (let i =1; i<=numbermul;i++)
{
    console.log(numbermul * i)
}

let numberday=prompt("Please enter number:");
if (numberday > 7 && numberday < 1){
    console.log('invaild number')
}else{
    switch (numberday) {
        case 1:
            console.log('sunday')
            break;
        case 2:
            console.log('monday')
            break;
        case 3:
            console.log('tuesday')
            break;
        case 4:
            console.log('wensday')
            break;
        case 5:
            console.log('threday')
            break;
        case 6:
            console.log('friday')
            break;
        case 7:
            console.log('satrday')
            break;
        
    
        default:
            console.log('invaild number')
            break;
    }
}

 
let numberday2 =prompt("Please enter number:")
if(numberday2 >=1&& numberday2<=5){
    console.log('weekday')
}
else if(numberday2 > 5&& numberday2<=7){
    console.log('weekend')
}

// 'use strict'
// numberday3


var number = 30; 
number.toString(16);
console.log(number.toString(16))