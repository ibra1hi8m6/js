//1
function arrayOperations(){
    let repeat = true;
    while(repeat){
        let size;
        size = parseInt(prompt("Enter array size"))
         let arr = []
        for(let i=0; i<size;i++){
            let value 
            do{
                value = parseInt(prompt(`Enter number ${i+1}:`))
            }while (isNaN(value))
                arr.push(value)
        }   
    }

     let choice = prompt(`
Choose operation:
a - Original order
b - Ascending order
c - Descending order
d - Reversed array
e - Even numbers
f - Divisible by a number
g - 30% discount
h - Concatenate with ***
`)
switch (choice) {
    case "a":
        console.log(arr);
        break;

    case "b":
        console.log([arr].sort((a, b) => a - b));
        break;

    case "c":
        console.log([arr].sort((a, b) => b - a));
        break;

    case "d":
        console.log([arr].reverse());
        break;

    case "e":
        let evens = arr.filter(n => n % 2 === 0);
        if (evens.length)
         console.log(evens)
        else{
            console.log("No even numbers found");
        } 
        break;

    case "f":
        let num = parseInt(prompt("Enter divisor:"));
        let divisible = arr.filter(n => n % num === 0);
        if (divisible.length){
            console.log(divisible)
        }
        else{
          console.log("No numbers divisible by it");  
        } 
        break;

    case "g":
        console.log(arr.map(n => n * 0.7));
        break;

    case "h":
        console.log(arr.join("***"));
        break;

    default:
        console.log("Invalid choice");


    repeat = confirm("Do you want to repeat?");
}
}

//2
let str1 = prompt("enter your string")
function countVowels(str1) {
    let count =0;
    for(let i =0; i<str1.length-1; i++){
        let char = str1[i].toLowerCase();
        if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
            count++; 
        }
    }
    return count;
}

//3

let str2 = prompt("enter your string")
let words = str2.split(" "); 
let result = "";

for (let i = 0; i < words.length; i++) {
    let word = words[i];
    
    
    let capitalized = word.charAt(0).toUpperCase() + word.slice(1);
    
    
    result += capitalized + " ";
}
console.log(result.trimEnd());


//4 
let str3 = prompt("enter your string")
let char1 = prompt("enter your char")
function capitalizeWords(str3,char1){
    let count = 0;
     
    for(let i =0; i<str3.length-1; i++){
        
        if ( char1 === str3[i]) {
            count++; 
        }
    }
    return count;
}

//5
let str4 = prompt("enter your string")
function countWords(str) {

    return str.trim().split(/\s+/).length;

}

//6

function validateUser() {
    let name;
    do {
        name = prompt("Enter your name:");
    } while (!isNaN(name) || name.trim() === "");

  let mobile;
    let regex = /^01(0|1|2)\d{8}$/;

    do {
        mobile = prompt("Enter mobile number (01xxxxxxxxx):");
    } while (!regex.test(mobile));

    console.log("Valid Name and Mobile");
}

//7

function validateBirthDate(dateStr) {
    if (dateStr.length !== 10 || dateStr[2] !== "-" || dateStr[5] !== "-") {
        console.log("Wrong Date Format");
        return;
    }
    let [day, month, year] = dateStr.split("-").map(Number);
    let date = new Date(year, month - 1, day);

    if (date.getFullYear() !== year ||date.getMonth() !== month - 1 ||date.getDate() !== day) {
        alert("Wrong Date Format");
        return;
    }

    alert(date.toDateString());
}

//Additional Requirements

//1

function getDayName(dateStr) {
    let [day, month, year] = dateStr.split("-").map(Number);
    let date = new Date(year, month - 1, day);
    return date.toLocaleDateString("en-US", { weekday: "long" });
}

//2
function validateUser() {
   

    let mobile;
    let regex = /^00201(0|1|2)\d{8}$/;

    do {
        mobile = prompt("Enter mobile number (00201xxxxxxxxx):");
    } while (!regex.test(mobile));

    console.log("Valid Name and Mobile");
}

//3

function calculateAge(birthStr) {
    let [day, month, year] = dateStr.split("-").map(Number);
    let birthDate = new Date(year, month - 1, day);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    return `${years} years, ${months} months, ${days} days`;
}