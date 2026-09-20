const {
    Document,
    Packer,
    Paragraph,
    TextRun,
    Table,
    TableRow,
    TableCell,
    BorderStyle,
    ShadingType,
    HeadingLevel,
    AlignmentType,
    PageBreak,
    WidthType
} = require("docx");
const fs = require("fs");

// Helper to create Heading 1
const makeHeading1 = (text) => new Paragraph({
    text: text,
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 240, after: 120 },
    keepNext: true,
});

// Helper to create Heading 2
const makeHeading2 = (text) => new Paragraph({
    text: text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 180, after: 80 },
    keepNext: true,
});

// Helper for standard body paragraph
const makeBodyText = (text) => new Paragraph({
    children: [
        new TextRun({
            text: text,
            font: "Segoe UI",
            size: 22, // 11pt
            color: "333333"
        })
    ],
    spacing: { before: 80, after: 80, line: 276 } // 1.15 line spacing
});

// Helper to create code blocks (a single-cell table with shading and custom borders)
const makeCodeBlock = (codeString) => {
    const lines = codeString.split("\n");
    const paragraphs = lines.map(line => new Paragraph({
        children: [
            new TextRun({
                text: line,
                font: "Consolas",
                size: 19, // 9.5pt
                color: "002B36"
            })
        ],
        spacing: { before: 0, after: 0, line: 240 }
    }));

    return new Table({
        width: {
            size: 9000,
            type: WidthType.DXA
        },
        rows: [
            new TableRow({
                children: [
                    new TableCell({
                        children: paragraphs,
                        shading: {
                            fill: "F5F5F5",
                            type: ShadingType.CLEAR
                        },
                        borders: {
                            top: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" },
                            bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" },
                            left: { style: BorderStyle.SINGLE, size: 16, color: "1F4E79" }, // Thick navy accent line on left
                            right: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" }
                        },
                        margins: {
                            top: 140,
                            bottom: 140,
                            left: 200,
                            right: 200
                        }
                    })
                ]
            })
        ],
        spacing: { before: 120, after: 120 }
    });
};

// Helper to create alert callout boxes
const makeCallout = (titleText, bodyText, type = "info") => {
    const borderColor = type === "warning" ? "D97706" : "1F4E79"; // Amber vs Navy
    const fillColor = type === "warning" ? "FFFBEB" : "F0F7FF"; // Light amber vs Light blue
    
    return new Table({
        width: {
            size: 9000,
            type: WidthType.DXA
        },
        rows: [
            new TableRow({
                children: [
                    new TableCell({
                        children: [
                            new Paragraph({
                                children: [
                                    new TextRun({
                                        text: "📌 " + titleText + ": ",
                                        bold: true,
                                        font: "Segoe UI",
                                        size: 21,
                                        color: borderColor
                                    }),
                                    new TextRun({
                                        text: bodyText,
                                        font: "Segoe UI",
                                        size: 20, // 10pt
                                        color: "333333",
                                        italics: true
                                    })
                                ],
                                spacing: { before: 0, after: 0, line: 240 }
                            })
                        ],
                        shading: {
                            fill: fillColor,
                            type: ShadingType.CLEAR
                        },
                        borders: {
                            top: { style: BorderStyle.NONE },
                            bottom: { style: BorderStyle.NONE },
                            left: { style: BorderStyle.SINGLE, size: 24, color: borderColor },
                            right: { style: BorderStyle.NONE }
                        },
                        margins: {
                            top: 100,
                            bottom: 100,
                            left: 150,
                            right: 150
                        }
                    })
                ]
            })
        ],
        spacing: { before: 120, after: 120 }
    });
};

// Data representing all notes sections
const docSections = [];

// Add Title Cover Page elements
docSections.push(new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 2000, after: 120 },
    children: [
        new TextRun({
            text: "CẨM NANG HỆ THỐNG KIẾN THỨC JAVASCRIPT",
            bold: true,
            font: "Segoe UI",
            size: 44, // 22pt
            color: "1F4E79"
        })
    ]
}));

docSections.push(new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 1600 },
    children: [
        new TextRun({
            text: "Hệ thống hóa học phần ôn tập, ghi nhớ lý thuyết & ví dụ thực hành chi tiết",
            italics: true,
            font: "Segoe UI",
            size: 24, // 12pt
            color: "595959"
        })
    ]
}));

