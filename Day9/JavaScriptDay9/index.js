//Show text on the website's console log
// console.log(`Hello`);
// console.log(`Iam so tired`);





// const { useCallback } = require("react");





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



//string slicing = creating a substring from 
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
//     return element % 2 === 0;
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




//Getter & Setter
// class Rectangle {

//     constructor(width, height) {
//         this.width = width;
//         this.height = height;
//     }

//     set width(newWidth) {
//         if (newWidth > 0) {
//             this._width = newWidth;
//         } else {
//             console.error("Width must be a positive number");
//         }
//     }

//     set height(newHeight) {
//         if (newHeight > 0) {
//             this._height = newHeight;
//         } else {
//             console.error("Height must be a positive number");
//         }
//     }

//     get width() {
//         return this._width;
//     }

//     get height() {
//         return this._height;
//     }

//     get area() {
//         return this._width * this._height;
//     }
// }


// const rectangle = new Rectangle(3, 4);
// console.log(rectangle.width);
// console.log(rectangle.height);
// console.log(rectangle.area);







//Destructuring = Extract values from arrays and objects
//                then assign them to variables in a convenient way
//                [] = to perform array destructuring
//                {} = to perform object destructuring

//Ex1: Swap numbers
// let a = 1;
// let b = 2;

// [a, b] = [b, a];

// console.log(a);
// console.log(b);


//Ex2: assign array elements to variables
// const colors = ["red", "orange", "blue", "black"];

// const [firstColor, secondColor, thirdColor, ...extraColor] = colors;

// console.log(firstColor);
// console.log(secondColor);
// console.log(thirdColor);
// console.log(extraColor);


//Ex3: extract values from objects

// const person1 = {
//     firstName: "The",
//     lastName:  "Nguyen",
//     age: 30,
//     job: "IT Engineering"
// }

// const person2 = {
//     firstName: "Thanh",
//     lastName:  "Nguyen",
//     age: 31
// }

// const {firstName, lastName, age, job = "Unemployed"} = person2;

// console.log(firstName);
// console.log(lastName);
// console.log(age);
// console.log(job)


//Ex4: Destructure in function parameters
// function displayPerson({firstName, lastName, age, job = "Unemployed"}) {
//     console.log(`name: ${firstName} ${lastName}`);
//     console.log(`age: ${age}`);
//     console.log(`job: ${job}`)
// }

// const person1 = {
//     firstName: "The",
//     lastName:  "Nguyen",
//     age: 30,
//     job: "IT Engineering"
// }

// const person2 = {
//     firstName: "Thanh",
//     lastName:  "Nguyen",
//     age: 31
// }

// const {firstName, lastName, age, job = "Unemployed"} = person2;

// displayPerson(person2);






//Nested object = Objects inside of other objects.
//                allows you to represent more complex data structures
//                child object is enclosed by a parent object

//                Person(Address{}, ContactInfo{})


// const person = {
//     fullName: "Nguyen Minh The",
//     age: 30,
//     isStudent: true,
//     hobbies: ["karate", "jellyfishing"],
//     address: {
//         street: "124 street",
//         city: "HEHEHEH"
//     }
// }

// console.log(person.fullName);
// console.log(person.hobbies[1]);
// console.log(person.address.city);


// for(const property in person.address) {
//     console.log(person.address[property]);
// }


// class Person {
//     constructor(name, age, ...address) {
//         this.name = name;
//         this.age = age;
//         this.address = new Address(...address);
//     }
// }

// class Address {
//     constructor(street, city, country) {
//         this.street = street;
//         this.city = city;
//         this.country = country;
//     }
// }

// const person1 = new Person("The dep trai", 21, "123 Street", "Hall Street", "Thailand");
// console.log(person1.address.city);





//Array of objects

// const fruits = [{name: "apple", color: "red", calories: 98}, 
//                 {name: "orange", color: "orange", calories: 45}, 
//                 {name: "banana", color: "yellow", calories: 91}, 
//                 {name: "coconut", color: "white", calories: 198}, 
//                 {name: "pineapple", color: "yellow", calories: 37}
//             ];


// console.log(fruits[2].calories);

// //add a new object = use push()

