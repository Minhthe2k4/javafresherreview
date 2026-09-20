package org.example;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;

public class StudentDAO {
    DatabaseConnection databaseConnection = new DatabaseConnection();
    ArrayList<Student> students = new ArrayList<>();

    public void insert(Student student) {
        String sql = "INSERT INTO student SET name = ?, age = ?, gpa = ?";

        try (
            Connection conn = databaseConnection.getConnection();
            PreparedStatement ps = conn.prepareStatement(sql);
        )
        {
            ps.setString(1, student.getName());
            ps.setInt(2, student.getAge());
            ps.setDouble(3, student.getGpa());

            int rowsAffected = ps.executeUpdate();

            if(rowsAffected > 0) {
                System.out.println("Them thanh cong");
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void update(Student student) {
        String sql = "UPDATE student SET name = ?, age = ?, gpa = ? WHERE id = ?";

        try (
                Connection conn = databaseConnection.getConnection();
                PreparedStatement ps = conn.prepareStatement(sql);
        ) {

            ps.setString(1, student.getName());
            ps.setInt(2, student.getAge());
            ps.setDouble(3, student.getGpa());
            ps.setInt(4, student.getId());

            int rowsAffected = ps.executeUpdate();

            if(rowsAffected > 0) {
                System.out.println("Them thanh cong");
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public void delete(int id) {
        String sql = "DELETE FROM student WHERE id = ?";

        try (
                Connection conn = databaseConnection.getConnection();
                PreparedStatement ps = conn.prepareStatement(sql);
        ) {
            ps.setInt(1, id);

            int rowsAffected = ps.executeUpdate();

            if(rowsAffected > 0) {
                System.out.println("Xoa thanh cong");
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }


    public Student findById(int id) {
        String sql = "SELECT * FROM student WHERE id = ?";

        try (
                Connection conn = databaseConnection.getConnection();
                PreparedStatement ps = conn.prepareStatement(sql);
        ) {
            ps.setInt(1, id);

            ResultSet rs = ps.executeQuery();

            if(rs.next()) {
                Student s = new Student();
                s.setId(rs.getInt("id"));
                s.setName(rs.getString("name"));
                s.setAge(rs.getInt("age"));
                s.setGpa(rs.getDouble("gpa"));
                return s;
            }


        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }

        return null;

    }


    public ArrayList<Student> findAll() {

        ArrayList<Student> students = new ArrayList<>();
        String sql = "SELECT * FROM student";

        try (
                Connection conn = databaseConnection.getConnection();
                PreparedStatement ps = conn.prepareStatement(sql);
        ) {
            ResultSet rs = ps.executeQuery();

            while(rs.next()) {
                students.add(new Student(rs.getInt("id"), rs.getString("name"), rs.getInt("age"), rs.getDouble("gpa")));
            }

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }

        return students;
    }
}
