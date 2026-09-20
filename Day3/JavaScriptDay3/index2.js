//Bai 1
// let name = "Minh The";
// let age = 21;
// let gpa = 3.2;

// console.log(`Name: ${name}`);
// console.log(`Age: ${age}`);
// console.log(`GPA: ${gpa}`);


//Bai 2
// document.getElementById("submit").onclick = function() {
//     let currentAge = document.getElementById("currentAgeBox").value;
//     let newCurrentAge = Number(currentAge);
//     let nextAge = newCurrentAge + 1;
//     document.getElementById("result").textContent = `Your age next year will be ${nextAge}`;
// }


//Bai 3
// let number = window.prompt("Nhap so chan le: ")

// function checkEvenOrOdd(number) {
//     if (number % 2 == 0) {
//         document.getElementById("result").textContent = `${number} is even`;
//     } else {
//         document.getElementById("result").textContent = `${number} is odd`;
//     }
// }

// checkEvenOrOdd(number);


//Bai 4
// let isMember = document.getElementById("member");

// document.getElementById("submit").onclick = () => {
//     if(isMember.checked) {
//         document.getElementById("result").textContent = "You are a member";
//     } else {
//         document.getElementById("result").textContent = "You are not a member";
//     }
// }


//Bai 5
// let visa = document.getElementById("visa");
// let mastercard = document.getElementById("mastercard");
// let paypal = document.getElementById("paypal");

// document.getElementById("submit").onclick = () => {
//     if (visa.checked) {
//         window.alert(`Visa duoc chon`);
//     } else if (mastercard.checked) {
//         window.alert('MasterCard duoc chon');
//     } else {
//         window.alert('Paypal duoc chon');
//     }
// }



//Bai 6
// let radius = window.prompt("Nhap ban kinh: ");
// 6
// radius = Number(radius);

// circumfence = Math.PI * Math.pow(radius, 2);

// window.alert(`Dien tich hinh tron la: ${circumfence}`)


//Skip bai 7


//Bai 8
// let username = window.prompt("Nhap username: ")
// console.log(username.length);
// console.log(username.toUpperCase())
// console.log(username.toLowerCase())



//Bai 9
// let email = window.prompt("Nhap email: ")

// if(email.endsWith("@gmail.com")) {
//     console.log("Email hop le");
// } else {
//     console.log("Invalid email");
// }



//Bai 10
// let fruits = ["apple", "banana", "sunger", "orange"]

// //Add an element to the last
// fruits.push("grape");

// //Delete the last element
// fruits.pop();

// fruits.sort();

// console.log(fruits);


//Bai 11
// let fruits = ["apple", "banana", "orange"]

// let foundFruit = window.prompt("Nhap qua can lay vi tri: ");

// for(let i = 0; i < fruits.length; i++) {
//     if(fruits[i] == foundFruit) {
//         console.log(i);
//     } else {
//         console.log("Khong tin thay vi tri");
//     }
// }



//Bai 12
// function add(a, b) {
//     return a + b;
// }

// function subtract(a, b) {
//     return a - b;
// }

// function multiply(a, b) {
//     return a * b;
// }

// function divide(a, b) {
//     if (b == 0) return "Khong tinh duoc";
//     else return a / b
// }

// console.log(add(5, 3));



//Bai 13
// function sum(...numbers) {
//     let total = 0;
//     for (let i = 0; i < numbers.length; i++) {
//         total += numbers[i];
//     }
//     return total;
// }

// console.log(sum(1, 2, 3, 4, 5));


//Bai 14
// const numbers = [1, 2, 3, 4, 5];

// //            array.forEach(callback)
// //            element, index, array are provided
// //            element = current value, index, array
// function result(element, index, array) {
//     array[index] = element * 2;
// }

// numbers.forEach(result);

// console.log(numbers);


//Bai 15
// const numbers = [1, 2, 3, 4, 5];

// numbers.map(function(element, index, array) {
//     array[index] = Math.pow(element, 2);
// });

// console.log(numbers);


//Bai 16
// const numbers = [1, 2, 3, 4, 5];

// const result = numbers.filter(function(element) {
//     return element > 3;
// });

// console.log(result);


//Bai 17
// const numbers = [1, 2, 3, 4, 5];

// const result = numbers.reduce(function(accumulator, element) {
//     return accumulator + element;
// })

// console.log(result);


//Bai 18
// const student = {
//     name: "Minh",
//     age: 21,
//     gpa: 3.5
// }

// console.log(student.name);
// console.log(student.age);
// console.log(student.gpa);


//Bai 19
// const student = {
//     name: "Minh",
//     age: 21,
//     gpa: 3.5,
//     introduction: function introduce() {
//         console.log(`Hello, my name is ${this.name}`);
//     }
// }

// console.log(student.introduction());


//Bai 20
// function Student(name, age, gpa) {
//     this.name = name;
//     this.age = age;
//     this.gpa = gpa;
// }

// const student1 = new Student("Nguyen The", 21, 8.5);
// const student2 = new Student("Nguyen Thai", 20, 9.5);
// const student3 = new Student("Nguyen Thuan", 19, 7.5);

// console.log(student1);
// console.log(student2);
// console.log(student3);



//Bai 21
// class Animal {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     eat() {

//     }

//     sleep() {

//     }
// }


//Bai 22
// class Animal {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     eat() {
//         console.log(`${this.name} is eating`)
//     }

//     sleep() {
//         console.log(`${this.name} is eating`)
//     }
// }

// class Dog extends Animal {
//      constructor(name, age) {
//      super(name, age);
// }
    
//     bark() {
//         console.log(`${this.name} is barking`)
//     }

// }


// const dog = new Dog("Becky", 21);
// dog.eat();
// dog.bark();


//Bai 23
// class Animal {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     eat() {
//         console.log(`${this.name} is eating`)
//     }

//     sleep() {
//         console.log(`${this.name} is eating`)
//     }
// }

// class Dog extends Animal {
//     constructor(name, age, speed) {
//         super(name, age);
//         this.speed = speed;
//     }
    
//     bark() {
//         console.log(`${this.name} is barking`)
//     }

//     move() {
//         console.log(`${this.name} moves with the speed of ${this.speed} km/h`)
//     }

// }

// class Cat extends Animal {
//     constructor(name, age, speed) {
//         super(name, age);
//         this.speed = speed;
//     }

//     move() {
//         console.log(`${this.name} moves with the speed of ${this.speed} km/h`)
//     }

// }


// class Rabbit extends Animal {
//     constructor(name, age, speed) {
//         super(name, age);
//         this.speed = speed;
//     }

//     move() {
//         console.log(`${this.name} moves with the speed of ${this.speed} km/h`)
//     }

// }


