docSections.push(new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 240, after: 200 },
    children: [
        new TextRun({
            text: "Học viên thực hiện: Nguyễn Minh Thế",
            bold: true,
            font: "Segoe UI",
            size: 24,
            color: "333333"
        }),
        new TextRun({
            text: "\nLớp học: Java Fresher Review - Day 9",
            font: "Segoe UI",
            size: 22,
            color: "555555"
        }),
        new TextRun({
            text: "\nNgày biên soạn: " + new Date().toLocaleDateString('vi-VN'),
            font: "Segoe UI",
            size: 22,
            color: "555555"
        })
    ]
}));

docSections.push(new Paragraph({ children: [new PageBreak()] }));

const sectionsData = [
    {
        title: "PHẦN 1: NỀN TẢNG JAVASCRIPT CƠ BẢN",
        isMain: true
    },
    {
        title: "1. Xuất Dữ Liệu & Tương Tác Sơ Khởi (Output Elements)",
        desc: "Để hiển thị thông tin khi phát triển ứng dụng JavaScript, ta có thể ghi log ra màn hình console (phục vụ mục đích gỡ lỗi) hoặc gọi hộp thoại cảnh báo của hệ thống trình duyệt để chặn hành động của người dùng cho tới khi xác nhận. Ngoài ra, ta có thể tác động trực tiếp lên nội dung tĩnh của một thẻ tag HTML bằng thuộc tính textContent thông qua bộ chọn ID.",
        callout: {
            title: "Ưu điểm của textContent",
            desc: "textContent chỉ gán hoặc lấy văn bản thô (plain text). Nó tự động mã hóa các thực thể HTML nên cực kỳ an toàn trước các nguy cơ tấn công Script Injection (XSS) hơn là sử dụng innerHTML.",
            type: "info"
        },
        code: `// 1. Ghi log ra Developer Tool Console
console.log("Hello code!");

// 2. Bật cửa sổ Popup Alert
window.alert("This is an alert");

// 3. Thay đổi nội dung hiển thị trong div qua ID
document.getElementById('myH1').textContent = "Hello JavaScript";`
    },
    {
        title: "2. Khai Báo Biến, Hằng Số & Kiểu Dữ Liệu Cơ Bản",
        desc: "JavaScript hỗ trợ khai báo biến linh hoạt bằng từ khóa let (biến có khả năng gán lại giá trị) hoặc sử dụng hằng số const (bảo vệ giá trị không đổi). JavaScript là ngôn ngữ dynamically typed - kiểu dữ liệu gắn với trị số thực tại của nó và có thể tự đổi. Có 3 kiểu cơ bản là: Number, String (Chuỗi), và Boolean (Logic). Kiểm tra kiểu dữ liệu dùng typeof.",
        callout: {
            title: "Sự nguy hiểm khi gán lại hằng số",
            desc: "Nếu cố ý gán lại giá trị mới cho một biến khai báo dạng const, trình biên dịch sẽ quăng ra lỗi nghiêm trọng TypeError và lập tức dừng chương trình.",
            type: "warning"
        },
        code: `// Khai báo biến động let
let gpa = 3.2;

// Khai báo hằng số const
const PI = 3.14159;

// Khai báo kiểu Boolean
let isOnline = true;

console.log(typeof gpa);      // Trả về: "number"
console.log(typeof isOnline); // Trả về: "boolean"`
    },
    {
        title: "3. Nhận Dữ Liệu Người Dùng & Chuyển Đổi Kiểu (Type Conversion)",
        desc: "Ta có thể lấy input qua hộp thoại window.prompt() hoặc lấy giá trị thuộc tính .value của các thẻ input khi click chuột. Dữ liệu nhận từ prompt hay input textbox luôn là kiểu String. Do đó, nếu thực hiện tính toán số học (ví dụ phép cộng), ta bắt buộc phải chủ động ép kiểu sang kiểu Số bằng hàm Number() hoặc parseInt().",
        callout: {
            title: "Lỗi kết nối chuỗi kinh điển",
            desc: "Nếu bạn lấy giá trị tuổi '25' từ ô nhập và thực hiện phép cộng age + 1, chương trình sẽ cho ra kết quả chuỗi ghép '251' thay vì 26 nếu không bổ sung ép kiểu Number().",
            type: "warning"
        },
        code: `// Nhận từ prompt
let age = window.prompt("How old are you?"); 
age = Number(age); // Ép kiểu sang số
age = age + 1;     // Phép cộng số học hoạt động đúng

// Nhận từ DOM Input
document.getElementById("mySubmit").onclick = function() {
    let radius = document.getElementById("myText").value;
    radius = Number(radius);
    let circumfence = 2 * Math.PI * radius;
    document.getElementById("myResult").textContent = circumfence;
}`
    },
    {
        title: "4. Đối Tượng Toán Học Math và Ứng Dụng Hình Học",
        desc: "Đối tượng Math tích hợp sẵn trong JS cung cấp tập hợp các hằng số toán học (như Math.PI) và hàm tiện ích xử lý số học tuyệt vời: làm tròn số theo ý muốn, tính lũy thừa, lấy căn bậc hai, v.v.",
        callout: {
            title: "Phân biệt các hàm làm tròn",
            desc: "Math.round() làm tròn đến số gần nhất; Math.floor() luôn ép dưới (nhỏ hơn); Math.ceil() luôn ép trên (lớn hơn) và Math.trunc() chỉ cắt bỏ phần thập phân.",
            type: "info"
        },
        code: `let x = 2.85;

console.log(Math.round(x)); // Kết quả: 3 (Làm tròn thông thường)
console.log(Math.floor(x)); // Kết quả: 2 (Làm tròn xuống)
console.log(Math.ceil(x));  // Kết quả: 3 (Làm tròn lên)
console.log(Math.trunc(x)); // Kết quả: 2 (Cắt bỏ thập phân)

// Tính chu vi hình tròn
let bankinh = 5;
let chuvi = 2 * Math.PI * bankinh;`
    },
    {
        title: "PHẦN 2: CẤU TRÚC RẼ NHÁNH, VÒNG LẶP & XỬ LÝ CHUỖI",
        isMain: true
    },
    {
        title: "5. Cấu Trúc Rẽ Nhánh & Kiểm Tra Trạng Thái Checkbox/Radio",
        desc: "Khối lệnh if, else if, else dùng phục vụ rẽ nhánh logic dựa trên tính đúng sai của biểu thức điều kiện. Để xác định trạng thái được chọn hay không của checkbox, radio button trong giao diện UI, ta kiểm tra và thu lấy giá trị thuộc tính .checked (trả về Boolean).",
        callout: {
            title: "Checked trong Radio Button",
            desc: "Nên cấu hình thuộc tính 'name' giống nhau cho các thẻ input type='radio' liên quan để trình duyệt nhóm chúng lại, đảm bảo người dùng chỉ chọn được duy nhất một nút tại một thời điểm.",
            type: "info"
        },
        code: `let visaBtn = document.getElementById("visaBtn");
let subBox = document.getElementById("myCheckBox");

document.getElementById("mySubmit").onclick = function() {
    if(subBox.checked) {
        console.log("Đã đăng ký!");
    } else {
        console.log("Chưa đăng ký.");
    }

    if(visaBtn.checked) {
        console.log("Thanh toán bằng thẻ Visa");
    }
}`
    },
    {
        title: "6. Toán Tử Ba Ngôi (Ternary) & Cấu Trúc Switch-Case",
        desc: "Toán toán tử ba ngôi (condition ? expr1 : expr2) là viết tắt tối giản của cấu trúc if-else để gán nhanh giá trị. Trong khi đó, switch-case giúp phân tách biểu thức nhiều điều kiện tĩnh kiểm soát thông thoáng, tránh lồng ghép if nhiều cấp. Phải có từ khóa break để ngắt case.",
        callout: {
            title: "Trôi case (Fall-through)",
            desc: "Nếu quên từ khóa break ở cuối mỗi case trong switch-case, JavaScript sẽ tiếp tục thực thi các case tiếp theo bất chấp điều kiện so sánh có khớp hay không.",
            type: "warning"
        },
        code: `// Toán tử ba ngôi
let score = 85;
let rank = score >= 80 ? "Giỏi" : "Khá";

// Switch-case
let day = 3;
switch(day) {
    case 2:
        console.log("Thứ hai");
        break;
    case 3:
        console.log("Thứ ba"); // Dòng này chạy
        break;
    default:
        console.log("Ngày khác");
}`
    },
    {
        title: "7. Các Xử Lý Chuỗi Chuyên Sâu & Cắt Chuỗi Slicing",
        desc: "Chuỗi là tập hợp ký tự bất biến mang nhiều phương thức xử lý cài sẵn đắc lực: charAt(), indexOf(), lastIndexOf(), trim(), toUpperCase(), toLowerCase(), startsWith(), endsWith(), replaceAll(), padStart(). Thao tác slice(start, end) được sử dụng để lấy một phần của chuỗi.",
        callout: {
            title: "Bất biến của Chuỗi",
            desc: "Mọi phương thức biến hóa chuỗi đều chỉ sinh ra chuỗi KHÁC và trả về, chuỗi nguyên bản ban đầu không hề bị thay đổi cấu trúc dữ liệu.",
            type: "info"
        },
        code: `let email = "   nguyenthe@gmail.com   ";
email = email.trim(); // Loại khoảng trắng đầu cuối

console.log(email.endsWith("@gmail.com")); // true
console.log(email.indexOf("@"));           // 8

// Trích xuất phần tên trước @
let username = email.slice(0, email.indexOf("@"));
console.log(username); // "nguyenthe"`
    },
    {
        title: "8. Toán Tử So Sánh Bằng Nghiêm Ngặt & Toán Tử Logic",
        desc: "Sự khác biệt giữa so sánh bình thường (==, !=) và so sánh nghiêm ngặt (===, !==) nằm ở việc kiểm tra kiểu dữ liệu. Phép so sánh thường tự ép kiểu trái về tương thích, còn so sánh nghiêm ngặt yêu cầu cả kiểu và trị số phải đồng nhất. Các toán tử logic && (VÀ), || (HOẶC), ! (PHỦ ĐỊNH) giúp kết nối nhiều biểu thức luận lý.",
        callout: {
            title: "Khuyên dùng tốt nhất",
            desc: "Hãy luôn sử dụng === và !== khi viết mã nguồn thực tế để triệt tiêu lỗi logic bất ngờ do cơ chế ngầm định tự động ép kiểu mang lại.",
            type: "info"
        },
        code: `let value = 5;
let stringValue = "5";

console.log(value == stringValue);  // true
console.log(value === stringValue); // false (khác biệt Number vs String)
console.log(value !== stringValue); // true

// Logic && và ||
if (value > 0 && typeof value === 'number') {
    console.log("Hợp lệ");
}`
    },
    {
        title: "9. Vòng Lặp Cơ Bản (While & For Loops)",
        desc: "Vòng lặp trong JavaScript thực hiện lặp lại một khối mã nguồn miễn là biểu thức điều kiện vẫn mang trạng thái đúng. Vòng lặp while ưu tiên khi chưa biết trước số vòng điều kiện lặp cụ thể. Vòng lặp for thiết kế bộ đếm rõ ràng phù hợp định số vòng kiểm soát cụ thể.",
        code: `// Vòng lặp while
let username = "";
while(username === "") {
    username = "The"; // Lặp cho đến khi thỏa mãn giá trị
}

// Vòng lặp for
for(let i = 0; i < 5; i++) {
    console.log(i); // Xuất 0 -> 4
}`
    },
    {
        title: "PHẦN 3: CẤU TRÚC DỮ LIỆU & LẬP TRÌNH HƯỚNG ĐỐI TƯỢNG (OOP)",
        isMain: true
    },
    {
        title: "10. Mảng (Arrays) & Các Thao Tác Biến Đổi",
        desc: "Mảng đại diện cho chuỗi dữ liệu sắp đặt theo chỉ số thứ tự. Thư viện mảng trong JavaScript chứa dồi dào hàm biến đổi cấu trúc: push() (thêm ở cuối), pop() (rút cuối), unshift() (thêm ở đầu), shift() (rút đầu), length, indexOf(), sort() (sắp xếp), reverse() (đảo ngược).",
        code: `let fruits = ["banana", "apple", "orange"];

fruits.push("grape");   // Thêm grape vào cuối
fruits.unshift("plum"); // Thêm plum vào đầu
fruits.sort();          // Sắp xếp mảng chữ cái
fruits.reverse();       // Đảo ngược mảng

console.log(fruits.indexOf("apple")); // Lấy chỉ số index`
    },
    {
        title: "11. Toán Tử Spread (...) & Rest Parameters (...)",
        desc: "Sự phân tách linh hoạt giữa việc xé lẻ mảng và gom mảng: Spread operator dùng để mở bung mảng, chuỗi ra các phần tử rời rạc (phù hợp trích xuất max/min, gộp mảng nhanh, shallow copy). Rest parameter dùng gom các giá trị đơn lập để chứa vào một mảng trong khai báo đối tham số của hàm.",
        callout: {
            title: "Tạo bản sao độc lập",
            desc: "Sử dụng let newArr = [...oldArr] giúp nhân bản mảng cũ độc lập. Sửa đổi trên newArr sẽ không hề ảnh hưởng hay ghi đè dữ liệu lên oldArr.",
            type: "info"
        },
        code: `// 1. Spread Operator
let nums = [1, 5, 3];
let max = Math.max(...nums); // Mở mảng thành danh sách tham số: Math.max(1,5,3)

let arr1 = [1, 2];
let arr2 = [3, 4];
let combined = [...arr1, ...arr2]; // Gộp mảng => [1, 2, 3, 4]

// 2. Rest Parameters (Gom tham số)
function testSum(...numbers) {
    return numbers.reduce((acc, n) => acc + n, 0); // numbers gom lại thành mảng [2, 4, 6]
}
console.log(testSum(2, 4, 6)); // Kết quả: 12`
    },
    {
        title: "12. Higher-Order Array Functions (forEach, map, filter, reduce)",
        desc: "Đây là các hàm duyệt mảng tối tân, tinh gọn mã nguồn, loại bỏ vòng lặp thông qua việc gọi callback liên tục trên từng phần tử của mảng.",
        callout: {
            title: "Đặc thù chức năng",
            desc: "forEach để duyệt hành động; map để biến đổi tạo mảng mới cùng độ dài; filter tạo mảng mới lọc phần tử thỏa điều kiện; reduce tính toán gộp dồn về 1 giá trị đơn.",
            type: "info"
        },
        code: `const numbers = [1, 2, 3, 4, 5];

// forEach: thực thi tác vụ lên mỗi phần tử
numbers.forEach(num => console.log(num));

// map: nhân đôi giá trị tạo mảng khác
const doubles = numbers.map(num => num * 2); // [2, 4, 6, 8, 10]

// filter: giữ lại phần tử chẵn
const evens = numbers.filter(num => num % 2 === 0); // [2, 4]

// reduce: tổng hợp tính tổng mảng
const sum = numbers.reduce((acc, val) => acc + val, 0); // 15`
    },
    {
        title: "13. Khái Niệm Object & Ngữ Cảnh Dùng 'this'",
        desc: "Khái niệm Object chứa bộ dữ liệu bao quanh các thuộc tính (key: value) và phương thức hoạt động. Từ khóa this đại diện cho ngữ cảnh thực thi trực tiếp chứa nó. Đặc biệt: this sẽ không tự tạo ngữ cảnh mới trong cấu trúc Arrow Function.",
        callout: {
            title: "Arrow Function và this",
            desc: "Tuyệt đối không sử dụng Arrow function khi định nghĩa phương thức trong Object mà có sử dụng từ khóa this, vì arrow function kế thừa 'this' từ lexcial scope bên ngoài của nó và gây lỗi undefined.",
            type: "warning"
        },
        code: `const student = {
    name: "Minh The",
    age: 21,
    introduce: function() {
        console.log(\`Xin chào, tôi là \${this.name}\`); // this trỏ đến student
    },
    introduceArrow: () => {
        console.log(\`Tôi là \${this.name}\`); // Lỗi! this.name trỏ ra global scope
    }
};
student.introduce();`
    },
    {
        title: "14. Lập Trình Hướng Đối Tượng (Constructor, Class, Super & Getter-Setter)",
        desc: "Để phát triển dự án quy mô lớn, ES6 cung cấp class tạo lập bản thiết kế đối tượng. Kế thừa (extends) hỗ trợ tái sử dụng các phương thức từ lớp cha, super dùng gọi hàm khởi sinh của lớp cha. Cặp Getter & Setter giúp đóng gói, kiểm soát dữ liệu đầu vào.",
        callout: {
            title: "Tránh Loop vô hạn trong Getter/Setter",
            desc: "Luôn đặt một dấu gạch dưới '_' trước tên thuộc tính đích thực (ví dụ this._width) bên trong get/set để tránh trùng với hàm get/set tạo nên vòng lặp gọi đệ quy vô hạn gây cạn kiệt bộ nhớ crash tab.",
            type: "warning"
        },
        code: `class Animal {
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(\`\${this.name} đang ăn...\`);
    }
}

class Dog extends Animal {
    constructor(name, speed) {
        super(name); // Gọi constructor của cha
        this.speed = speed;
    }
    move() {
        console.log(\`\${this.name} di chuyển với tốc độ \${this.speed} km/h\`);
    }
}

class User {
    set age(value) {
        if(value > 0) this._age = value;
        else console.error("Tuổi không hợp lệ");
    }
    get age() { return this._age; }
}

const dog = new Dog("Becky", 15);
dog.eat(); // Gọi phương thức kế thừa từ cha
dog.move();`
    },
    {
        title: "15. Phá Cấu Trúc Destructuring & Đối Tượng Lồng Nhau",
        desc: "Destructuring là cách lấy nhanh thuộc tính từ mảng `[]` hay đối tượng `{}` ra các biến riêng biệt gọn gàng. Đối tượng có thể lồng sâu thêm nhiều cấp con hoặc cấu thành mảng chứa đối tượng.",
        code: `// Phá cấu trúc Object
const member = { username: "Minh", level: 5, status: "Active" };
const { username, level, status } = member;

// Phá cấu trúc trong tham số hàm
function checkStatus({ username, status }) {
    console.log(\`User \${username} đang ở trạng thái \${status}\`);
}
checkStatus(member);

// Array of Objects & nested
const products = [
    { name: "laptop", price: 1000, spec: { ram: 16 } },
    { name: "phone", price: 500, spec: { ram: 8 } }
];
console.log(products[0].spec.ram); // 16`
    },
    {
        title: "PHẦN 4: JAVASCRIPT BẤT ĐỒNG BỘ, JSON VÀ XỬ LÝ LỖI",
        isMain: true
    },
    {
        title: "16. Khái Niệm Định Nghĩa Bao Đóng (Closures)",
        desc: "Closure hình thành khi một hàm con được định nghĩa bên trong lòng một hàm cha. Khi đó, hàm con ghi nhớ mọi bối cảnh biến của hàm cha ngay cả sau khi phạm vi chạy hàm cha hoàn thành và bị thu dọn. Ứng dụng triển khai biến riêng tư (private variables).",
        code: `function createCounter() {
    let count = 0; // Biến cục bộ an toàn, không rò rỉ ra ngoài
    return {
        increment() {
            count++;
            console.log(\`Lượt đếm: \${count}\`);
        },
        getCount() { return count; }
    }
}
const myCounter = createCounter();
myCounter.increment(); // 1
myCounter.increment(); // 2`
    },
    {
        title: "17. Lập Trình Bất Đồng Bộ (setTimeout, Callback Hell, Promises, Async/Await)",
        desc: "JavaScript bất đồng bộ giúp xử lý tải tiến trình tốn thời gian song song (I/O, API, timer) mà không ngắt luồng hiển thị giao diện UI chính. Từ các Callback lồng cực đoan, JS cải tiến qua Promise và chuyển vị tối tân nhất là Async/Await mang hình thức thực thi bất đồng bộ mà viết tuyến tính cực đẹp.",
        callout: {
            title: "Quản lý lỗi Async/Await",
            desc: "Luôn dùng khối try-catch bọc quanh các từ khóa await để chủ động bắt lỗi nếu Promise phản hồi thất bại (rejected), giảm nguy cơ đơ hệ thống ứng dụng.",
            type: "warning"
        },
        code: `// walkDog trả về một Promise để định lượng bất đồng bộ
function walkDog() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const ok = true;
            if(ok) resolve("Đã dắt chó đi dạo!");
            else reject("Chưa dắt chó đi.");
        }, 800);
    });
}

// Dùng Async / Await viết bất đồng bộ giống như đồng bộ
async function doChores() {
    try {
        const result = await walkDog();
        console.log(result); // In: "Đã dắt chó đi dạo!"
        console.log("Xong!");
    } catch(err) {
        console.error("Lỗi:", err);
    }
}
doChores();`
    },
    {
        title: "18. Cú Pháp Xử Lý JSON dữ liệu & ES6 Module",
        desc: "JSON (JavaScript Object Notation) là chuỗi dữ liệu định dạng trung gian tiêu chuẩn để giao tiếp client-server. stringify() chuyển JS Object -> JSON String để gửi đi; parse() dịch ngược lại JSON String -> JS Object. ES6 module cho phép đóng gói logic riêng rẽ xuất nhập khẩu linh hoạt (import/export).",
        code: `// JSON chuyển đổi
const myObj = { name: "The", age: 21 };
const stringifyData = JSON.stringify(myObj); // '{"name":"The","age":21}'
const parseData = JSON.parse(stringifyData); // Trở lại dạng JavaScript Object

// ES6 Modules (Ví dụ file mathUtil.js có export hằng số, hàm)
// export const PI = 3.14159;
// Ở file chính import: import { PI } from './mathUtil.js';`
    },
    {
        title: "19. Cấu Trúc Khối Bắt Lỗi (Error Handling)",
        desc: "Khi chương trình chạy gặp các sự cố không thể lường trước (lỗi kết nối, nhập sai định dạng), sử dụng try-catch-finally có thể cô lập lỗi. Khôi catch xử lý lỗi, block finally luôn thực thi để giải phóng tài nguyên. Sử dụng throw new Error() để phát động ném lỗi tùy chỉnh.",
        code: `try {
    let divisor = 0;
    if(divisor === 0) {
        throw new Error("Lỗi chia cho số 0"); // Tự phát lỗi
    }
    let res = 10 / divisor;
} catch (error) {
    console.error("Bắt được lỗi: " + error.message);
} finally {
    console.log("Tiến trình tính toán kết thúc");
}`
    },
    {
        title: "PHẦN 5: TƯƠNG TÁC THAO TÁC DOM & GIAO TIẾP MẠNG API",
        isMain: true
    },
    {
        title: "20. Chọn Lựa Phần Tử & Duyệt Cây DOM (Selectors & Navigation)",
        desc: "Chọn phần tử HTML trong JavaScript sử dụng: getElementById, querySelector (lấy 1) và getElementsByClassName, querySelectorAll (lấy nhiều). Thao tác dịch chuyển cây Node dùng: firstElementChild, lastElementChild, parentElement, nextElementSibling, v.v.",
        callout: {
            title: "NodeList vs HTMLCollection",
            desc: "querySelectorAll trả về một NodeList tĩnh (support hàm forEach tiện lợi duyệt phần tử), còn getElementsClassName trả về HTMLCollection động (cần ép sang Array bằng Array.from nếu muốn forEach).",
            type: "info"
        },
        code: `// Chọn thẻ
const menu = document.getElementById("fruits");
const items = document.querySelectorAll("#fruits li"); // Trả về NodeList

// Duyệt NodeList
items.forEach(li => li.style.color = "blue");

// Di chuyển
const firstLi = menu.firstElementChild; // Đầu danh sách
const siblingLi = firstLi.nextElementSibling; // Phần tử kế tiếp
const parent = firstLi.parentElement; // Lấy thẻ cha ul`
    },
    {
        title: "21. Thêm Thay Thế, Chèn Bổ Sung & Xóa Phần Tử DOM",
        desc: "Cập nhật động giao diện HTML trực tiếp bằng mã: createElement() khởi tạo thẻ; setup nội dung thông qua textContent hoặc gán class; append() (thêm ở cuối), prepend() (thêm ở đầu); insertBefore() chèn xen kẽ trước nút đích; remove() xóa bỏ hẳn.",
        code: `// Tạo phần tử mới
const newButton = document.createElement("button");
newButton.textContent = "Click Me";
newButton.id = "btnAction";

// Chèn thẻ mới vào DOM
document.body.append(newButton); // Thêm vào sau cùng trong body

// Chèn trước một node khác
const list = document.getElementById("fruits");
const orange = document.getElementById("orange");
list.insertBefore(newButton, orange); // Chèn nút trước thẻ orange

// Xóa đối tượng khỏi DOM
newButton.remove();`
    },
    {
        title: "22. Quản Lý Tương Tác Lớp CSS (ClassList API)",
        desc: "Hạn chế can thiệp trực tiếp style thô tốn mã nguồn bằng classList để bật tắt, hoán đổi nhanh giữa các class CSS sẵn có: classList.add(), classList.remove(), classList.toggle() (bật/tắt), classList.replace() (thay thế), classList.contains() (kiểm tra tồn tại).",
        code: `const alertBox = document.getElementById("alert");

// Thêm class css định hình
alertBox.classList.add("enabled");

// Di chuột thì hoán đổi class
alertBox.addEventListener("mouseover", event => {
    event.target.classList.replace("enabled", "hover-box");
});

// Bật tắt nhanh class
alertBox.classList.toggle("darkmode");`
    },
    {
        title: "23. Lắng Nghe Sự Kiện Event Listeners (Mouse & Keyboard)",
        desc: "Cung cấp tương tác sống động thông qua addEventListener lắng nghe hành vi người dùng: click, mouseover, mouseout (với chuột) và keydown, keyup (với bàn phím).",
        code: `const box = document.getElementById("myBox");

// Lắng nghe sự kiện chuột
box.addEventListener("click", event => {
    event.target.style.backgroundColor = "red";
    event.target.textContent = "Bạn đã bấm chuột!";
});

// Lắng nghe phím nhấn
document.addEventListener("keydown", event => {
    console.log(\`Phím bấm: \${event.key} | Code: \${event.code}\`);
});`
    },
    {
        title: "24. Giao Tiếp Lấy Dữ Liệu API & Liên Kết DOM Giao Diện (Fetch API)",
        desc: "fetch() gửi HTTP Request lấy dữ liệu APIs bất đồng bộ (trả về Promise phản hồi Response). Cần kiểm tra response.ok nhằm xác tín cuộc gọi thành công trước khi parse dữ liệu .json() và cập nhật nội dung văn bản, hình ảnh sprite, v.v. hiển thị trực quan lên giao diện.",
        code: `// Tải dữ liệu hiển thị ảnh Pokemon
async function fetchPokemonSprite() {
    try {
        const name = "pikachu";
        const response = await fetch(\`https://pokeapi.co/api/v2/pokemon/\${name}\`);
        
        if(!response.ok) {
            throw new Error("Không thể fetch dữ liệu!");
        }
        
        const data = await response.json();
        const imageUrl = data.sprites.front_default; // Lấy link ảnh từ API
        
        const img = document.getElementById("pokemonSprite");
        img.src = imageUrl;
        img.style.display = "block"; // Hiển thị ảnh pikachu lên màn hình
    } catch(err) {
        console.error("Lỗi:", err.message);
    }
}
fetchPokemonSprite();`
    }
];

