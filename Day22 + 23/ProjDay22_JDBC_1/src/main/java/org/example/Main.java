package org.example;

//Muon ket noi voi MySQL => can dung mysql-connector-j

//Kien truc JDBC
//Nam phan chinh: Application -> DriverManager -> Connection -> Statement -> ResultSet

//DriverManager: dung de mo ket noi
//Connection conn = DriverManager.getConnection(url,user,password);

//Connection: dai dien cho ket noi toi database

//Statement: Dung de gui cau lenh SQL
//Ex: SELECT * FROM student;.....

//ResultSet: Luu ket qua tra ve


//Quy trinh JDBC: Gom 5 buoc
// 1: Ket noi -> 2: Tao Statement -> 3: Thuc thi SQL -> 4: Doc ResultSet -> 5: Dong Connection

// 1: Ket noi
//String url = "jdbc:mysql://localhost:3306/studentdb";
//String username="root";
//String password="123456";

//Connection connection =
//        DriverManager.getConnection(
//                url,
//                username,
//                password
//        );
// => Tim ket noi phu hop dua tren url, username, password


// 2: Tao PreparedStatement
//Chuan bi: PreparedStatement ps = connection.prepareStatement(sql);



// 3: Truyen du lieu: ps.setInt(1, 10)
//Nghia la:
//SELECT *
//FROM student
//WHERE id=10

//Neu co nhieu dau ?
//String sql = "INSERT INTO student(name,age,gpa) VALUES(?,?,?)";
//=> Ta truyen:
//ps.setString(1,"An");
//ps.setInt(2,20);
//ps.setDouble(3,8.5);
//=> Java se tao SQL



// 4: Thuc thi SQL
//Co hai truong hop
//SELECT
//ResultSet rs = ps.executeQuery();
//Java gui SQL -> MySQL thuc hien -> MySQL tra bang ket qua


//INSERT
//ps.executeUpdate()
//Khong tra bang, chi tra so dong bi anh huong


// 5: Doc ResultSet
//Trong ResultSet co mot con tro
//Dung rs.next() -> tu dong dau tien, se chay den cac dong tiep theo de doc du lieu

//Lay du lieu
//Khi dang dung o 1 dong, vi du: 1 An 20 8.5
//int id = rs.getInt("id");
//String name = rs.getString("name");
//double gpa = rs.getDouble("gpa");


// 6: Dong tai nguyen
//rs.close();
//ps.close();
//connection.close();

//Nếu không đóng
//Tốn bộ nhớ.
//Giữ kết nối mở.
//Có thể hết số lượng kết nối của database.

//Ngay nay thuong dung:
//try (
//Connection connection = DriverManager.getConnection(url, username, password);
//PreparedStatement ps = connection.prepareStatement(sql);
//ResultSet rs = ps.executeQuery()
//) {
//        while (rs.next()) {
//        // xử lý dữ liệu
//        }
//        }
//=> Java sẽ tự động đóng ResultSet, PreparedStatement và Connection,
// giúp code ngắn gọn và an toàn hơn.

//1. Java khởi động chương trình
//          │
//          ▼
//2. DriverManager tạo Connection tới MySQL
//          │
//          ▼
//3. Connection tạo PreparedStatement
//          │
//          ▼
//4. Gán dữ liệu cho các dấu ?
//          │
//          ▼
//5. executeQuery() hoặc executeUpdate()
//          │
//          ▼
//6. MySQL thực thi câu SQL
//          │
//          ▼
//7. Nếu là SELECT → trả về ResultSet
//          │
//          ▼
//8. Java đọc từng dòng bằng rs.next()
//          │
//          ▼
//9. Lấy dữ liệu bằng getInt(), getString(), getDouble(),...
//          │
//          ▼
//10. Đóng ResultSet → PreparedStatement → Connection


import java.sql.SQLOutput;
import java.util.Scanner;