// fruits.push({name: "grapes", color: "purple", calories: "75"})


// //remove the last element
// fruits.pop();


// fruits.splice(0, 2);
// console.log(fruits)

//foreach
// fruits.forEach(fruit => console.log(fruit));


// //map
// const fruitNames = fruits.map(fruit => fruit.name);
// console.log(fruitNames)

// //filter
// const yellowFruits = fruits.filter(fruit => fruit.color === "yellow");
// console.log(yellowFruits);

// //reduce
// const maxFruit = fruits.reduce((max, fruit) => fruit.calories > max.calories ? fruit : max);
// console.log(maxFruit);





//sort()



//Shuffle an array




//Date(year, month, day, hour, minute, second, ms)
// const date = new Date();





//Closure: A function defined inside of another function,
//         the inner function has access to the variables
//         and scopes of the outer function
//         Allow for private variables and state maintanence
//         Used frequently in JS framework: React, Vue, Angular


// function outer() {
//     let message = "Hello";

//     function inner() {
//         console.log(message);
//     }

//     inner();
// }

// outer();


// function createCounter() {
//     let count = 0;

//     function increment() {
//         count++;
//         console.log(`Count increased to ${count}`);
//     }

//     function getCount() {
//         return count;
//     }

//     //Tra ve 1 object
//     return {increment}
// }

// const counter = createCounter();
// counter.increment();
// counter.increment();






//setTimeout() =  function in JavaScript allows you to schedule
//                the execution of a function after an amount of time (milliseconds)
//                Times are approximate (varies based on the workload of the JavaScript runtime env)
//                setTimeout(callback, delay)

// function sayHello() {
//     window.alert("hello");
// }

// setTimeout(sayHello, 3000);



//clearTimeout(timeoutId) = can cancel a timeout before it triggers

// const timeoutId = setTimeout(() => window.alert("Hello"), 3000);
// clearTimeout(timeoutId);


// function startTimer() {
//     setTimeout(() => window.alert("Hello"), 3000);
// }






// ES6 Module = An external file that contains reusable code
//              that can be imported to other javascript files.
//              write reusable code for many different apps.
//              can contain variables, classes, functions,... and more
//              Introduced as part of ECMAScript 2015 update


// import {PI, getCircumfence, getArea} from './mathUtil.js'

// console.log(PI);







//synchronous = Execute lines by line consecutively in a sequential manner
//              code that waits for an operation to complete


//asynchronous = allows multiple operations to be performed concurrently without waiting
//               doesn't block the execution flow and allows the program to continue
//              (I/O operations, network request, fetching data)
//              Handled with: Callbacks, Promises, Async/Await

// setTimeout(() => console.log("Task 1"), 3000);
// console.log("Task 2");
// console.log("Task 3");
// console.log("Task 4");


// function func1(callback) {
//     setTimeout(() => {
//         console.log("Task 1");
//         callback()
//     }, 3000);
// }

// function func2() {
//     console.log("Task 2");
// }

// func1(func2);





//Error = An object that is created to represent a problem
//try {}
//catch {}
//finally {}

// try {

//     console.log(x);

// } catch (error) {

//     console.error(error);

// } finally {

//     console.log("This always excecutes");

// }


// try {
//     const dividend = Number(window.prompt("Enter a dividend: "));
//     const divisor = Number(window.prompt("Enter a divisor: "));

//     if (divisor == 0) {
//         throw new Error("You can't divide by zero!");
//     }

//     if(isNaN(dividend) || isNaN(divisor)) {
//         throw new Error("Value must be a number");
//     }

//     const result = dividend/divisor;
//     console.log(result);
// } catch (error) {
//     console.error(error);
// }






//DOM






//Element selectors = Methods used to target and manipulate HTML elements
//                    they allow you to select one or multiple HTML elements
//                    from the DOM (Document Object Model)

//1. document.getElementById() //Element or null
//2. document.getElementsClassName() //HTML Collection
//3. document.getElementByTagName() // HTML Collection
//4. document.querySelector() // Element or null
//5. document.querySelectorAll() //nodelist 


// const myHeading = document.getElementById("my-heading");
// myHeading.style.backgroundColor = "Yellow";
// myHeading.style.textAlign = "center";
// console.log(myHeading);



