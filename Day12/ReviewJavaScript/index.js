//Bai 1

// let firstNumber = document.getElementById("firstNumber");
// let secondNumber = document.getElementById("secondNumber");

// let plus = document.getElementById("plus");
// let subtract = document.getElementById("subtract");
// let multiply = document.getElementById("multiply");
// let divide = document.getElementById("divide");

// let resultBtn = document.getElementById("result");
// let answer = document.getElementById("answer");


// let operation = "";

// plus.onclick = function() {
//     operation = "+";
// }

// subtract.onclick = function() {
//     operation = "-";
// }

// multiply.onclick = function() {
//     operation = "*";
// }

// divide.onclick = function() {
//     operation = "/";
// }


// resultBtn.onclick = function() {
//     let value1 = Number(firstNumber.value);
//     let value2 = Number(secondNumber.value);
//     let result;

//     switch(operation) {
//         case "+":
//             result = value1 + value2;
//             answer.textContent = `Kết quả là ${result}`
//             break;
        
//         case "-":
//             result = value1 - value2;
//             answer.textContent = `Kết quả là ${result}`
//             break;

//         case "*":
//             result = value1 * value2;
//             answer.textContent = `Kết quả là ${result}`
//             break;
        
//         case "/":
//             if (value2 === 0) {
//                 window.alert("Khong the chia cho khong")
//                 return;
//             }
//             result = value1/value2;
//             answer.textContent = `Kết quả là ${result}`
//             break;
        
//         default:
//             answer.textContent = "Vui lòng chọn phép tính";
//             break;
//     }

// }



//Bai 2
// let canh1 = window.prompt("Nhap canh thu nhat: ")
// let canh2 = window.prompt("Nhap canh thu hai: ")
// let canh3 = window.prompt("Nhap canh thu ba");

// let c1 = Number(canh1);
// let c2 = Number(canh2);3
// let c3 = Number(canh3);

// if(c1 + c2 > c3) {
//     if(c1 === c2 && c2 === c3 && c1 === c3) {
//         window.alert("Đây là tam giác đều");
//     } else if(c1 === c2) {
//         window.alert("Đây là tam giác cân")
//     } else if (Math.pow(c1, 2) + Math.pow(c2, 2) === Math.pow(c3, 2)) {
//         window.alert("Đây là tam giác vuông");
//     } else {
//         window.alert("Đây là tam giác thường");
//     }
// } else {
//     window.alert("Đây không phải là tam giác");
// }



//Bai 3
// for(let i = 1; i <= 100; i++) {
//     if(i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if(i % 3 === 0) {
//         console.log("Fizz");
//     } else if(i % 5 === 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }



//Bai 4
// let students = ["Trung", "Thanh", "Hau"];

// function addStudent(students) {
//     let addName = window.prompt("Nhap ten can them: ");
//     students.push(addName);
//     displayAll(students);
// }

// function removeStudent(students) {
//     let removeName = window.prompt("Nhap ten can xoa: ");
//     students.pop(removeName);
//     displayAll(students);
// }

// function findStudent(students) {
//     let isFound = false;
//     let foundStudent = window.prompt("Nhap ten sinh vien can tim: ");
//     for(let i in students) {
//         if(students[i] === foundStudent) {
//             console.log(`Vị trí của ${name} là: ${i}`);
//             isFound = true;
//         }
//     }

//     if(isFound === false) {
//         console.log("Không tìm thấy sinh viên");
//     }
// }

// function displayAll(students) {
//     for(let i in students) {
//         console.log(students[i]);
//     }
// }

// addStudent(students);


// -----------------------------------------
// Bài tập: Fetch dữ liệu JSON xuất ra HTML
// -----------------------------------------

// Hàm fetch data từ file person.json
function fetchPersonData() {
    fetch('./person.json')
        .then(response => {
            if (!response.ok) {
                throw new Error("Lỗi không thể tải file JSON: " + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            displayPersonList(data);
        })
        .catch(error => {
            console.error("Fetch lỗi: ", error);
            document.getElementById('person-list').innerHTML = `<p style="color: red;">Không thể tải dữ liệu: ${error.message}</p>`;
        });
}

// Hàm hiển thị dữ liệu ra HTML
function displayPersonList(persons) {
    const personTableBody = document.getElementById('person-table-body');
    const template = document.getElementById('row-template');
    
    persons.forEach(person => {
        let status = person.isEmployed ? "Đang làm việc" : "Thất nghiệp";
        
        // Clone (nhân bản) đoạn code HTML đã thiết kế sẵn trong thẻ template
        const clone = template.content.cloneNode(true);
        
        // Đổ dữ liệu vào các class tương ứng
        clone.querySelector('.col-name').textContent = person.name;
        clone.querySelector('.col-age').textContent = person.age;
        clone.querySelector('.col-status').textContent = status;
        
        // Thêm dòng mới này vào tbody
        personTableBody.appendChild(clone);
    });
}

// Gọi hàm fetch khi file js được tải
fetchPersonData();


// removeStudent(students);


// findStudent(students);



//Bai 5
// let scores = [45, 82, 91, 67]

// let filteredScores = scores.filter(x => x >= 60);
// console.log(filteredScores);

// let mappedScores = scores.map(x => x * 1.1);
// console.log(mappedScores);

// let reducedScores = scores.reduce((previousValue, currentValue) => previousValue + currentValue);
// console.log(reducedScores);


//Bai 6
// function analyzedText(text) {
//     let wordsArray = text.split(" ");
//     console.log("So tu trong doan: " + wordsArray.length);

//     //Tach ky tu //Hoac co the dung [...text]
//     let count = 0;
//     let charArray = Array.from(text);
//     for(let i = 0; i < charArray.length; i++) {
//         if(charArray[i] === " ") {
//             continue;
//         } else {
//             count++;
//         }
//     }
//     console.log("So luong ky tu: " + count);


//     let maxLengthWord = wordsArray[0];
//     for(let i = 0; i < wordsArray.length; i++) {
//         if (wordsArray[i].length > maxLengthWord.length) {
//             maxLengthWord = wordsArray[i];
//         }
//     }

//     console.log("Từ dài nhất là: " + maxLengthWord);
// }

// analyzedText("Hello ca nhadssdsd nha")



//Bai 7
class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }

    deposit(amount) {

    }

    withdraw(amount) {
        if(amount > balance) {
            console.log(`${amount} vượt quá số dư hiện có`);
        }
    }

    get getBalance() {
        return this.balance;
    }
}

class SavingsAccount extends BankAccount {
    constructor(owner, balance, interestRate) {
        super(owner, balance);
        this.interestRate = interestRate;
    }

    applyInterest() {

    }
}