public class Main {

//    static void Menu() {
//        System.out.println("===========Menu=============");
//        System.out.println("1. Hien thi sinh vien");
//        System.out.println("2. Them sinh vien");
//        System.out.println("3. Tim theo ID");
//        System.out.println("4. Sua GPA");
//        System.out.println("5. Xoa sinh vien");
//        System.out.println("6. Tim GPA > 8");
//        System.out.println("7. Thong ke");
//        System.out.println("8. Thoat");
//    }
    static void main() {
        Scanner sc = new Scanner(System.in);
        StudentManagement studentManagement = new StudentManagement();
//        studentManagement.showStudentInfo();
//        studentManagement.showStudentNameInfo();
//        studentManagement.countStudentNumber();

//        System.out.print("Nhap ID can tim: ");
//        Integer findValue = sc.nextInt();
//        studentManagement.findStudentById(findValue);

//        System.out.print("Nhap ten: ");
//        String name = sc.nextLine();
//        System.out.print("Nhap tuoi: ");
//        int age = sc.nextInt();
//        System.out.print("Nhap GPA: ");
//        double gpa = sc.nextDouble();
//
//        studentManagement.addStudent(name, age, gpa);

//        int count = 0;
//        do {
//            System.out.print("Nhap ten: ");
//            String name = sc.nextLine();
//            System.out.print("Nhap tuoi: ");
//            int age = sc.nextInt();
//            System.out.print("Nhap GPA: ");
//            double gpa = sc.nextDouble();
//            sc.nextLine();
//
//            studentManagement.addStudent(name, age, gpa);
//            count++;
//        } while (count != 5);

//        System.out.println("Nhap StudentId can sua GPA: ");
//        int studentId = sc.nextInt();
//        System.out.println("Nhap GPA can sua cho " + studentId + ": ");
//        double newGpa = sc.nextDouble();
//
//        studentManagement.updateGpaStudent(newGpa, studentId);

//        System.out.println("Nhap StudentId can sua ten: ");
//        int studentId = sc.nextInt();
//        sc.nextLine();
//        System.out.println("Nhap ten can sua cho " + studentId + ": ");
//        String newName = sc.nextLine();
//
//        studentManagement.updateNameStudent(newName, studentId);


//        System.out.println("Nhap StudentId can sua tuoi: ");
//        int studentId = sc.nextInt();
//        System.out.println("Nhap tuoi can sua cho " + studentId + ": ");
//        int newAge = sc.nextInt();
//
//        studentManagement.updateAgeStudent(newAge, studentId);


//        System.out.println("Nhap StudentId can xoa: ");
//        int studentId = sc.nextInt();
//
//        studentManagement.deleteStudentById(studentId);


//        studentManagement.deleteStudentByGPA();


//        studentManagement.findStudentByGPA();


//        System.out.println("Nhap ten sinh vien can xem thong tin: ");
//        String findName = sc.nextLine();
//        studentManagement.findStudentByName(findName);


//        System.out.println("Nhap start: ");
//        int start = sc.nextInt();
//        System.out.println("Nhap end: ");
//        int end = sc.nextInt();
//        studentManagement.findStudentByGPARange(start, end);


//        System.out.println("Nhap tuoi can tim sinh vien: ");
//        int foundAge = sc.nextInt();
//        studentManagement.findStudentByAge(foundAge);


//        studentManagement.orderStudentByAscGPA();


//        studentManagement.orderStudentByAscDESC();


//        studentManagement.findStudentAgeMax();

//        studentManagement.findGPAMax();

//        studentManagement.calculateAvgGPA();


//        studentManagement.totalStudent();


//MINI PROJECT
//        int choice = 0;
//
//        while(choice != 8) {
//            Menu();
//            System.out.print("Nhap lua chon: ");
//            choice = sc.nextInt();
//            sc.nextLine();
//
//            switch(choice) {
//                case 1:
//                    studentManagement.showStudentInfo();
//                    break;
//                case 2:
//                    System.out.print("Nhap ten: ");
//                    String name = sc.nextLine();
//                    System.out.print("Nhap tuoi: ");
//                    int age = sc.nextInt();
//                    System.out.print("Nhap GPA: ");
//                    double gpa = sc.nextDouble();
//
//                    studentManagement.addStudent(name, age, gpa);
//                    break;
//
//                case 3:
//                    System.out.print("Nhap ID can tim: ");
//                    Integer findValue = sc.nextInt();
//                    studentManagement.findStudentById(findValue);
//                    break;
//
//                case 4:
//                    System.out.println("Nhap StudentId can sua GPA: ");
//                    int editedStudentId = sc.nextInt();
//                    System.out.println("Nhap GPA can sua cho " + editedStudentId + ": ");
//                    double newGpa = sc.nextDouble();
//
//                    studentManagement.updateGpaStudent(newGpa, editedStudentId);
//                    break;
//
//                case 5:
//                    System.out.println("Nhap StudentId can xoa: ");
//                    int deletedStudentId = sc.nextInt();
//
//                    studentManagement.deleteStudentById(deletedStudentId);
//                    break;
//
//                case 6:
//                    studentManagement.findStudentByGPA();
//                    break;
//
//                case 7:
//                    studentManagement.totalStudent();
//                    studentManagement.findGPAMax();
//                    studentManagement.findGPAMin();
//                    studentManagement.calculateAvgGPA();
//                    studentManagement.totalStudentGetOver8GPA();
//                    break;
//
//                case 8:
//                    System.exit(0);
//                default:
//                    System.out.println("Lua chon khong hop le");
//
//            }
//        }


//       Nang cao



        StudentDAO dao = new StudentDAO();
        dao.insert(new Student(100, "The", 21, 9.6));
        dao.delete(2);
        dao.findAll().forEach(System.out::println);



    }
}