// const fruits = document.getElementsByClassName("fruits")
// fruits[0].style.backgroundColor = "yellow";

// for(let fruit of fruits) {
//     fruit.style.backgroundColor = "yellow"
// }

//Move to array => use forEach()
// Array.from(fruits).forEach(fruit => {
//     fruit.style.backgroundColor = "Yellow";
// })
// console.log(fruits);

// const h4Elements = document.getElementsByTagName("h4");
// h4Element[1].style.backgroundColor = "Yellow";

// for(let h4Element of h4Elements) {
//     h4Element.style.backgroundColor = "yellow";
// }

// Array.from(h4Elements).forEach(h4Element => {
//     h4Element.style.backgroundColor = "yellow"
// })


// const liElements = document.getElementsByTagName("li");
// for(let liElement of liElements) {
//     liElement.style.backgroundColor = "green";
// }
// Array.from(liElements).forEach(liElement => {
//     liElement.style.backgroundColor = "green";
// })


//Apply to the first element
// const element = document.querySelector(".fruits");

// element.style.backgroundColor = "yellow";


//Apply to all elements
// const fruits = document.querySelectorAll(".fruits");
// fruits[1].style.backgroundColor = "yellow";

// const foods = document.querySelectorAll("li");

// foods.forEach(food => {
//     food.style.backgroundColor = "yellow";
// })





//DOM Navigation = The process of navigating through the structure of an HTML document using JavaScript
//.firstElementChild
//.lastElementChild
//.nextElementSibling
//.previousElementSibling
//.parentElement
//.children

//firstElementChild
// const element = document.getElementById("fruits");
// const firstChild = element.firstElementChild;
// firstChild.style.backgroundColor = "yellow"


//lastElementChild
// const element = document.getElementById("fruits");
// const lastChild = element.lastElementChild;
// lastChild.style.backgroundColor = "yellow";

// const ulElements = document.querySelectorAll("ul");
// ulElements.forEach(ulElement => {
//     const lastChild = ulElement.lastElementChild;
//     lastChild.style.backgroundColor = "green";
// })


//nextElementSibling
// const element = document.getElementById("apple");
// const nextSibling = element.nextElementSibling;
// nextSibling.style.backgroundColor = "yellow";



//previousElementSibling
// const element = document.getElementById("orange");
// const nextSibling = element.previousElementSibling;
// nextSibling.style.backgroundColor = "yellow";


//parentElement
// const element = document.getElementById("carrots");
// const parent = element.parentElement;
// parent.style.backgroundColor = "yellow";


//children
// const element = document.getElementById("fruits");
// const children = element.children;
// Array.from(children).forEach(child => {
//     child.style.backgroundColor = "yellow";
// })

// children[1].style.backgroundColor = "yellow"






//Add & change HTML

//Example 1
//Step 1: Create the element
// const newH1 = document.createElement("h1");

//Step 2: Add attributes/properties
// newH1.textContent = "I like pizza";
// newH1.style.color = "Red";
// newH1.style.textAlign = "center";

//Step 3: Append element to dom
// document.body.append(newH1); //=> insert to the last child
// document.body.prepend(newH1); //=> insert to the first child
// document.getElementById("box1").append(newH1); // insert to the box1(the last child)


//insert before something
// const box2 = document.getElementById("box2");
//formula:((
//document.body.insertBefore(newElement, currentElement);
// document.body.insertBefore(newH1, box2);



//Dont want to depend on id
// const boxes = document.querySelectorAll(".box");
// document.body.insertBefore(newH1, boxes[1]);


//Step4: Remove HTML element
// document.body.removeChild(newH1); //If newH1 is the direct child of body
// document.getElementById("box1").removeChild(newH1); //new1 is the direct child of box1;



//Example 2
//Step 1: Create the element
// const newListItem = document.createElement("li");

//Step 2: Add attributes/properties
// newListItem.textContent = "coconut";
// newListItem.id = "coconut";
// newListItem.style.fontWeight = "bold";
// newListItem.style.backgroundColor = "green";

//Step 3: Append element to dom
// document.getElementById("fruits").append(newListItem);

