package org.example;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;


public class StudentManagement {

    //ArrayList<Student> students = new ArrayList<>();

    DatabaseConnection databaseConnection = new DatabaseConnection();

    public void showStudentInfo()  {
        try {
            String sql = "SELECT * FROM student";
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            while(rs.next()) {
                //Lay du lieu
                int id = rs.getInt("id");
                String name = rs.getString("name");
                int age = rs.getInt("age");
                double gpa = rs.getDouble("gpa");

                //students.add(new Student(id, name, age, gpa));
                System.out.println("Id: " + id);
                System.out.println("Name: " + name);
                System.out.println("Age: " + age);
                System.out.println("GPA: " + gpa);
                System.out.println("---------------------------------");

            }

            //students.forEach(System.out::println);
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void showStudentNameInfo()  {
        try {
            String sql = "SELECT name FROM student ";
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            while(rs.next()) {
                //Lay du lieu
                String name = rs.getString("name");
                System.out.println(name);
            }
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void countStudentNumber()  {
        int count = 0;
        try {
            String sql = "SELECT COUNT(*) FROM student ";
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            //Dai dien cho ket qua tra ve khi xuat
            while(rs.next()) {
                count = rs.getInt(1);
            }
            System.out.println("So luong ban ghi: " + count);
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void findStudentById(Integer findValue) {
        int count = 0;

        String sql = "SELECT * FROM student WHERE id = " + findValue;

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            while(rs.next()) {
                String name = rs.getString("name");
                Integer age = rs.getInt("age");
                Double gpa = rs.getDouble("gpa");

                System.out.println("Name: " + name);
                System.out.println("Age: " + age);
                System.out.println("GPA: " + gpa);
                count++;
            }

            if(count == 0) {
                System.out.println("Khong tim thay");
            }
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }



    public void addStudent(String name, int age, double gpa) {
        String sql = "INSERT INTO student(name, age, gpa) VALUES (?,?,?)";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);
            ps.setString(1, name);
            ps.setInt(2, age);
            ps.setDouble(3, gpa);

            //Dung cho insert/update/delete....
            int rowAffected = ps.executeUpdate();

            if(rowAffected > 0) {
                System.out.println("Them thanh cong");
            }
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void updateGpaStudent(Double newGpa, Integer studentId) {
        String sql = "UPDATE student SET gpa = ? WHERE id = ?";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);
            ps.setDouble(1, newGpa);
            ps.setInt(2, studentId);

            int rowsAffected = ps.executeUpdate();

            if(rowsAffected > 0) {
                System.out.println("Sua thanh cong");
            } else {
                System.out.println("Khong tim thay StudentId => Sua that bai");
            }
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void updateNameStudent(String newName, Integer studentId) {
        String sql = "UPDATE student SET name = ? WHERE id = ?";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);
            ps.setString(1, newName);
            ps.setInt(2, studentId);

            int rowsAffected = ps.executeUpdate();

            if(rowsAffected > 0) {
                System.out.println("Sua thanh cong");
            } else {
                System.out.println("Khong tim thay StudentId => Sua that bai");
            }
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void updateAgeStudent(int newAge, Integer studentId) {
        String sql = "UPDATE student SET age = ? WHERE id = ?";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);
            ps.setInt(1, newAge);
            ps.setInt(2, studentId);

            int rowsAffected = ps.executeUpdate();

            if(rowsAffected > 0) {
                System.out.println("Sua thanh cong");
            } else {
                System.out.println("Khong tim thay StudentId => Sua that bai");
            }
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void updateStudent(int newAge, Integer studentId) {
        String sql = "UPDATE student SET age = ? WHERE id = ?";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);
            ps.setInt(1, newAge);
            ps.setInt(2, studentId);

            int rowsAffected = ps.executeUpdate();

            if(rowsAffected > 0) {
                System.out.println("Sua thanh cong");
            } else {
                System.out.println("Khong tim thay StudentId => Sua that bai");
            }
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void deleteStudentById(Integer studentId) {
        String sql = "DELETE FROM student WHERE id = ?";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);
            ps.setInt(1, studentId);


            int rowsAffected = ps.executeUpdate();

            if (rowsAffected > 0) {
                System.out.println("Xoa thanh cong");
            } else {
                System.out.println("Khong tim thay StudentId => Xoa that bai");
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


        public void deleteStudentByGPA() {
            String sql = "DELETE FROM student WHERE gpa < 5";

            try {
                PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

                int rowsAffected = ps.executeUpdate();

                if(rowsAffected > 0) {
                    System.out.println("Xoa thanh cong");
                } else {
                    System.out.println("Khong tim thay StudentId => Xoa that bai");
                }

            } catch (SQLException e) {
                System.out.println(e.getMessage());
            }
    }

    public void findStudentByGPA() {

        String sql = "SELECT * FROM student WHERE gpa > 8";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            System.out.println("SV co gpa > 8 la: ");
            while(rs.next()) {
                String name = rs.getString("name");
                Integer age = rs.getInt("age");
                Double gpa = rs.getDouble("gpa");

                System.out.println("Name: " + name);
                System.out.println("Age: " + age);
                System.out.println("GPA: " + gpa);
                System.out.println("------------------------");

            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void findStudentByName(String findName) {

        String sql = "SELECT * FROM student WHERE name = ?";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);
            ps.setString(1, findName);

            ResultSet rs = ps.executeQuery();

            System.out.println("Thong tin sinh vien ten " + findName);

            while(rs.next()) {
                String name = rs.getString("name");
                Integer age = rs.getInt("age");
                Double gpa = rs.getDouble("gpa");

                System.out.println("Name: " + name);
                System.out.println("Age: " + age);
                System.out.println("GPA: " + gpa);
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void findStudentByGPARange(int start, int end) {

        String sql = "SELECT * FROM student WHERE gpa >= ? AND gpa <= ?";


        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);
            ps.setInt(1, start);
            ps.setInt(2, end);

            ResultSet rs = ps.executeQuery();

            System.out.println("Danh sach sinh vien co GPA trong khoang tu [" + start + ", " + end + "] la: ");

            while(rs.next()) {
                String name = rs.getString("name");
                Integer age = rs.getInt("age");
                Double gpa = rs.getDouble("gpa");

                System.out.println("Name: " + name);
                System.out.println("Age: " + age);
                System.out.println("GPA: " + gpa);
                System.out.println("---------------------------");
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void findStudentByAge(int foundAge) {

        String sql = "SELECT * FROM student WHERE age = ?";


        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);
            ps.setInt(1, foundAge);

            ResultSet rs = ps.executeQuery();

            System.out.println("Danh sach sinh vien co tuoi + " + foundAge + " la: ");

            while(rs.next()) {
                String name = rs.getString("name");
                Integer age = rs.getInt("age");
                Double gpa = rs.getDouble("gpa");

                System.out.println("Name: " + name);
                System.out.println("Age: " + age);
                System.out.println("GPA: " + gpa);
                System.out.println("---------------------------");
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void orderStudentByAscGPA() {
        String sql = "SELECT * FROM student ORDER BY gpa ASC";


        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            System.out.println("Danh sach sinh vien sau khi sap xep tuoi tang dan la: ");

            while(rs.next()) {
                String name = rs.getString("name");
                Integer age = rs.getInt("age");
                Double gpa = rs.getDouble("gpa");

                System.out.println("Name: " + name);
                System.out.println("Age: " + age);
                System.out.println("GPA: " + gpa);
                System.out.println("---------------------------");
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void orderStudentByAscDESC() {
        String sql = "SELECT * FROM student ORDER BY gpa DESC";


        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            System.out.println("Danh sach sinh vien sau khi sap xep tuoi tang dan la: ");

            while(rs.next()) {
                String name = rs.getString("name");
                Integer age = rs.getInt("age");
                Double gpa = rs.getDouble("gpa");

                System.out.println("Name: " + name);
                System.out.println("Age: " + age);
                System.out.println("GPA: " + gpa);
                System.out.println("---------------------------");
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void findStudentAgeMax() {
        String sql = "SELECT * FROM student WHERE age = (SELECT MAX(age) FROM student)";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            System.out.print("Sinh vien co tuoi lon nhat: ");

            while(rs.next()) {
                String name = rs.getString("name");
                Integer age = rs.getInt("age");
                Double gpa = rs.getDouble("gpa");

                System.out.println("Name: " + name);
                System.out.println("Age: " + age);
                System.out.println("GPA: " + gpa);
                System.out.println("---------------------------");
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void findGPAMax() {
        String sql = "SELECT MAX(gpa) FROM student";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            System.out.print("GPA lon nhat: ");

            while(rs.next()) {
                Double maxGpa = rs.getDouble(1);
                System.out.println(maxGpa);
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void findGPAMin() {
        String sql = "SELECT MIN(gpa) FROM student";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            System.out.print("GPA nho nhat: ");

            while(rs.next()) {
                Double maxGpa = rs.getDouble(1);
                System.out.println(maxGpa);
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }



    public void calculateAvgGPA() {
        String sql = "SELECT AVG(gpa) FROM student";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            System.out.print("GPA trung binh: ");

            while(rs.next()) {
                Double avgGpa = rs.getDouble(1);
                System.out.println(avgGpa);
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void totalStudent() {
        String sql = "SELECT COUNT(*) FROM student";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            System.out.print("Tong so sinh vien: ");

            while(rs.next()) {
                int totalStudent = rs.getInt(1);
                System.out.println(totalStudent);
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public void totalStudentGetOver8GPA() {
        String sql = "SELECT COUNT(*) FROM student WHERE gpa >= 8";

        try {
            PreparedStatement ps = databaseConnection.getConnection().prepareStatement(sql);

            ResultSet rs = ps.executeQuery();

            System.out.print("Tong so sinh vien co GPA > 8: ");

            while(rs.next()) {
                int totalStudent = rs.getInt(1);
                System.out.println(totalStudent);
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }





}
