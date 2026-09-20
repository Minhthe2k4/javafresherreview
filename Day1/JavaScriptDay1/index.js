//Show text on the website's console log
// console.log(`Hello`);
// console.log(`Iam so tired`);

//Emerge an alert
// window.alert("This is an alert");

//Insert info into two divs
// document.getElementById('h1').textContent = 'Hello';
// document.getElementById('h2').textContent = 'JavaScript';


//Declare info
// let gpa = 2.1;

// console.log(`Your GPA is ${gpa}`);

//Display the data type
// console.log(typeof gpa);

//String
// let firstName = "Bro";

// let age = 21;

//Boolean
// let online = true; //true or false


// document.getElementById('p1').textContent = `Your name is ${firstName}`;
// document.getElementById('p2').textContent = `Your are ${age} years old`;

//Accept user input
//1. An easy way: window prompt
// let username;

// username = window.prompt("What is your username?");

// console.log(username);

//2.An advanced one
//Attach the action for the "Submit" button
//Reflect the action after clicking the button
// document.getElementById('mySubmit').onclick = function() {
//     username = document.getElementById("myText").value;
//     //console.log(username);
//     document.getElementById("myH1").textContent = `Hello ${username}`
// }



//Type conversion -  change the data type
//using window prompt -> the default data type is string

// let age = window.prompt("How old are you?")
// age = age + 1;
// console.log(age);
//Result = 251 if you type 25

//Type conversion
// let age = window.prompt("How old are you?")
// //Converse from string to number
// age = Number(age);
// age = age + 1;
// console.log(age);



//Const - a value that can't be changed
//When users attempt to change the value of constant, it doesn't work
// const PI = 3.14159;
// let radius;
// let circumfence;

//using window prompt
// radius = window.prompt(`Enter the radius: `)
// radius = Number(radius);
// circumfence = 2 * PI * radius;
// console.log(circumfence);

//using textbox
// document.getElementById("mySubmit").onclick = function() {
//     radius = document.getElementById("myText").value;
//     radius = Number(radius);
//     circumfence = 2 * PI * radius;
//     document.getElementById("myResult").textContent = circumfence;
// }





//Math = built-in object that provides a collection of properties and methods
//Example of using this one

// let x = 2.38698629372;

//let z = Math.round(x);
//other fucs: floor, ceil, trunc, pow, sqrt, log, sin, cos, abs,...

// console.log(z);


//If statement


//.checked = property that determines the checked state of an HTML checkbox 

// subscribe = document.getElementById("myCheckBox");
// visa = document.getElementById("visaBtn");
// mastercard = document.getElementById("mastercardBtn");
// paypal = document.getElementById("paypalCard");
// subResult = document.getElementById("subResult");
// paymentResult = document.getElementById("paymentResult");
// submit = document.getElementById("mySubmit");

// submit.onclick = function() {
//     if(subscribe.checked) {
//         subResult.textContent = "You have subscribed";
//     } else {
//         subResult.textContent = "You haven't subscribed";
//     }

//     if(visa.checked) {
//         paymentResult.textContent = "Visa is chosen";
//     } else if(mastercard.checked) {
//         paymentResult.textContent = "Mastercard is chosen";
//     } else if(paypal.checked) {
//         paymentResult.textContent = "Paypal is chosen";
//     } else {
//         paymentResult.textContent = "You haven't chosen anything";
//     }
// }


//ternary operator = a shortcut to if{} and else{} statements helps to
//assign a variable based on a condition
// condition ? codeIfTrue : codeIfFalse

// let age = 2;
// let message = age >= 18 ? "You are older than 18" : "You are under 18";
// console.log(message);


//switch-case


//string methods
// let username = "MinhThe";

//Return the character followed by index
// console.log(username.charAt(0));

//Return the index from the left to right
// console.log(username.indexOf('M'));


// console.log(username.lastIndexOf('M'))

//Some others: length, trim, toUpperCase, toLowerCase, 
//repeat() - indicate how many times users want to repeat a string
//startsWith()
//endsWith()
//replaceAll("value wanting to change", "changed value")
//padStart()
//padEnd()



//string sclicing = creating a substring from 
//a portion of another string
//string.slice(start, end)




//logical operator: AND (&&) || OR(||) || NOT(!)

// = assignment operator
// == comparison 