//insert before something
// const orange = document.getElementById("orange");
//formula:((
//document.body.insertBefore(newElement, currentElement);
// document.getElementById("fruits").insertBefore(newListItem, banana);



//Dont want to depend on id
// const listItems = document.querySelectorAll("#fruits li");
// document.getElementById("fruits").insertBefore(newListItem, listItems[2]);


//Step4: Remove HTML element
// document.body.removeChild(newH1); //If newH1 is the direct child of body
// document.getElementById("fruits").removeChild(newListItem); //new1 is the direct child of box1;







//MouseEvent = listen for specific events to create interactive web pages
//             event: click, mouseover, mouseout
//             .addEventListener(event, callback);

// const myBox = document.getElementById("myBox");
// const myButton = document.getElementById("myButton");
// myBox.addEventListener("click", function changeColor(event) {
//     event.target.style.backgroundColor = "red";
//     event.target.textContent = "OUCH";
// });


// myBox.addEventListener("mouseover", event => {
//     event.target.style.backgroundColor = "yellow";
//     event.target.textContent = "Don't do that";
// })


// myBox.addEventListener("mouseout", event => {
//     event.target.style.backgroundColor = "pink";
//     event.target.textContent = "Pink";
// })


// myButton.addEventListener("click", function changeColor(event) {
//     event.target.style.backgroundColor = "red";
//     event.target.textContent = "OUCH";
// });


// myButton.addEventListener("mouseover", event => {
//     event.target.style.backgroundColor = "yellow";
//     event.target.textContent = "Don't do that";
// })


// myButton.addEventListener("mouseout", event => {
//     event.target.style.backgroundColor = "pink";
//     event.target.textContent = "Pink";
// })





//KeyEvent = Listen to specifc events to create interactive web pages
//           events: keydown, keyup
//           document.addEventListener(event, callback);


// document.addEventListener("keydown", event => {
//      console.log(event.key)
// })

// document.addEventListener("keyup", event => {
//      console.log(event.key)
// })





//NodeList = Static collection of HTML elements by (id, class, element)
//           can be created by using querySelectorAll()
//           similar to an array, but no (map, filter, reduce) forEach
//           NodeList won't update to automatically reflect changes


// let buttons = document.querySelectorAll(".myButtons");

//Add html/css properties

// buttons.forEach(button => {
//      button.style.backgroundColor = "green";
//      //Also change other properties
// })


// buttons.forEach(button => {
//      button.addEventListener("click", event => {
//           event.target.style.backgroundColor = "pink";
//      })
// })


// buttons.forEach(button => {
//      button.addEventListener("mouseover", event => {
//           event.target.style.backgroundColor = "lightgreen";
//      })
// })

// buttons.forEach(button => {
//      button.addEventListener("mouseout", event => {
//           event.target.style.backgroundColor = "blue";
//      })
// })





//Add an element
// const newButton = document.createElement("button"); //step1

// newButton.textContent = "Button5"; //step2

// newButton.classList = "myButtons";

// document.body.appendChild(newButton); //step3

// buttons = document.querySelectorAll(".myButtons");
// console.log(buttons);



//Remove an element

// buttons.forEach(button => {
//      button.addEventListener("click", event => {
//           event.target.remove();
//           buttons = document.querySelectorAll(".myButtons");
//      })
// })









//classList = Element property in JavaScript used to interact with
//            an element's list of classes (CSS class)
//            Allow you to make reusable classes for many elements
//            across your webpage

//add()
//remove()
//toggle(remove if present, add if not)
//replace(oldClass, newClass)
//contains()


// const myButton = document.getElementById("myButton");

//add css to the code
// myButton.classList.add("enabled");

//remove css from the code
// myButton.classList.remove("enabled");


// myButton.classList.add("hover");

// myButton.addEventListener("mouseover", event => {
//      event.target.classList.add("hover");
// })

// myButton.addEventListener("mouseout", event => {
//      event.target.classList.remove("hover");
// })


//toggle is the total of add and remove
// myButton.addEventListener("mouseover", event => {
//      event.target.classList.toggle("hover");
// })

// myButton.addEventListener("mouseout", event => {
//      event.target.classList.toggle("hover");
// })