// Loop and build the document elements
sectionsData.forEach(item => {
    if (item.isMain) {
        // Major section heading
        docSections.push(new Paragraph({ children: [new PageBreak()] }));
        docSections.push(new Paragraph({
            spacing: { before: 200, after: 200 },
            children: [
                new TextRun({
                    text: item.title,
                    bold: true,
                    font: "Segoe UI",
                    size: 32, // 16pt
                    color: "1F4E79"
                })
            ]
        }));
    } else {
        // Section title
        docSections.push(makeHeading2(item.title));
        
        // Section description
        if (item.desc) {
            docSections.push(makeBodyText(item.desc));
        }
        
        // Alert callout box (if any)
        if (item.callout) {
            docSections.push(makeCallout(item.callout.title, item.callout.desc, item.callout.type));
        }
        
        // Code Block
        if (item.code) {
            docSections.push(makeCodeBlock(item.code));
        }
    }
});

// Pack the document
const doc = new Document({
    sections: [
        {
            properties: {
                page: {
                    margin: {
                        top: 1440,
                        bottom: 1440,
                        left: 1440,
                        right: 1440,
                    },
                },
            },
            children: docSections
        }
    ]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("TongHopKienThucJavascript_Day9.docx", buffer);
    console.log("Document generated successfully!");
}).catch(err => {
    console.error("Error creating document:", err);
});
