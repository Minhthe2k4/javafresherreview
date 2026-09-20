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
// === strict equality operator (compare if values & datatype are equal)
// != inequality operator
// !== strict inequality operator

// while loop = repeat some code WHILE some condition is true

// for loop

//function

// function happyBirthday(username) {
//     console.log(`Happy birthday to ${username}`);
// }
// happyBirthday("Minh the");


//variable scope = where a variable is recognized and accessible (local && global)
//any variables which are declared in functions are called local variables => no naming conflicts(they are within different scopes)
//any variables which are declared out in functions are called global variables
// function function1() {
//     let x = 1;
//     console.log(x);
// }

// function function2() {
//     let x = 2;
//     console.log(x);
// }


//Arrays
// let fruits = ["apple", "orange", "banana"];

//Get all data
// console.log(fruits)

//Get a specific object in an array
// console.log(fruits[1])

//Add a value to the last place of the array
// fruits.push("coconut")
// console.log(fruits)

//Remove the last element
// fruits.pop()

//Add a value to the first position
// fruits.unshift("the")
// console.log(fruits)

//Take the length of an array
// let numOfFruits = fruits.length;
// console.log(numOfFruits);

//Take the index of an element
// let index = fruits.indexOf("apple");
// console.log(index);


//show all the elements: using the for loop


//sort
// fruits.sort();
// console.log(fruits)

//reverse
// fruits.reverse();
// console.log(fruits);


//Speard operator: ..... allows an iterable such as an
//                       array or string to be expanded
//                       into seperate elements
//                       (unpack the elements)

//Find the max element => using spread operator
// let numbers = [1, 2, 3, 4, 5];
// let maximum = Math.max(...numbers);
// let minimum = Math.min(...numbers);
// console.log(maximum);


//attach a string into chars
// let username = "Bro code";
// let letter = [...username].join("-");
// console.log(letter);
//Answer: B-r-o- -c-o-d-e


//shallow copy
// let fruits = ["apple", "orange", "flower"];
// let newFruits = [...fruits];
// console.log(fruits);


//combine two or more arrays
// let fruits = ["apple", "orange", "flower"];
// let vegetables = ["potatoes"];

// let food = [...fruits, ...vegetables, "eggs", "milks"];

// console.log(food);


//rest parameter = (...rest) allow a function work with
//                  with a variable number of arguments by
//                  by bundling them into an array
//                  spread = expands an array into seperate elements
//                  rest = bundles seperate elements into an array


// function openFridge(...food) {
//     console.log(food);
// }

// function getFood(...food) {
//     return food;
// }
// const food1 = "pizza";
// const food2 = "hamburger";
// const food3 = "hotdog";
// const food4 = "sushi";


//openFridge(food1, food2)
// const food = getFood(food1, food2);
// console.log(food);


// function sum(...numbers) {
//     let result = 0;
//     //use let sth of sth
//     for(let number of numbers) {
//         result += number;
//     }
//     return result;
// }

// let result = sum(2, 5, 7);
// console.log(result);


//callback = a function that is passed as an argument to another function
//              used to handle asynchronous operations
//              1. Reading a file
//              2. Network requests
//              3. Interacting with databases
// function sum(callback, x, y) {
//     let result = x + y;
//     callback(result);
// }

// function displayResult(result) {
//     console.log(result);
// }

// sum(displayResult, 5, 4);



//forEach() - method used to iterate over the elements
//            of an array and apply a specified function (callback)
//            to each element

//            array.forEach(callback)
//            element, index, array are provided
// element = current value, index, array

 
// let number = [1, 2, 3, 4, 5];

// function double(element, index, array) {
//     array[index] = element * 2
// }

// function display(element) {
//     console.log(element);
// }

// number.forEach(double);
// number.forEach(display);




//.map() = accepts a callback and applies that function
//         to each element of an array, then return a new array

// const numbers = [1, 2, 3, 4, 5];