//replace(old, new);
// myButton.classList.add("enabled");

// myButton.addEventListener("click", event => {

//      if(event.target.classList.contains("disabled")) {
//           event.target.textContent = "angry";
//      } else {
//           event.target.classList.replace("enabled", "disabled");
//      }
// })


// const myH1 = document.getElementById("myH1");
// myH1.classList.add("enabled");

// myH1.addEventListener("click", event => {

//      if(event.target.classList.contains("disabled")) {
//           event.target.textContent = "angry";
//      } else {
//           event.target.classList.replace("enabled", "disabled");
//      }
// })


// let buttons = document.querySelectorAll(".myButtons");
// buttons.forEach(button => {
//      button.classList.add("enabled");
// })

// buttons.forEach(button => {
//      button.addEventListener("mouseover", event => {
//           event.target.classList.toggle("hover");
//      })
// })

// buttons.forEach(button => {
//      button.addEventListener("mouseout", event => {
//           event.target.classList.toggle("hover");
//      })
// })

// buttons.forEach(button => {
//      button.addEventListener("click", event => {
//           if(event.target.classList.contains("disabled")) {
//                event.target.textContent = "angry";
//           } else {
//                event.target.classList.replace("enabled", "disabled");
//           }
//      })
// })








//Callback Hell = situation in javascript where callbacks
//                are nested within other callbacks to the degree
//                where the code is difficult to read
//                old pattern to handle asynchronous functions
//                use promises + async/await to avoid callback hell

// function task1(callback) {
//      setTimeout(() => {
//          console.log("Task 1 complete")
//      callback();
//      }, 2000)
// }

// function task2(callback) {
//      setTimeout(() => {
//      console.log("Task 2 complete")
//      callback();
//      }, 1000)
// }

// function task3(callback) {
//      setTimeout(() => {
//      console.log("Task 3 complete")
//      callback();
//      }, 4000)
// }

// function task4(callback) {
//      setTimeout(() => {
//      console.log("Task 4 complete")
//      callback();
//      }, 8000)
// }

// task1(() => {
//      task2(() => {
//           task3(() => {
//                task4(() => {
//                     console.log("All tasks complete");
//                })
//           })
//      })
// })








// Promise = An object that manages asynchronous operations
//           wrap a promise object around {asynchornous code}
//          " I promise to return a value"
//          PENDING -> RESOLVED OR REJECTED
//          new Promise((resolve, reject) => {asynchronous code})

//Do these chores in order

//1. Walk the dog
//2. Clean the kitchen
//3. Take out the trash

// function walkDog(callback) {
//     setTimeout(() => {
//         console.log("You walked the dog");
//         callback();
//     }, 1500);
// }


// function cleanKitchen(callback) {
//     setTimeout(() => {
//         console.log("You cleaned the kitchen")
//         callback();
//     }, 2500);
// }

// function takeOutTrash(callback) {
//     setTimeout(() => {
//         console.log("You take out the trash");
//         callback();
//     }, 500)
// }

// walkDog(() => {
//     cleanKitchen(() => {
//         takeOutTrash(() => {console.log("Completed all")})
//     })
// })


//We can use promise instead of callback

// function walkDog() {

//     return new Promise((resolve, reject) => {

//         setTimeout(() => {
//             const dogwalked = true;

//             if(dogwalked) {
//                 resolve("You walked the dog");
//             } else {
//                 reject("You didn't walk the dog")
//             }
//         }, 1500);
//     })
// }


// function cleanKitchen() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const kitchenCleaned = true;

//             if(kitchenCleaned) {
//                 resolve("You cleaned the kitchen")
//             } else {
//                 reject("You didn't clean the kitchen")
//             }
//         }, 2500);
//     })
// }

// function takeOutTrash() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const trashTaken = true;

//             if(trashTaken) {
//                 resolve("You take out the trash");
//             } else {
//                 reject("You didn't take out the trash")
//             }
//         }, 500)
//     })
// }

// walkDog().then(value => {console.log(value); return cleanKitchen()})
//          .then(value  => {console.log(value); return takeOutTrash()})
//          .then(value => {console.log(value); console.log("You finished all the chores")})
//          .catch(error => console.error(error))