// function square(element) {
//     return Math.pow(element, 2);
// }

// const squares = numbers.map(square);
// console.log(squares);




//.filter() = create a new array by filtering out elements

// let numbers = [1,2,3,4,5,6,7];

// function isEven(element) {
//     return element % 2 ===0;
// }

// const evenNumbers = numbers.filter(isEven);
// console.log(evenNumbers);



// .reduce() = reduce the elements of an array to 
//             to a single value
//          accumalator = save the result after each time of calculation
//          element = current value
//          index
//          array

// const prices = [5, 30, 12, 4];

// function sum(accumalator, element) {
//     return accumalator + element;
// }

// const total = prices.reduce(sum);

// console.log(total);




//function declaration = define a reusable block of code
//                      that perform a specific task

// function hello() {
//     console.log("Hello");
// }



//function expressions = a way to define functions as values 
//                      or variables


// const hello = function() {
//     console.log("Hello");
// }

// hello();

// setTimeout(hello, 3000);

// setTimeout(function() {
//     console.log("Hello")
// }, 3000);

// const numbers = [1, 2, 3, 4, 5];

// const squares = numbers.map(function square(element) {
//     return Math.pow(element, 2);
// });

// console.log(squares);




//arrow functions = a concise way to write function expressions
//                  good fors simple functions that you use only once
//                  (parameters) => some code


// const hello = (name) => {
//     console.log(`Hello ${name}`);
//     console.log(`You are handsome`);
// }

// hello("The");

// setTimeout( () => {
//     console.log(`Hello`)
// }, 3000);

// const numbers = [1, 2, 3, 4, 5, 6];


// const squares = numbers.map((element) => {
//     return Math.pow(element, 2);
// })

// console.log(squares);




//Object = A collection of related properties and/or methods
//         can represent real world objects (people, products, places)
//         object = {key: value, function()}

// const person = {
//     firstName: "Minh The",
//     lastName: "Nguyen",
//     age: 30,
//     isEmployed: true,
//     sayHello: () => {console.log("Hello")}
// }


// console.log(person.firstName);
// person.sayHello();




//this = reference to the object where THIS is used
//       (the object depends on the immediate context)
//       person.name = this.name
//this doesn't work to arrow function


// const person1 = {
//     name: "The",
//     favoriteFood: "hamburgers",
//     sayHello: function() {
//         console.log(`Hello, ${this.name} is handsome`);
//     }
// }

// person1.sayHello();





//constructor = special method for defining the properties
//              and methods of objects

// function Car(make, model, year, color) {
//     this.make = make,
//     this.model = model,
//     this.year = year,
//     this.color = color
// }

// const car1 = new Car("Ford", "Maste", 2003, "red");
// console.log(car1);




//class

// class Product{
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     }

//     displayProduct() {
//         console.log(`Product: ${this.name}`);
//         console.log(`Price: ${this.price}`);
//     }
// }

// const product1 = new Product("Shirt", 1881);
// product1.displayProduct();


//STATIC keyword


//Inheritance

// class Animal {
//     alive =  true;

//     eat() {
//         console.log(`This ${this.name} is eating`);
//     }

//     sleep() {
//         console.log(`This ${this.name} is sleeping`);
//     }
// }

// class Rabbit extends Animal {
//     name = "Rabbit";

//     run() {
//         console.log(`This ${this.name} is running`)
//     }
// }

// const rabbit = new Rabbit();
// console.log(rabbit.run());





//Super

// class Animal {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     move(speed) {
//         console.log(`This ${this.name} can run at the speed of ${speed} km/h`)
//     }
// } 

// class Rabbit extends Animal {
//     constructor(name, age, runSpeed) {
//         super(name, age);
//         this.runSpeed = runSpeed;
//     }

//     run() {
//         super.move(this.runSpeed);
//     }

// }


// const rabbit = new Rabbit("rabbit", 1, 25);
// console.log(rabbit);
// console.log(rabbit.run());
//5:48:13