//Async/ Await = Async = makes a function return a promise
//               Await = makes an async function wait for a promise

//               Allows you write asynchronous code in a synchronous manner
//               Async doesn't have resolve or reject parameters
//               Everything after await is placed in an event queue



// function walkDog() {

//     return new Promise((resolve, reject) => {

//         setTimeout(() => {
//             const dogwalked = true;

//             if(dogwalked) {
//                 resolve("You walked the dog");
//             } else {
//                 reject("You didn't walk the dog")
//             }
//         }, 1500);
//     })
// }


// function cleanKitchen() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const kitchenCleaned = true;

//             if(kitchenCleaned) {
//                 resolve("You cleaned the kitchen")
//             } else {
//                 reject("You didn't clean the kitchen")
//             }
//         }, 2500);
//     })
// }

// function takeOutTrash() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const trashTaken = true;

//             if(trashTaken) {
//                 resolve("You take out the trash");
//             } else {
//                 reject("You didn't take out the trash")
//             }
//         }, 500)
//     })
// }


// async function doChores() {
//     const walkDogResult = await walkDog();
//     console.log(walkDogResult);

//     const cleanKitchenResult = await cleanKitchen();
//     console.log(cleanKitchenResult);

//     const takeOutTrashResult = await takeOutTrash();
//     console.log(takeOutTrashResult);
// }

// doChores();




//JSON = (JavaScript Object Notation) data-interchange format
//       used for exchanging data between a server and a web application
//       JSON files {key: value} OR {value1, value2, value3}


//      JSON.stringify() = converts a JS object/an array to a JSON string
//      JSON.parse() = converts a JSON string to a JS object


// const names = ["Spongebob", "James", "Jones"]

// const jsonString = JSON.stringify(names);

// console.log(jsonString);


// const person = {
//     "name": "Songe",
//     "age": 30,
//     "isEmployed": true
//     }

// const jsonString = JSON.stringify(person);

// console.log(jsonString);



//Use JSON.parse()
// const jsonNames = `["Spongebob", "James", "Jones"]`
// const jsonPerson = `{
//     "name": "Songe",
//     "age": 30,
//     "isEmployed": true
//     }`
// const jsonPeople = `[
//     {
//     "name": "Songe",
//     "age": 30,
//     "isEmployed": true

// },
// {
//     "name": "Patrick",
//     "age": 34,
//     "isEmployed": false

// },
// {
//     "name": "Squidward",
//     "age": 50,
//     "isEmployed": true

// },
// {
//     "name": "Sandy",
//     "age": 24,
//     "isEmployed": false

// }
// ]`

// const parsedData = JSON.parse(jsonNames);

// console.log(parsedData);




//Use fetch()


// fetch("person.json")
//fetch return a promise
// .then(response => response.json())
// .then(value => console.log(value))



//fetch name
// fetch("person.json")
//     .then(response => response.json())
//     .then(values => values.forEach(value => {
//         console.log(value.age);
//     }))
//     .catch(error => console.log(error));






//fetch = Function used for making HTTP requests to fetch resources
//        (JSON style data, images, files)
//        Simplifies asynchronous data fetching in JavaScript and used for interacting with APIs to retrieve and send data asynchronously over the web
//        fetch(url, {options})
//options: method(GET, POST, PUT, DELETE)



// fetch("https://pokeapi.co/api/v2/pokemon/ditto")
//     .then(response => {
//         if(!response.ok) {
//             throw new Error("Could not fetch resource")
//         }
//         return response.json();
//     })
//     .then(data => console.log(data))
//     .catch(error => console.error(error));


// async function fetchData() {
//     try {

//         const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
//         const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

//         if(!response.ok) {
//             throw new Error("Could not fetch data");
//         }

//         const data = await response.json();

//         const pokemonSprite = data.sprites.front_default;

//         const imgElement = document.getElementById("pokemonSprite");

//         imgElement.src = pokemonSprite;
//         imgElement.style.display = "block";
//     } catch (error) {
//         console.error(error)
//     }
// }

// window.fetchData = fetchData; // Attach to window object to make it accessible globally for the onclick handler

// fetchData();